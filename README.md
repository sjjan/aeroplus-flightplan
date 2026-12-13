# AeroPlus Flightplan

Web version (PWA) of the AeroPlus FlightPlan iOS app. Prepare, validate and file ICAO flight plans with AeroPlus.

- Single `index.html`, works offline, installable to the home screen.
- Talks to the AeroPlus Servoy REST API (`flightPlanEntries`, `flightPlanService`, `flightPlanAdd`), same contract as the iOS app.
- Release: bump `APP_VERSION` in `index.html` **and** `CACHE_VERSION` in `sw.js`.

## Route tools (like the iOS Route screen)

In the flight plan form, under Route:

- **Search routes** (IFR): `flightPlanRoutes` → Eurocontrol route assistant. "Use" fills the route, speed/level and EET.
- **Show on map**: route on a map with the vertical weather profile (clouds, 0 °C and −20 °C levels, flight path). Needs the new Servoy endpoint `flightPlanRouteProfile` in `docs/servoy/` — it passes the route to the AeroPlus weather server, which is http-only without CORS and can't be called from the browser.
- **Validate**: `flightPlanService` with `validate:true` (Eurocontrol IFPS for IFR). Nothing is filed and no credit is used.

Show on map and Validate are also on the flight plan view.
