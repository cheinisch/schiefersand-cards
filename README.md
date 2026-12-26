# Schiefersand Cards

Cards for Home Assistant in the style of the [Schiefersand theme](https://github.com/cheinisch/schiefersand-theme).
A single module, no build step. Colors follow the active theme, light and dark.

**[Live demo](https://dev.christian-heinisch.de/ha/schiefersand)** – the dashboard in the Schiefersand design, clickable in the browser.

![Light](images/light.png)
![Dark](images/dark.png)

## Installation via HACS

1. HACS → ⋮ → **Custom repositories**.
2. Enter `https://github.com/cheinisch/schiefersand-cards`, type **Dashboard**.
3. Download **Schiefersand Cards** and reload the browser.

Manual: copy `schiefersand-cards.js` to `config/www/` and add `/local/schiefersand-cards.js`
as a resource of type **JavaScript module**.

With the [Schiefersand Icons](https://github.com/cheinisch/schiefersand-icons) the cards look as shown above,
without them they use the Material Design icons.

## Cards

A complete example is in [`examples/dashboard.yaml`](examples/dashboard.yaml).
The entities in it are placeholders.

### Clock

```yaml
type: custom:schiefersand-clock-card
greeting: true      # optional, greeting based on the time of day
name: Alex          # optional, defaults to the logged-in user
```

### Weather

```yaml
type: custom:schiefersand-weather-card
entity: weather.home
days: 5             # optional
plain: true         # optional, since 0.7.6: normal card background instead of blue
details: false      # optional, since 0.9.2: tapping opens the Home Assistant dialog instead of the large view
tap_action:         # optional, since 0.9.1: any other action, takes precedence over details
  action: navigate
  navigation_path: /lovelace/weather
```

Since 0.9.1 tapping the card opens a large view: the next 24 hours as a chart (temperature, precipitation, wind),
seven days, wind, humidity, pressure, UV index, visibility, cloud cover and the position of the sun (`sun.sun`).
On phones it is a sheet from the bottom, on larger screens a dialog. Values that the weather service does not
provide are left out.

### Temperature

```yaml
type: custom:schiefersand-temperature-card
entity: sensor.outside
name: Outside
size: large         # or small
```

### Light

```yaml
type: custom:schiefersand-light-card
name: Balcony
entities:           # one or more, switched together
  - light.balcony_wall
  - light.balcony_floor
```

Since 0.7.2 `controls: true` turns the tile into a light control with a brightness slider, warm and
cool white for lights with color temperature, color dots for RGB lights and a fill that follows the
brightness. Only what the light supports is shown; tapping the tile switches it.

Since 0.7.6 you can set your own second line with `subtitle: RGB Strip` and hide the warm and cool
white buttons with `hide_white: true`.

### Media player

```yaml
type: custom:schiefersand-media-player-card
entity: media_player.living_room
name: Living room    # optional
size: large          # or compact, default large
```

Since 0.7.9. Cover, title, artist, a progress bar you can drag to seek, previous, play/pause and next, and a
volume slider with a mute button. The large size shows the cover as a big square, the compact size as a small
tile next to the text. The cover comes from the `entity_picture` of the player; without one (or if it fails to load)
a music symbol is shown. Controls the player does not support are disabled or hidden.

### TV

```yaml
type: custom:schiefersand-tv-card
entity: media_player.android_tv    # or remote.*, switch.*, input_boolean.*
name: Android TV                   # optional
room: Living room                  # optional, shown in front of the state
icon: sand:tv                      # optional
```

Since 0.7.8. A tile with a power button for a TV such as Android TV. The button switches the device on or
off, tapping the rest of the tile opens the details. `standby` counts as off.

### Camera

```yaml
type: custom:schiefersand-camera-card
entity: camera.driveway
name: Driveway                       # optional
room: Outside                        # optional, shown in front of the state
motion: binary_sensor.driveway_motion    # optional
doorbell: binary_sensor.doorbell         # optional, or an event.* entity
live: false                          # optional, live image instead of a still image
aspect_ratio: "16:9"                 # optional, or "4:3" or "1:1"
refresh: 10                          # optional, seconds between still images (2 to 60)
navigation_path: /lovelace/recordings    # optional, adds a Recordings button
actions:                             # optional, up to four buttons in total
  - name: Open door
    icon: sand:unlock
    tap_action:
      action: perform-action
      perform_action: lock.unlock
      target: { entity_id: lock.front_door }
```

Since 0.8.0. A card with the camera image, the name and a state line. The image is a still picture that is
replaced every `refresh` seconds; the **Live** button (or `live: true`) switches to the live stream, which Home Assistant
plays as WebRTC, HLS or MJPEG, whichever the camera supports. Tapping the image opens the details.

With `motion` or `doorbell` the card gets the sand tint of an active light, the badge turns sand and the state line says
*Motion* or *Doorbell*. A `doorbell` of type `event.*` counts as active for 30 seconds after the event. If the camera
is unavailable, the card shows *Offline* instead of the image.

The first two buttons are **Live** and **Fullscreen**, **Recordings** follows if `navigation_path` is set, then your own
`actions` with the usual Home Assistant actions (talk, open a door, switch a floodlight). Four buttons fit in one row. A complete example is in [`examples/kameras.yaml`](examples/kameras.yaml).

### Christmas tree

```yaml
type: custom:schiefersand-christmas-tree-card
entity: light.twinkly_tree
name: Christmas tree              # optional
mode: select.twinkly_tree_mode    # optional, found automatically
modes: [color, effect, movie]     # optional, default: color, effect, movie, playlist
```

Since 0.7.7. A tree whose lights twinkle while the lamp is on. Tap the tree to switch it, pick
multicolor or one of the Christmas colors, choose a mode (saved effects are listed in movie mode) and
set the brightness. Made for Twinkly, but it works
with any light; controls the light does not support are hidden.

### Gauge

```yaml
type: custom:schiefersand-gauge-card
entity: sensor.balcony_solar
name: Solar
min: 0
max: 800
color: "#D4A373"    # optional
```

### Scenes

```yaml
type: custom:schiefersand-scene-card
title: Scenes
entities:
  - scene.evening
  - entity: script.good_night
    name: Good night
    icon: sand:moon
```

### Room

```yaml
type: custom:schiefersand-room-card
name: Living room
icon: sand:sofa
temperature: sensor.living_room_temperature
lights: [light.living_room]
windows: [binary_sensor.patio_door]
navigation_path: /lovelace/living-room
```

### Vehicle

```yaml
type: custom:schiefersand-vehicle-card
name: Estate
fuel: sensor.car_fuel            # in percent
range: sensor.car_range
lock: lock.car
location: device_tracker.car
```

Tapping the lock opens the details, it does not lock or unlock directly.

Since 0.6.0 the card can also show the vehicle:

```yaml
graphic: kombi                   # kompakt (hatchback), suv, kombi (estate), limousine (sedan) or transporter (van)
color: "#5B7C99"                 # paint color of the silhouette
image: /local/car.png            # or your own image, takes precedence over graphic
```

Your own images go into `config/www/` and are available under `/local/`, ideally as PNG with a
transparent background. An `image.` or `camera.` entity works too. The same three options apply to
each entry under `vehicles` in the `schiefersand-vehicles-card`.

Since 0.7.1 both vehicle cards can be configured in the visual editor, including the upload of your own
picture (`image`) or the choice of an `image.` entity provided by your vehicle integration
(`image_entity`). An uploaded picture wins over the entity, the entity wins over the silhouette. With a
single vehicle the compact card shows the picture large.

### Vehicle details

Since 0.7.0 there are four cards for a dedicated vehicle page. All sensors can be picked in the
visual editor, empty fields are hidden. A complete example is in
[`examples/fahrzeug.yaml`](examples/fahrzeug.yaml).

| Card | Purpose |
|---|---|
| `schiefersand-vehicle-status-card` | Doors, windows, hatches and lights in a top view (front is up) |
| `schiefersand-vehicle-service-card` | Oil service, inspection, AdBlue and odometer, with warnings |
| `schiefersand-trip-card` | Distance, driving time, speed and consumption |
| `schiefersand-actions-card` | Buttons such as flash lights or honk |

The bars of the service card need a reference value. The defaults are 15,000 km (oil),
30,000 km (inspection) and 9,000 km (AdBlue), adjust them to your vehicle. Warnings start at
500 km or 30 days. The actions card only fires on the second tap (`instant: true`
turns this off), locks only open the detail view.

### Status

```yaml
type: custom:schiefersand-status-card
title: House
columns: 1
entities:
  - binary_sensor.front_door
  - entity: sensor.backup_status
    name: Backup
    warn: ["failed"]             # optional: states that are highlighted in orange
```

### Statistics

```yaml
type: custom:schiefersand-stats-card
title: Motion · 24 hours
hours_to_show: 24                # optional, default 24
entities:
  - entity: binary_sensor.garage_motion      # binary sensors count how often they turned on
    name: Garage
  - entity: binary_sensor.front_motion
    name: Front wall
    color: "#D4A373"                         # optional
```

Since 0.9.0. 18 columns wide by default, no visual editor yet. Other sensors (for example temperature) show the current value and the average per period; set `mode: count` or `mode: value` on an entry to choose.

### Homelab

```yaml
type: custom:schiefersand-kpi-card
label: Services
entities:                        # counts entities that are "on"
  - binary_sensor.immich_status
  - binary_sensor.nextcloud_status
```

```yaml
type: custom:schiefersand-kpi-card
label: Updates
entities: [update.core, update.os]
state: "on"
mode: count                      # shows 2 instead of 2 / 2
note_some: available
note_none: Up to date
```

```yaml
type: custom:schiefersand-host-card
name: PVE 01
detail: Proxmox
icon: sand:server
status: binary_sensor.pve01_status      # optional, Online or Offline
meters:
  - name: CPU
    entity: sensor.pve01_cpu
  - name: Memory
    entity: sensor.pve01_ram
    warn: 80                             # optional, percent for orange (default 75)
foot:
  - entity: sensor.pve01_uptime
    name: Uptime
  - text: Rack 1
```

Since 0.8.1. Both cards are 9 columns wide by default and have no visual editor yet.

Since 0.7.3 every card has a visual editor, including scene, status, agenda, house and sidebar card.

Since 0.7.4 the grid card accepts `template` (CSS grid columns such as `226px 344px minmax(0,1fr)`) for wide screens; below `min_template` pixels (default 1800) the cards wrap.

Since 0.7.5 the compact vehicles card accepts `picture_height` (pixels, default 96) for the large picture of a single vehicle.

## Card picker suggestions

Since 0.7.9 (cameras since 0.8.0) the cards are offered under **Community** in the card picker when you pick an entity
(Home Assistant 2026.6 or newer). Only suitable entities get a suggestion:

| Entity | Suggested card |
|---|---|
| `weather.*` | Weather |
| `sensor.*` with device class temperature | Temperature (large or small) |
| `sensor.*` with device class power | Gauge |
| `light.*` | Light (tile or with controls); Christmas tree if the name contains twinkly, tree, baum or christmas |
| `scene.*`, `script.*` | Scenes |
| `button.*`, `input_button.*` | Controls |
| `calendar.*` | Agenda |
| `binary_sensor.*` door, window, garage door, opening | House, Status |
| `binary_sensor.*` lock, smoke, moisture, problem, connectivity | Status |
| `media_player.*` | Media player (large or compact) |
| `camera.*` | Camera |
| `remote.*`, `media_player.*` with device class tv | TV |

Cards that need several entities (room, vehicle, energy, sidebar, layout and so on) are not suggested.

## Long press and double tap

Since 0.7.2 light and scene buttons know a long press and a double tap. They take actions in the
usual Home Assistant format; a long press opens the details by default, `action: none` turns that off.
The light card has both fields in the visual editor, scenes take them per entry or for the whole card.
A single tap is only delayed briefly when a double tap action is set.

```yaml
type: custom:schiefersand-light-card
entities: [light.living_room]
hold_action:
  action: navigate
  navigation_path: /lovelace/living-room
double_tap_action:
  action: perform-action
  perform_action: light.turn_on
  target: { entity_id: light.living_room }
  data: { brightness_pct: 100 }
```

## Building whole pages

Since 0.2.0 you can build a complete dashboard with a sidebar. An example is in
[`examples/layout.yaml`](examples/layout.yaml). The layout card belongs in a view of type `panel`.

| Card | Purpose | Main options |
|---|---|---|
| `schiefersand-layout-card` | Sidebar, header, main and side column | `sidebar`, `header`, `main`, `aside` |
| `schiefersand-grid-card` | Cards side by side | `columns`, `min_width`, `gap`, `template`, `min_template`, `cards` |
| `schiefersand-room-lights-card` | One row per light with switch and slider, grouped by room | `rooms` (`name`, `temperature`, `lights`, `path`), `names` |
| `schiefersand-sidebar-card` | Clock, navigation, rooms, family | `items`, `rooms`, `persons` |
| `schiefersand-greeting-card` | Greeting or page title | `title`, `weather`, `openings` |
| `schiefersand-lights-card` | "3 of 8 lights on" with a switch | `entities` |
| `schiefersand-vehicles-card` | Several vehicles, compact | `vehicles`, `navigation_path` |
| `schiefersand-energy-card` | Production and grid | `entity`, `label`, `secondary`, `badge` |
| `schiefersand-agenda-card` | Upcoming events | `entities`, `days`, `max` |
| `schiefersand-house-card` | Alarm, doors, air quality | `alarm`, `rows` |

Also new: `large: true` for weather and scenes, `layout: tile` for the room card.
Paths without a leading `/` are relative to the current dashboard.

## Sections view

All cards can also be used directly in the Home Assistant sections view. The matching sidebar
comes from [Schiefersand Sidebar](https://github.com/cheinisch/schiefersand-sidebar).

## Visual editor

The layout and grid cards show their cards as a list: edit, move, remove and add new ones.
This way a whole page can be adjusted without YAML.

Clock, weather, temperature, light, gauge, room, vehicle, compact vehicles, vehicle details, greeting, lights and energy
come with a form. The remaining cards are configured in YAML in the same dialog.

## License

AGPL-3.0, see `LICENSE`.
