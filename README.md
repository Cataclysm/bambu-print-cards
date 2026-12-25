# Bambu Print Cards

Five cards for Bambu Lab printers on Home Assistant dashboards, in one file:

- **Print Jobs**: the last print jobs with duration, filament, energy and cost.
- **Print Job Details**: one job with its spools, nozzles, settings and power curve.
- **AMS Overview**: every AMS unit with its spools, climate and warnings, and the nozzle it feeds.
- **Nozzles and Hotend Rack**: nozzles with filament and temperature, and the hotend rack of the H2C.
- **Filament Stock**: the Bambu Cloud filament inventory by material.

<img src="images/jobs-dark.png" alt="Print Jobs, dark theme: six jobs with picture, start, duration, filament, energy and cost" width="720">
<img src="images/ams-dark.png" alt="AMS Overview, dark theme: two AMS HT and two AMS 2 Pro with their spools, one spool with a warning" width="720">
<img src="images/hot-dark.png" alt="Nozzles and hotend rack, dark theme" width="355"> <img src="images/stock-dark.png" alt="Filament Stock, dark theme: spools by material with a ring for what is left" width="355">

<details><summary>Print job details</summary>

<img src="images/job-dark.png" alt="Print Job Details, dark theme" width="720">
</details>

<details><summary>Light theme</summary>

<img src="images/jobs-light.png" alt="Print Jobs in a light theme" width="720">
<img src="images/job-light.png" alt="Print Job Details in a light theme" width="720">
<img src="images/ams-light.png" alt="AMS Overview in a light theme" width="720">
<img src="images/hot-light.png" alt="Nozzles and hotend rack in a light theme" width="355"> <img src="images/stock-light.png" alt="Filament Stock in a light theme" width="355">
</details>

<sub>The previews use made-up data.</sub>

- Made for the [Bambu Lab integration](https://github.com/greghesp/ha-bambulab), version 3.0 or later. The cards find
  the printer, its AMS units and spools by themselves, in any language.
- No helpers, no automations: the job list comes from Home Assistant's own history.
- They add to the integration's own cards, which cover the live print, controls and a single AMS.
- Follow your theme, number and time format and currency. English and German texts built in, other languages use English.
- Visual editors for every option, in English and German.
- One JavaScript file, no build step, no dependencies.

Developed with an H2C and AMS 2 Pro and AMS HT units. Other models should work, because the cards only use what the
integration reports, but they are not tested. Reports are welcome.

<!-- ha-marketplace:exclude-start -->
## Installation

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Cataclysm&repository=bambu-print-cards&category=plugin)

### Marketplace (Home Assistant 2026.11 and later)

1. Click the button above, or go to **Settings** → **Marketplace** → **Add from link**, enter
   `Cataclysm/bambu-print-cards` and select **Add**.
2. Install **Bambu Print Cards**, then reload the browser.

The Marketplace adds the dashboard resource for you. On older Home Assistant versions with HACS, add the repository
under HACS → ⋮ → **Custom repositories** with type **Dashboard**.

### Manual

1. Copy `bambu-print-cards.js` to `/config/www/bambu-print-cards.js`.
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/bambu-print-cards.js` as **JavaScript module**.
3. Reload the browser.
<!-- ha-marketplace:exclude-end -->

## Options for every card

| Option | Default | Description |
| --- | --- | --- |
| `printer` | the first printer | The printer's device id. Needed only with several printers. Not used by Filament Stock. |
| `title` | by card | Header text. `false` hides the title and the icon. |
| `icon` | by card | Header icon. |
| `header` | `true` | `false` leaves out the whole header, for example in a pop-up that has its own. |

## Print Jobs

```yaml
type: custom:bambu-print-jobs-card
energy: sensor.printer_plug_energy
power: sensor.printer_plug_power
default_price: 20
prices:
  PLA Matte: 18
  PETG: input_number.petg_price
```

Click a job for its details. Without `energy` and prices those columns are left out.

| Option | Default | Description |
| --- | --- | --- |
| `energy` | | Energy meter of the printer's smart plug (Wh, kWh or MWh). A job's energy is the reading at its end minus the one at its start. |
| `power` | | Power sensor of that plug, for the curve in the details. |
| `energy_price` | from the Energy dashboard | Price per kWh: a number or an entity. |
| `prices` | | Price per kg by filament name: a number or an entity each. `PLA Matte` also covers "Bambu PLA Matte"; `PETG` covers every PETG without a price of its own. |
| `default_price` | | Price per kg for all other filaments. |
| `days` | `10` | Days to look back (1 to 60). Jobs older than your recorder keeps (`purge_keep_days`, 10 by default) can't be shown. |
| `height` | up to 358 | Fixed height of the list in pixels; more jobs scroll. |
| `details` | `dialog` | What a click opens: `dialog`, a path or hash such as `#print-job` (put a Print Job Details card there), or `false`. |

How the numbers come about:

- **Filament** is what the slicer planned. For a running or aborted job the card takes the printed percentage of it and
  marks it with "~".
- **Cost** is energy plus filament. If one of a job's filaments has no price, only the energy counts. Prices are today's prices, for old jobs too.
- **Pictures** come from the integration's print cache. Without it, only the latest job has one.

## Print Job Details

```yaml
type: custom:bambu-print-job-card
energy: sensor.printer_plug_energy
default_price: 20
```

Shows the job you clicked in a Print Jobs card with `details` set to a path or hash, else the latest one. Same options
as Print Jobs, except `height` and `details`; use the same `energy`, `prices` and `days` in both. It has no header unless
you set a `title`.

## AMS Overview

```yaml
type: custom:bambu-ams-overview-card
stock_path: /lovelace/filament
groups:
  - name: Tower 1
    units: [HT 1, HT 2, 1, 2]
  - name: Tower 2
    units: [HT 3, 3, 4]
```

The ring around a spool shows what is left. That is known for spools with Bambu's RFID tag; with the integration's
Filament Inventory the card shows grams instead of percent. Spools the printer warns about have a warning sign, a click
opens the message. All other clicks open the entity.

| Option | Default | Description |
| --- | --- | --- |
| `groups` | | Frames units that belong together, for example those that share a filament line. Each has a `name` and `units`: `1` to `4` for AMS, AMS 2 Pro and AMS Lite, `HT 1` to `HT 8` for AMS HT. Units you don't name come last. |
| `external` | `true` | The external spools. |
| `low` | `20` | Below this many percent a spool counts as nearly empty. |
| `stock_path` | | Adds a link to your filament stock to the header, with the number of nearly empty spools. |
| `inventory` | found by itself | The Filament Inventory sensor. |

## Nozzles and Hotend Rack

```yaml
type: custom:bambu-hotends-card
```

## Filament Stock

```yaml
type: custom:bambu-filament-stock-card
default_price: 20
prices:
  PLA Matte: input_number.pla_matte_price
```

Needs **Filament Inventory** from the Bambu Lab integration. Spools that are in an AMS are highlighted and say where.
With `prices` or `default_price` (as in Print Jobs) it lists the prices too; a click on one that is an entity opens it, so
you can change it there.

| Option | Default | Description |
| --- | --- | --- |
| `inventory` | found by itself | The Filament Inventory sensor. |
| `low` | `20` | Below this many percent a spool counts as nearly empty. |
| `prices`, `default_price` | | Prices to list. |

## Theme variables

| Variable | Default | Description |
| --- | --- | --- |
| `--bambu-cards-accent` | `--info-color` | What is running or in use. |
| `--bambu-cards-accent-background` | the accent, 18 % | Background of rows and spools in use. |
| `--bambu-cards-accent-text` | `#fff` | Text on the accent colour. |
| `--bambu-cards-surface` | `--card-background-color` | Colour the inner boxes start from. Set it when your cards are translucent. |
| `--bambu-cards-light` | `--primary-text-color` | Colour mixed in to set the inner boxes apart. |

## For other cards and scripts

- Inside `custom:dash-stack` of [dash-popup](https://github.com/Cataclysm/dash-popup) the box draws the header.
- Window event `bambu-print-jobs`, detail `{printer}`: the job list was loaded again.
- Window event `bambu-print-job`, detail `{printer, start, end, name}`: a details card shows another job. Times are in
  milliseconds, `end` is `null` while it runs.
- `BambuPrintCards.jobs(hass, printer)` returns the jobs of a Print Jobs card on the page, newest first, each with `start`,
  `end`, `running`, `ok`, `name`, `minutes`, `kwh`, `grams`, `estimated`, `energyCost`, `filamentCost` and `cost`; `null`
  until they are loaded.
- `BambuPrintCards.energyPrice(hass, printer)` returns the price per kWh it uses.
- `BambuPrintCards.select(hass, start, printer)` shows a job in the details cards.

## Development

```sh
npm install
npm test
```

The tests run the cards in [jsdom](https://github.com/jsdom/jsdom) with a made-up printer (`tests/demo.mjs`) and a fixed date.

Not affiliated with Bambu Lab.

`tests/test-design.mjs` checks the design rules these cards share with the other Cataclysm cards: one type scale, colours from
the theme with a default, clickable things that light up under the pointer, nothing nudged into place by pixels.

## Licence

[MIT](LICENSE)
