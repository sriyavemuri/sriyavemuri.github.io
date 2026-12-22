"""Download the Chelsea and Eagles Google Calendar feeds and save upcoming games to events.json.

Runs in GitHub Actions (see .github/workflows/update-events.yml). Uses only the Python standard library.
The Chelsea feed is a private (secret) address, so it comes from the CHELSEA_ICS_URL repository secret. 
If either feed fails, the script stops without touching events.json, so the site keeps showing the last good copy.
The Chelsea feed and Eagles feed should update automatically as they are technically from the PL and Google respectively.
"""
import json
import os
import sys
import urllib.request
from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo

EASTERN = ZoneInfo("America/New_York")
EAGLES_URL = ("https://calendar.google.com/calendar/ical/"
              "nfl_-m-05tg3_%2550hiladelphia%2B%2545agles%23sports%40group.v.calendar.google.com/public/basic.ics")
DAYS_BACK = 30      # keep last month's games so the previous month still has dots
DAYS_AHEAD = 180    # and about six months ahead
OUT_FILE = "events.json"


def download(url):
    req = urllib.request.Request(url, headers={"User-Agent": "ramble-os-calendar"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8")


def unfold(text):
    """iCal wraps long lines; a line starting with a space or tab continues the one before it."""
    lines = []
    for raw in text.replace("\r\n", "\n").split("\n"):
        if raw[:1] in (" ", "\t") and lines:
            lines[-1] += raw[1:]
        else:
            lines.append(raw)
    return lines


def parse_events(text):
    events, current = [], None
    for line in unfold(text):
        if line == "BEGIN:VEVENT":
            current = {}
        elif line == "END:VEVENT":
            if current is not None:
                events.append(current)
            current = None
        elif current is not None and ":" in line:
            head, value = line.split(":", 1)
            name, *params = head.split(";")
            current[name.upper()] = (value, dict(p.split("=", 1) for p in params if "=" in p))
    return events


def unescape(s):
    return s.replace("\\n", " ").replace("\\N", " ").replace("\\,", ",").replace("\\;", ";").replace("\\\\", "\\").strip()


def start_time(value, params):
    """Return (date in Eastern, 'h:mm AM/PM' or 'TBD')."""
    if params.get("VALUE") == "DATE" or len(value) == 8:
        return datetime.strptime(value[:8], "%Y%m%d").date(), "TBD"
    if value.endswith("Z"):
        dt = datetime.strptime(value, "%Y%m%dT%H%M%SZ").replace(tzinfo=timezone.utc)
    else:
        dt = datetime.strptime(value, "%Y%m%dT%H%M%S").replace(tzinfo=ZoneInfo(params.get("TZID", "UTC")))
    dt = dt.astimezone(EASTERN)
    return dt.date(), dt.strftime("%I:%M %p").lstrip("0")


def games(url, team):
    out = []
    today = datetime.now(EASTERN).date()
    for ev in parse_events(download(url)):
        if "DTSTART" not in ev or ev.get("STATUS", ("",))[0].upper() == "CANCELLED":
            continue
        day, time = start_time(*ev["DTSTART"])
        if not (today - timedelta(days=DAYS_BACK) <= day <= today + timedelta(days=DAYS_AHEAD)):
            continue
        title = unescape(ev.get("SUMMARY", (team.title(),))[0])
        out.append({"date": day.isoformat(), "time": time, "title": title, "type": team})
    return out


def main():
    chelsea_url = os.environ.get("CHELSEA_ICS_URL")
    if not chelsea_url:
        sys.exit("CHELSEA_ICS_URL is not set. Add it under Settings > Secrets and variables > Actions.")
    try:
        events = games(chelsea_url, "chelsea") + games(EAGLES_URL, "eagles")
    except Exception as err:  # keep the old events.json if a feed is down
        sys.exit(f"Could not read a calendar feed, events.json left as it was: {err}")
    events.sort(key=lambda e: (e["date"], e["type"]))
    with open(OUT_FILE, "w", encoding="utf-8") as f:
        json.dump(events, f, indent=1, ensure_ascii=False)
        f.write("\n")
    print(f"Saved {len(events)} games to {OUT_FILE}")


if __name__ == "__main__":
    main()