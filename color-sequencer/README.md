# 🎨 Color Sequencer

A beautifully crafted React application featuring 9 interactive buttons with a sequential color assignment system.

## Features

- **9 interactive buttons** displayed in a 3×3 grid
- **Sequential color assignment** — each click assigns the next color in the palette
- **Buttons lock after use** — disabled once a color is assigned
- **Custom animated cursor** — smooth lag-following ring cursor
- **Progress bar** — tracks how many buttons have been clicked
- **Palette queue** — shows which color comes next with a pulse animation
- **Ambient background** — reacts to the last assigned color
- **Ripple animations**, pop effects, and smooth transitions throughout

## Tech Stack

- **React 18** + Vite
- **CSS Modules** for scoped, maintainable styles
- **Google Fonts** (Syne + DM Mono)
- No external UI libraries — 100% custom

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Then open http://localhost:5173 in your browser.

## Project Structure

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Root component + state logic
├── App.module.css        # App layout styles
├── index.css             # Global styles & CSS variables
├── colors.js             # Color palette definition
└── components/
    ├── ColorButton.jsx   # Individual button with ripple & animations
    ├── ColorButton.module.css
    ├── PaletteStrip.jsx  # Color queue indicator
    ├── PaletteStrip.module.css
    ├── Background.jsx    # Ambient orbs & grid overlay
    ├── Background.module.css
    ├── Cursor.jsx        # Custom animated cursor
    └── Cursor.module.css
```

## How It Works

1. On load, 9 buttons are shown in an uncolored idle state
2. Clicking any button assigns it the **next color** from the sequence
3. The button immediately **disables** and shows the color name + dot
4. A progress bar and palette strip update in real time
5. When all 9 are assigned, a completion banner appears
6. Hit **reset sequence** to start over
