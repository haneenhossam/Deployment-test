# Aurelle Atelier

A design-showcase website for a fictional jewelry & accessories atelier. It's a portfolio of designs only: no shop, no prices.

Built with **Vite + React** and React Router. All product artwork is drawn as SVG in code, and all content is fake sample data.

## Features

- **Home**: hero, collections, featured designs, design process, team
- **Designs**: full archive with category chips, search, collection / stage / designer filters and sorting (kept in the URL)
- **Design detail**: live finish switcher (metal + stone recolors the illustration), specs, stage tracker, related designs
- **Collections**: Tidal, Nocturne, Desert Bloom, Meridian
- **Studio**: values and designer profiles
- **Moodboard**: heart designs to save them (stored in the browser)

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing content

All data (24 designs, 4 collections, 4 designers, metals and stones) lives in [`src/data/catalog.js`](src/data/catalog.js).
