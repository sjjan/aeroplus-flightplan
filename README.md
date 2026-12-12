# AeroPlus Flightplan

Web version (PWA) of the AeroPlus FlightPlan iOS app. Prepare, validate and file ICAO flight plans with AeroPlus.

- Single `index.html`, works offline, installable to the home screen.
- Talks to the AeroPlus Servoy REST API (`flightPlanEntries`, `flightPlanService`, `flightPlanAdd`), same contract as the iOS app.
- Release: bump `APP_VERSION` in `index.html` **and** `CACHE_VERSION` in `sw.js`.
