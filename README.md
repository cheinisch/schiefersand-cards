# Schiefersand Cards

Neun Karten für Home Assistant im Stil des [Schiefersand-Themes](https://github.com/cheinisch/schiefersand-theme).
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

## Visueller Editor

Uhr, Wetter, Temperatur, Licht, Anzeige, Raum und Fahrzeug bringen ein Formular mit.
Szenen und Status werden in YAML eingerichtet.

## Lizenz

AGPL-3.0, siehe `LICENSE`.
