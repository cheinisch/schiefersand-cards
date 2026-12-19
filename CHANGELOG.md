# Changelog

## 0.7.9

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
