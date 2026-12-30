<p align="center">
  <img src="assets/readme-banner.svg" width="100%" alt="PaletteLab — Creative Color Studio">
</p>

<h1 align="center">PaletteLab — Creative Color Studio</h1>

<p align="center">A browser-based workspace for generating palettes, building gradients and checking color contrast.</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-a98bff?style=for-the-badge" alt="Version 1.0.0">
  <img src="https://img.shields.io/badge/license-MIT-ff8580?style=for-the-badge" alt="MIT License">
  <img src="https://img.shields.io/badge/HTML-CSS-JS-ffbd59?style=for-the-badge" alt="HTML CSS JavaScript">
  <img src="https://img.shields.io/badge/open-source-yes-c7a8ff?style=for-the-badge" alt="Open source">
</p>

<p align="center">
  <a href="#features">Features</a> · <a href="#getting-started">Getting started</a> · <a href="#privacy">Privacy</a> · <a href="#contributing">Contributing</a>
</p>

---

## About

PaletteLab is a lightweight color workspace for designers, developers and creative learners. Generate color combinations, keep selected swatches locked, experiment with gradients, inspect HEX/RGB/HSL values and check text contrast against WCAG thresholds.

The interface uses a violet, orchid, coral and amber visual theme. Its README banner uses a gentle animated background while all typography remains stationary and readable.

## Features

- **Palette generator:** create five-color combinations in one click.
- **Color locking:** keep chosen colors while regenerating the remaining swatches.
- **Saved palettes:** store, reload and remove favorite palettes using browser local storage.
- **Gradient studio:** customize two colors and gradient direction, then copy the CSS.
- **Contrast checker:** calculate contrast ratio and check WCAG AA/AAA thresholds for normal and large text.
- **Color converter:** view HEX, RGB and HSL values for a selected color.
- **CSS export:** download palette colors as CSS custom properties.
- **Responsive UI:** designed for desktop, tablet and mobile screens.

## Getting started

No build step, package manager or API key is required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Generate a palette and explore the tools.

For local development, use VS Code Live Server or another static file server.

## Project structure

```text
palette-lab/
├── assets/
│   ├── favicon.svg
│   └── readme-banner.svg
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── index.html
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── SECURITY.md
└── CHANGELOG.md
```

## Privacy

PaletteLab works locally in the browser. Saved palettes use local storage on the current device. The app does not upload selected colors or saved palettes to a server. Clearing browser site data may remove saved palettes.

## Accessibility note

The contrast checker calculates the ratio between the chosen foreground and background colors using the WCAG relative-luminance formula. It displays checks for:
- AA normal text: 4.5:1
- AA large text: 3:1
- AAA normal text: 7:1

A passing ratio is a useful check, but it does not by itself guarantee that an entire interface is accessible.

## Roadmap

- [ ] Harmony modes such as analogous, triadic and complementary
- [ ] Import a palette from an image
- [ ] Export palette as PNG
- [ ] More saved-palette organization options
- [ ] Shareable palette links

## Contributing

Contributions, suggestions and bug reports are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Credits

Created by **Shanuka Umanga / SHANEX STUDIO**.

## License

Released under the [MIT License](LICENSE).
