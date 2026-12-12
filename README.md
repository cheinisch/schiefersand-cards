# Schiefersand Cards

Karten für Home Assistant im Stil des [Schiefersand-Themes](https://github.com/cheinisch/schiefersand-theme).
Ein Modul, ohne Build-Schritt. Die Farben folgen dem aktiven Theme, in Light und Dark.

![Light](images/light.png)
![Dark](images/dark.png)

## Installation über HACS

1. HACS → ⋮ → **Benutzerdefinierte Repositories**.
2. `https://github.com/cheinisch/schiefersand-cards` eintragen, Typ **Dashboard**.
3. **Schiefersand Cards** herunterladen und den Browser neu laden.

Von Hand: `schiefersand-cards.js` nach `config/www/` kopieren und `/local/schiefersand-cards.js`
als Ressource vom Typ **JavaScript-Modul** hinzufügen.

Mit den [Schiefersand Icons](https://github.com/cheinisch/schiefersand-icons) sehen die Karten aus wie oben,
ohne sie verwenden sie die Material-Design-Icons.

## Karten

Ein vollständiges Beispiel steht in [`examples/dashboard.yaml`](examples/dashboard.yaml).
Die Entitäten darin sind Platzhalter.

### Uhr

```yaml
type: custom:schiefersand-clock-card
greeting: true      # optional, Begrüßung nach Tageszeit
name: Alex          # optional, sonst der angemeldete Benutzer
```

### Wetter

```yaml
type: custom:schiefersand-weather-card
entity: weather.zuhause
days: 5             # optional
```

### Temperatur

```yaml
type: custom:schiefersand-temperature-card
entity: sensor.aussen
name: Außen
size: large         # oder small
```

### Licht

```yaml
type: custom:schiefersand-light-card
name: Balkon
entities:           # eine oder mehrere, werden gemeinsam geschaltet
  - light.balkon_wand
  - light.balkon_stand
```

### Anzeige

```yaml
type: custom:schiefersand-gauge-card
entity: sensor.balkonkraftwerk
name: BKW
min: 0
max: 800
color: "#D4A373"    # optional
```

### Szenen

```yaml
type: custom:schiefersand-scene-card
title: Szenen
entities:
  - scene.abend
  - entity: script.gute_nacht
    name: Gute Nacht
    icon: sand:moon
```

### Raum

```yaml
type: custom:schiefersand-room-card
name: Wohnzimmer
icon: sand:sofa
temperature: sensor.wohnzimmer_temperatur
lights: [light.wohnzimmer]
windows: [binary_sensor.terrassentuer]
navigation_path: /lovelace/wohnzimmer
```

### Fahrzeug

```yaml
type: custom:schiefersand-vehicle-card
name: Kombi
fuel: sensor.kombi_tank          # in Prozent
range: sensor.kombi_reichweite
lock: lock.kombi
location: device_tracker.kombi
```

Ein Tipp auf das Schloss öffnet die Details, er ver- oder entriegelt nicht direkt.

Ab 0.6.0 kann die Karte das Fahrzeug auch zeigen:

```yaml
graphic: kombi                   # kompakt, suv, kombi, limousine oder transporter
color: "#5B7C99"                 # Lackfarbe der Silhouette
image: /local/auto.png           # oder ein eigenes Bild, hat Vorrang vor graphic
```

Eigene Bilder liegen in `config/www/` und sind unter `/local/` erreichbar, am besten als PNG mit
transparentem Hintergrund. Auch eine `image.`- oder `camera.`-Entität ist möglich. Dieselben drei
Optionen gelten je Eintrag unter `vehicles` in der `schiefersand-vehicles-card`.

### Fahrzeugdetails

Ab 0.7.0 gibt es vier Karten für eine eigene Fahrzeugseite. Alle Sensoren lassen sich im
grafischen Editor auswählen, leere Felder werden ausgeblendet. Ein vollständiges Beispiel steht in
[`examples/fahrzeug.yaml`](examples/fahrzeug.yaml).

| Karte | Aufgabe |
|---|---|
| `schiefersand-vehicle-status-card` | Türen, Fenster, Klappen und Licht in der Draufsicht (vorne ist oben) |
| `schiefersand-vehicle-service-card` | Ölservice, Inspektion, AdBlue, Kilometerstand, mit Warnung |
| `schiefersand-trip-card` | Strecke, Fahrzeit, Tempo und Verbrauch |
| `schiefersand-actions-card` | Tasten wie Blinken oder Hupen |

Die Balken der Wartungskarte brauchen eine Bezugsgröße. Voreingestellt sind 15 000 km (Öl),
30 000 km (Inspektion) und 9 000 km (AdBlue), bitte passend zum Fahrzeug ändern. Gewarnt wird ab
500 km oder 30 Tagen. Die Steuerungskarte löst erst beim zweiten Tippen aus (`instant: true`
schaltet das ab), Schlösser öffnen nur die Detailansicht.

### Status

```yaml
type: custom:schiefersand-status-card
title: Haus
columns: 1
entities:
  - binary_sensor.haustuer
  - entity: sensor.backup_status
    name: Backup
    warn: ["failed"]             # optional: Zustände, die orange markiert werden
```

## Ganze Seiten bauen

Ab 0.2.0 lässt sich ein komplettes Dashboard mit Seitenleiste aufbauen. Ein Beispiel steht in
[`examples/layout.yaml`](examples/layout.yaml). Die Layout-Karte gehört in eine Ansicht vom Typ `panel`.

| Karte | Aufgabe | Wichtige Optionen |
|---|---|---|
| `schiefersand-layout-card` | Seitenleiste, Kopfzeile, Haupt- und Randspalte | `sidebar`, `header`, `main`, `aside` |
| `schiefersand-grid-card` | Karten nebeneinander | `columns`, `min_width`, `cards` |
| `schiefersand-sidebar-card` | Uhr, Navigation, Räume, Familie | `items`, `rooms`, `persons` |
| `schiefersand-greeting-card` | Begrüßung oder Seitentitel | `title`, `weather`, `openings` |
| `schiefersand-lights-card` | "3 von 8 Lichtern an" mit Schalter | `entities` |
| `schiefersand-vehicles-card` | Mehrere Fahrzeuge kompakt | `vehicles`, `navigation_path` |
| `schiefersand-energy-card` | Erzeugung und Netz | `entity`, `label`, `secondary`, `badge` |
| `schiefersand-agenda-card` | Nächste Termine | `entities`, `days`, `max` |
| `schiefersand-house-card` | Alarm, Türen, Luftqualität | `alarm`, `rows` |

Außerdem neu: `large: true` bei Wetter und Szenen, `layout: tile` bei der Raumkarte.
Pfade ohne führenden `/` gelten innerhalb des aktuellen Dashboards.

## Abschnitte-Ansicht

Alle Karten lassen sich auch direkt in der Abschnitte-Ansicht von Home Assistant verwenden. Die
passende Seitenleiste liefert [Schiefersand Sidebar](https://github.com/cheinisch/schiefersand-sidebar).

## Visueller Editor

Layout- und Raster-Karte zeigen ihre Karten als Liste: bearbeiten, verschieben, entfernen und neue
hinzufügen. So lässt sich eine ganze Seite ohne YAML anpassen.

Uhr, Wetter, Temperatur, Licht, Anzeige, Raum, Fahrzeug, Begrüßung, Lichter und Energie bringen ein
Formular mit. Die übrigen Karten werden im selben Dialog in YAML eingerichtet.

## Lizenz

AGPL-3.0, siehe `LICENSE`.
