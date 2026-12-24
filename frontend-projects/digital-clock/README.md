# ⏱️ Chronopanel — Digital Clock & Stopwatch

A retro-instrument styled digital clock and stopwatch, built with plain **HTML, CSS, and JavaScript** — no frameworks, no dependencies.

The design is inspired by vintage LED/LCD instrument panels: amber phosphor digits sit on top of "ghost" segments (the way a real seven-segment display shows its unlit segments faintly), housed in a dark bezel panel with a physical-feeling rocker switch to flip between **Clock** and **Stopwatch** modes.

## ✨ Features

- **Live digital clock** — updates every second, with a 12H / 24H format toggle and a formatted date line
- **Stopwatch** with start / pause / resume, lap recording, and reset
- **Millisecond-accurate timing** using `requestAnimationFrame` + `performance.now()` (not `setInterval`, which drifts)
- **Lap tape** — laps are recorded as split times and listed newest-first, like a receipt printer
- Fully **responsive** down to small mobile screens
- **Accessible**: keyboard-focusable controls, visible focus rings, `aria-live` / `aria-checked` semantics, and `prefers-reduced-motion` support
- Zero dependencies — just three files

## 🖥️ Demo

Open `index.html` in any modern browser, or serve it locally:

```bash
# with Python
python3 -m http.server 8000

# or with Node
npx serve .
```

Then visit `http://localhost:8000`.

## 🗂️ Project structure

```
chronopanel/
├── index.html      # markup for both views (clock + stopwatch)
├── style.css        # design tokens, layout, LED "ghost digit" effect
├── script.js         # clock tick logic + stopwatch/lap engine
└── README.md
```

## 🎨 Design system

| Token           | Value                          | Use                          |
|-----------------|---------------------------------|-------------------------------|
| `--bg`          | `#101215`                       | Page background               |
| `--panel`       | `#1c1f22` → `#17191c` gradient  | Instrument shell               |
| `--amber`       | `#ffb347`                       | Lit digits, primary accent    |
| `--ghost`       | `#2b2620`                       | Unlit "ghost" digit segments  |
| `--teal`        | `#4fd1c5`                       | Lap markers, focus states     |
| `--danger`      | `#e2574c`                       | Reset / stop state            |

**Fonts:** [`Share Tech Mono`](https://fonts.google.com/specimen/Share+Tech+Mono) for the digit readout (LCD feel), [`Space Grotesk`](https://fonts.google.com/specimen/Space+Grotesk) for UI labels — loaded from Google Fonts.

### Recreating the UI in Figma

If you'd like a matching Figma file to design from before/alongside the code:

1. **Frame**: 440×620, background `#101215`, radial gradient overlay to `#191c1f` at top center.
2. **Panel card**: 396×580 auto-layout frame, corner radius 18, fill `#1c1f22`, 1px stroke `#2a2d31`, drop shadow (0, 30, 60, `#000000B3`, blur 60, spread -20).
3. **Header row**: space-between auto-layout — brand mark (8×8 amber circle + "CHRONOPANEL" in Space Grotesk 12/700, tracking 18%) on the left; rocker switch component on the right (40×20 pill, `#101214` fill, inset shadow, 14×14 amber thumb).
4. **Readout card**: full-width, fill `#0d0f11`, radius 12, inset shadow. Two overlapping text layers: a background layer with `88:88:88` in `#2b2620`, and a foreground layer with the live value in `#ffb347`, both Share Tech Mono 40px, 6% letter spacing, add a layer blur / glow effect (amber, 12px) to the foreground only.
5. **Buttons**: 3 auto-layout pills (LAP / START / RESET), Space Grotesk 12/700 uppercase, radius 10, 2px drop shadow for a "pressed key" feel; START uses amber fill, RESET uses transparent fill with `#e2574c` stroke on hover state.
6. **Lap tape**: fill `#0d0f11`, radius 10, dashed 1px divider (`#34373b`) between list rows, index in teal, time in amber, both Share Tech Mono 13px.
7. Save each repeated piece (button, switch, readout) as a **Figma component** with variants (default / hover / active / disabled) so the states match the CSS `:hover`, `:active`, and `:disabled` rules above.

## 🧩 Tech notes

- The "ghost digit" effect is pure CSS: a `::before` pseudo-element renders a dim `88:88:88` string behind the real value using `content: attr(data-ghost)`, positioned with `inset: 0` over the same monospace box.
- The stopwatch never uses `setInterval` for the running clock — it uses `requestAnimationFrame` and computes elapsed time from `performance.now()`, so it stays accurate even if the tab is briefly throttled.

## 📄 License

MIT — free to use, modify, and ship as part of your own portfolio.
