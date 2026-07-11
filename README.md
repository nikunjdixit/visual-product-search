# Visual Product Search — React Frontend

React + Vite port of the visual product search POC UI. Talks to your Spring
Boot backend (`/api/search`) which does the Vertex AI embedding + pgvector
similarity search.

## Project layout

```
src/
  api/searchApi.js        # fetch call to the backend
  components/
    Header.jsx             # top brand bar
    UploadPanel.jsx         # file picker, drag-drop, preview, controls
    ResultsPanel.jsx        # empty / loading / error / results states
    ProductCard.jsx         # single result card
    SkeletonGrid.jsx         # loading skeleton
  App.jsx                  # wires state + components together
  main.jsx                 # React entry point
  index.css                # all styling (ported from your original HTML)
```

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Point it at your backend

By default it calls `http://localhost:8080/api/search`. To change that,
copy `.env.example` to `.env` and edit the URL:

```bash
cp .env.example .env
```

## Build for production

```bash
npm run build
```

Output goes to `dist/`.
