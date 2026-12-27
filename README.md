# esc's FR24 Toolbox

One userscript with two helpers for [Flightradar24](https://www.flightradar24.com):

- **[Filter Colours](#filter-colours)**: on the map, colour-codes aircraft by your FR24 filters and marks the airports in them, so you can see which filter an aircraft belongs to without turning filters on one at a time.
- **[Flight Status](#flight-status)**: on aircraft history pages, fills in and colours the Status column and shows [hidden airports](#hidden-airports), with an optional dark page.

Both are display-only: they never create, change or delete anything on FR24. Besides reading the page, they make read-only requests to FR24's filter and airline lists (to keep up with changes you make in FR24) and, on aircraft history pages, to its flight list.

## Install

With [Violentmonkey](https://violentmonkey.github.io/) installed, open
[esc-fr24-toolbox.user.js](https://raw.githubusercontent.com/keywok/esc-fr24-toolbox/main/esc-fr24-toolbox.user.js) and click
**Install**. It updates itself from this repository.

> Coming from the old FR24 Filter Colours or FR24 Flight Status browser extensions? Remove them first, so the map isn't coloured twice. Colour groups from the extension don't carry over; set them up again once in the new settings panel.

---

## Filter Colours

![FR24 map with coloured rings and labels around filtered aircraft, and the settings panel open on its Filters tab](docs/map-and-panel.png)

### What it does

- Draws a **coloured ring** around each aircraft that matches one of your FR24 filters
- Shows a **label** to the left of the ring with the aircraft's altitude and colour group name
- Draws a **coloured dot** on airport locations from your FR24 Airport filter conditions, colour-coded by country
- Marks **claimed airports**, a list you keep in the settings panel, with a gold ring

### Requirements: check your FR24 map settings first

The script can only colour what FR24 actually sends to your browser, and FR24 only sends the fields its own display needs. **If the data a filter matches on is switched off in FR24's own settings, that filter silently colours nothing** - there is no error and no warning, the rings simply never appear.

Before setting anything else up, open FR24's map settings and turn on:

| FR24 setting | Required for |
|---|---|
| **Aircraft labels** on, with **Registration** ticked in its dropdown | Registration filters |
| **Aircraft labels** on, with **Route** ticked in its dropdown | Airport and Country filters, by origin, destination or both |
| **Aircraft labels** on, with **Type** ticked in its dropdown | Aircraft type filters (e.g. `C152`, `B738`) |
| **Airline logos** (or show logo on hover) | Exact "painted as" airline matching; without it, "painted as" falls back to callsign matching |

If you change any of these while FR24 is already open, reload the page.

### Setup

Settings open from the **raven button** in FR24's column of round map buttons on the right, under "Center user location". Click anywhere outside the panel, or press Esc, to close it. Settings are kept in this browser only and don't sync across devices.

1. **Create colour groups.** Under **Colour Groups**, click **+ Add group**, give it a name (e.g. `Austria`), and pick a colour. Or click **From filters** to make one group per filter.
2. **Assign filters to groups.** The **Filters** tab lists your FR24 filters (you need to be logged in to FR24). Pick a colour group next to each one. Filter changes are picked up automatically; click **↺ Refresh** to force a re-read. If you delete and recreate a filter in FR24 it gets a new ID, so assign it again; renaming is fine.
3. **Airport dots.** Airports in your filters' **Airport** conditions are marked on the map. A dot's colour comes from the **colour group whose name matches the airport's country**, not from which filter it is in: with a red group named `Austria`, every Austrian airport in your filters shows as a red dot.
   - **Show all airport dots:** also shows airports with no matching colour group, in the default colour
   - **Default colour:** used for those unmatched airports (red unless changed)
4. **Claimed airports.** On the **Airports** tab, add the IATA codes of airports to mark; they get a gold ring on the map.

   ![Airports tab of the settings panel](docs/airports-tab.png)

### Notes

- Disabling a filter in FR24 hides its aircraft and airport dots automatically.
- The **On/Off** button takes every ring and dot off the map without uninstalling anything; On puts them straight back.
- **Airline filters:** "operating as" filters match by callsign, so the rare flight using a non-standard callsign (some charters and ferry flights) is missed.

### Skycards use case

Filter Colours was built with the [FR24 Skycards](https://www.flightradar24.com/skycards) game in mind. A typical setup:

- One colour group per country you're working on
- Airport filters for each country (e.g. `Europe - A:G`) containing the airports you still need to unlock; these appear as coloured dots so you can see at a glance which airports to watch
- Registration or airline filters to highlight aircraft known to serve those airports
- Airports you've already unlocked go in **Claimed airports** so they stay visible on the map with a gold ring

---

## Flight Status

On aircraft history pages (`flightradar24.com/data/aircraft/<registration>`), the redesigned page often leaves the Status column empty, or shows "Estimated" for a flight that has already landed. Flight Status asks FR24's flight list for the aircraft once per page view and writes that answer into the Status column:

- an empty Status cell gets the flight's status, such as "Scheduled", "Landed 14:46" or "Unknown";
- a pill whose status differs from FR24's flight list is replaced; one that agrees is left alone.

![Seven mock flights on an aircraft history page, one per status](docs/statuses.png)

Every status pill is coloured by its status:

| Status | Pill |
|---|---|
| Scheduled | solid blue |
| Landed | green |
| Estimated, Delayed | orange |
| Diverted, Canceled | red |
| Unknown | grey |

### Hidden airports

FR24 leaves some airports off its map, such as Old Harbor's seaplane base (OLH) in Alaska. The redesigned page shows a dash for them under From and To. It also gives that end of the flight in UTC, even with FR24's times set to Local, because it doesn't know the airport's time zone.

FR24's flight list still names these airports, so the script puts them back into the page: flag, city and codes, with departure, arrival and landing times in the airport's local time. They look like the other airports but are plain text, because FR24 has no page for them to link to. This works in the table and in the cards of the narrow (phone-width) layout.

### Switching either off

Statuses and hidden airports are both on by default. To switch either off, open the settings panel on the map (the **raven button**, see [Setup](#setup)) and go to the **Flight history** tab. Aircraft pages that are already open change when you reload them.

- With statuses off, the Status column stays as FR24 draws it, colours included.
- With hidden airports off, the times at those airports go back to UTC too.
- With both off, the script doesn't ask FR24's flight list at all.

### Dark page

A **Dark** button next to FR24's Settings and Share buttons switches the aircraft history page to FR24's own dark theme, which ships with the site but is never turned on. It is off until you press it; the browser remembers your choice for every aircraft page, and **Light** switches back.

### Limits

- Logged out, FR24 answers only the last 7 days of flights. Logged in, the script sends your FR24 login with the call, so it reaches as far back as your account can see. Rows older than that keep the page's own status and airports.
- Flights are asked for 100 at a time, further back as older rows come into view, up to 10 asks a page view (some 900 flights back).
- Flights that have not flown yet often have no flight id, so they keep the page's own status and airports.
- A dash stays where FR24's flight list has no airport either.
- In the narrow (phone-width) layout, statuses are left as FR24 draws them.

---

An FR24 site update can stop either tool working until the script catches up; please [open an issue](https://github.com/keywok/esc-fr24-toolbox/issues) if it does.

Not affiliated with Flightradar24.
