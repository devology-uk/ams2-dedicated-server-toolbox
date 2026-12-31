# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

### Changed

### Fixed


## [1.5.0] - 2026-12-31

### Added
- **Whitelist and blacklist editor** in Config Builder's Server Settings: add players by Steam ID, or pick them from your stats.

### Changed
- Updated Electron and the database package. Building from source needs Node 22.12 or later.
- Built-in game data updated to the latest AMS2 dedicated server (protocol 101), including the new S5 class (Milano M52, Porsche 917K and 917LH, Lola T70 MkIIIB) and Le Mans 1971.

### Fixed
- The server ignored Steam IDs in whitelists and blacklists from an imported config. If your config has either list, import it and export it again.
- Alpine and Aston Martin cars missing from the 1.4.5 game data are back.


## [1.4.5] - 2026-12-19

### Changed
- Built-in game data updated for AMS2 v1.7 (protocol 100), including Istanbul, the new Formula Classic Gen5 class and cars, the returning McLaren F1 cars, and the new "switch compound" mandatory pit stop setting.


## [1.4.4] - 2026-12-18

### Changed
- Built-in game data updated to the latest AMS2 dedicated server (protocol 99), including the Panoz Esperante GTR-1, renamed formula cars, and the new qualifying stint and lap limit settings.


## [1.4.3] - 2026-09-17

### Fixed
- Enabling Lua API in the Config Builder now fills in the real addon/config/output root paths instead of leaving them as placeholder text, which previously exported a config missing those keys entirely.


## [1.4.2] - 2026-09-17

### Added
- **Config Builder can now load your last config on open** — off by default, toggle it on with the new switch in the Config Builder toolbar.

### Fixed
- **Config Builder now guarantees `sms_base` is enabled and ordered first** whenever `sms_stats` or `sms_rotate` is included, fixing a plugin load error some users hit when the base library was missing from the addon list.


## [1.4.1] - 2026-09-16

### Changed
- **Qualifying private session is now a 3-way option** (Off / Solo / Same Class) in Config Builder, matching AMS2's new "Same Class" private qualifying mode — previously shown as a simple on/off toggle.
- **What's New popup now reminds you to sync game data** — a banner with a shortcut to API Explorer, since AMS2 dedicated server updates (new cars, tracks, options) don't reach this app until you sync.


## [1.4.0] - 2026-08-09

### Added
- **SMS Rotate tool** — new page to configure the `sms_rotate` plugin's rotation file: build a default session setup and a track/vehicle/weather rotation list, with its own JSON import/export. Reachable from its own home-screen tile and cross-linked from Config Builder's Lua API tab.


## [1.3.0] - 2026-07-21

### Added
- **Export in API Explorer** — export any endpoint's data to JSON or CSV, choosing which fields to include, renaming columns with aliases, and reordering them. Lookups let you combine endpoints (e.g. vehicles enriched with class name and liveries) into a single export. CSV exports can optionally omit the header row. Export configurations can be saved and reused as named presets.


## [1.2.3] - 2026-07-20

### Fixed
- **Sessions no longer show "Allocating" as their type** — now correctly falls back to Practice, like other sessions with an unspecified type.
- **DNF/retired drivers now sort to the bottom of race results** instead of the top, ordered by laps completed.


## [1.2.2] - 2026-06-22

### Added
- **Steam ID and IsPlayer fields in ams2_stats plugin** — plugin now captures each driver's Steam ID and human/AI flag from the server API. Import service uses real Steam IDs instead of synthetic placeholders, enabling league websites and external tools to match drivers by Steam ID.
- **Hide AI drivers toggle in Results Viewer** — when a session contains AI drivers, a toggle appears to show or hide them. Defaults to hidden. Filtering applies to the results table, driver count, fastest lap highlight, and CSV/JSON exports.
- **Outdated plugin warning on import** — importing an ams2_stats file from an older plugin version shows a warning in the import dialog with instructions to update via the Lua Plugins page.
- **Plugin update notifications** — the Server Plugins tile on the home screen shows a badge when a plugin update is available. The Lua Plugins page shows the detected server version alongside an "Update" button with a description of what's new.

### Changed
- Plugin installer now preserves existing `lua_config/` files (e.g. `config.json`) when updating, so user customisations like `max_sessions` are not overwritten.


## [1.2.0] - 2026-06-22

### Added
- **ams2_stats Lua plugin** — alternative to `sms_stats` that captures per-lap sector times (S1/S2/S3), complete DNF tracking, and full lap history per driver. Bundled with the app and installable via the new Lua Plugins page.
- **Lua Plugins page** — new home-screen tile with a step-by-step wizard to install bundled plugins into an AMS2 dedicated server folder.
- **ams2_stats support in Stats Viewer and Results Viewer** — both viewers auto-detect file format; `ams2_stats` files show sector times and full lap history. Results Viewer import routes to the correct importer based on format and imports into the currently selected server.
- **Sector time columns in Results Viewer** — S1/S2/S3 best-sector columns appear when the session contains sector data.
- **Known plugins panel in Config Builder** — Lua API tab replaces the raw Chips input with named plugin toggles for `sms_base`, `sms_stats`, and `ams2_stats`.
- **Delete session** — trash icon on each row in the Results Viewer stage list removes the session and all its data after confirmation.

### Changed
- Home screen layout to accommodate the new Lua Plugins page.

## [1.1.3] - 2026-03-18

### Fixed
- Bundled game data still not found on Linux — the file was placed in `extraResources` (outside the asar) but the path lookup had a wrong directory level (`handlers/data/` instead of `dist-app/data/`); moved data file back into the asar and fixed the relative path

## [1.1.2] - 2026-03-16

### Added
- Session Attributes tab now has a "Jump to field" search box that scrolls to the first matching field as you type

### Changed
- Improvements to layout to keep search boxes in view and minimise scrolling

### Fixed
- Manual Pit Stops dropdown on Session Attributes tab was empty due to missing `pit_control` enum in bundled game data
- Bundled game data changes were not picked up by existing installs — app now re-seeds from the bundled file whenever `bundledDataVersion` is incremented; for server-synced installs, missing lists are patched in from the bundle without overwriting server-provided values

## [1.1.1] - 2026-03-13

### Fixed
- Bundled game data not found on Linux (and other packaged builds) — added `process.resourcesPath` to the file lookup paths in `loadBundledGameData`


## [1.1.0] - 2026-02-24

### Added
- Ability to add an alias for driver in driver profile dialog
- Ability to add a missing result to a session in results viewer, required when users exit the game before sms_stats plugin captures results
- What's New dialog displays when new update is installed
- Export session results to CSV or JSON from Results Viewer


## [1.0.3] - 2026-02-23

### Changed
- Numerous UX improvements
- Replaced some number inputs with drop down selectors
- Replaced some number inputs with sliders where range is known
- Stats and Results viewers now fallback to previous name when results file does not provide one for existing member
- Limited Stats Viewer overview to real events with quali and race stages due to presence of negative values


## [1.0.2] - 2026-02-17

### Added
- Button to open documentation web site

### Fixed
- Issue preventing the app from rendering correctly after install


## [1.0.1] - 2026-02-17

### Added
- Display 'Restart to Update' button when new update downloaded


## [1.0.0] - 2026-02-17

### Added
- Initial feature set
  - API Explorer
  - Config Builder
  - Stats Viewer
  - Results Viewer
- Automatic Updates


