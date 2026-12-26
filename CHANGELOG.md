# Changelog

## 0.9.2

### Added
- **Weather card: switch for the large view.** The visual editor now has the option *Großansicht beim Antippen* (`details`, on by default). When it is off, tapping the card opens the Home Assistant dialog. `tap_action` still takes precedence.

## 0.9.1

### Added
- **Weather card: large view.** Tapping the card now opens a view with more details, as a sheet on phones and as a dialog on larger screens.
  - The next 24 hours as a chart, switchable between temperature, precipitation and wind with gusts. Touch or hover shows a single hour.
  - Seven days with precipitation and temperature range, plus wind, humidity with dew point, pressure, UV index, visibility, cloud cover and the position of the sun (`sun.sun`).
  - Values that the weather service does not provide are left out. The hourly forecast is only loaded while the view is open.

### Changed
- Tapping the weather card no longer opens the Home Assistant dialog. `tap_action: { action: more-info }` brings it back; the other actions work as well.

## 0.9.0

### Added
- **Stats card** (`schiefersand-stats-card`): a count per entity and a line chart over the last hours, for example motion events in 24 hours.
  - `entities` takes entity IDs or entries with `entity`, `name`, `color`, `unit`, `digits`. Binary sensors, switches and events count how often they turned `on` (`state` changes that); every other sensor shows its average per period and the current value.
  - `mode: count` or `mode: value` on an entry overrides that choice.
  - `hours_to_show` (default 24) sets the time span; `bucket` sets the period in minutes (default 60 up to 24 hours, then 180 and 720).
  - Touch or hover shows the values of one period. A closed "Values as table" section lists the same numbers for screen readers.
  - The history comes from Home Assistant (`history/history_during_period`) and is reloaded every `refresh` minutes (default 5), or sooner after an entity changed.
  - 18 columns wide by default; no visual editor, use YAML.

## 0.8.1

### Added
- **KPI card** (`schiefersand-kpi-card`): one figure with a label and a note, for the top row of a homelab page.
  - `entity` shows a sensor value (`digits` rounds it; timestamp sensors show day, month and time), `note` or `note_entity` adds the line below.
  - `entities` counts how many are in `state` (default `on`) and shows `3 / 14`. With `mode: count` it shows only the number, for example open updates, with `note_some` and `note_none` as the notes.
  - Orange when something is missing, green when all are fine. Tapping a single sensor opens its details.
- **Host card** (`schiefersand-host-card`): a server, NAS or router with a round icon, name, `detail` and an optional `status` pill (Online or Offline).
  - `meters` draw a bar per sensor (`name`, `entity`, optional `max`, `unit`, `digits`, `warn` and `bad` in percent; defaults 75 and 90). The bar turns orange and then red.
  - `foot` is one line below, joined with dots: entries with `entity` and `name`, or fixed `text`.
- Both cards are 9 columns wide by default (four per row in a sections view) and are available in the card picker. They have no visual editor yet; use YAML.

## 0.8.0

### Added
- **Camera card** (`schiefersand-camera-card`): a camera image with name, state line and buttons.
  - Shows a still image that is replaced every `refresh` seconds (default 10, 2 to 60). The **Live** button or `live: true` switches to the live stream of the camera (WebRTC, HLS or MJPEG, chosen by Home Assistant). Without the Home Assistant camera player, the MJPEG stream of the camera is used.
  - `motion` and `doorbell` mark the card like an active light: sand border and tint, sand badge, and *Motion* or *Doorbell* in the state line. A `doorbell` of type `event.*` counts as active for 30 seconds.
  - An unavailable camera shows *Offline* in place of the image.
  - Buttons: **Live**, **Fullscreen** (details), **Recordings** (with `navigation_path`) and your own `actions` with `name`, `icon` and `tap_action`, for example to talk or to open a door. Up to four buttons per row.
  - `aspect_ratio` accepts `16:9` (default), `4:3` and `1:1`; tapping the image opens the details.
  - Has a visual editor; the buttons (`actions`) are edited as YAML in the same dialog.
- **Card picker suggestions**: `camera.*` suggests the Camera card.


### Added
- **Media player card** (`schiefersand-media-player-card`): cover, title, artist and album, a progress bar you can drag to seek, previous, play/pause and next, and a volume slider with a mute button.
  - `size: large` shows the cover as a big square, `size: compact` as a small tile next to the text.
  - The cover comes from the player's `entity_picture`. Without one, or if it fails to load, a music symbol is shown.
  - Controls the player does not support are disabled or hidden. If the player is off or unavailable, only its name and state are shown.
- **Card picker suggestions**: when you pick an entity in the card picker (Home Assistant 2026.6 or newer), matching Schiefersand cards are offered under **Community**:
  - `weather.*` → Weather
  - `sensor.*` (temperature) → Temperature, large or small
  - `sensor.*` (power) → Gauge
  - `light.*` → Light, tile or with controls; Christmas tree if the name contains twinkly, tree, baum, weihnacht or christmas
  - `scene.*`, `script.*` → Scenes
  - `button.*`, `input_button.*` → Controls
  - `calendar.*` → Agenda
  - `binary_sensor.*` (door, window, garage door, opening) → House and Status
  - `binary_sensor.*` (lock, smoke, moisture, problem, connectivity) → Status
  - `media_player.*` → Media player, large or compact
  - `remote.*`, `media_player.*` (device class tv) → TV

  Cards that need several entities (room, vehicle, energy, sidebar, layout and so on) are not suggested.

## 0.7.8

### Added
- **TV card** (`schiefersand-tv-card`): a tile with a power button for a TV such as Android TV. Works with `media_player.*`, `remote.*`, `switch.*` and `input_boolean.*`. The button switches the device on or off, tapping the rest of the tile opens the details. `standby` counts as off.
