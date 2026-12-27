# Nocturne Thermostat Card

A round thermostat dial for Home Assistant that you can turn, with light and dark looks. No other cards needed.

![Dark](images/dark.png)

![Light](images/light.png)

## Install

**HACS**

1. In HACS, open the menu and choose **Custom repositories**.
2. Paste `https://github.com/chrisdfw/nocturne-thermostat-card` and pick the type **Dashboard**.
3. Install **Nocturne Thermostat Card** and reload your browser.

**By hand**

1. Download [`nocturne-thermostat-card.js`](nocturne-thermostat-card.js) and copy it to `config/www/`.
2. Go to **Settings > Dashboards > Resources** and add `/local/nocturne-thermostat-card.js` as a **JavaScript module**.
3. Reload your browser.

Then edit a dashboard, choose **Add card** and search for **Nocturne Thermostat**. You can set it up without code.

## Options

```yaml
type: custom:nocturne-thermostat-card
entity: climate.living_room
```

| Option | Default | What it does |
| --- | --- | --- |
| `entity` | required | Your thermostat |
| `step` | 1 °F, or the thermostat's own step in °C | How much each tap changes the temperature |
| `appearance` | `auto` | `auto`, `light` or `dark` |

- Tap **+** or **−**, or turn the ring. On a touch screen, press and hold the tick marks first, so scrolling past the card never changes the temperature.
- The face turns orange while heating and blue while cooling. This needs a thermostat that reports what it is doing (`hvac_action`).
- In a heat and cool range, tap a number to choose which one you are changing.
- The mode, Eco and Fan buttons only appear if your thermostat supports them.

## See also

[Nocturne Laundry Card](https://github.com/chrisdfw/nocturne-laundry-card), a matching card.

## License

[MIT](LICENSE)
