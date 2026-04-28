# Technical frontend task

A single-page React app for viewing and filtering **orders**. It includes a data table, search and status filters, date ordering, and a light/dark theme persisted in `localStorage`.

## Tech stack

- [React 19](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vitejs.dev/) for dev server and production build
- [Redux Toolkit](https://redux-toolkit.js.org/) and [React Redux](https://react-redux.js.org/) for client state
- [Tailwind CSS 4](https://tailwindcss.com/) (via `@tailwindcss/vite`)

## Features

- **Orders table** — columns for order ID, customer, status, items (comma-separated), and created date; shows an empty state when no rows match the filters
- **Filters** — text search on **customer name**; if the query is numeric, it matches **order ID** (substring). Status dropdown: All, New, Picking, Delivering, Delivered. Sort by **Latest** or **Oldest** creation date
- **Theme** — light/dark mode toggle in the header; preference is saved under `themeMode` in `localStorage`

## Prerequisites

- **Node.js** (LTS recommended; the project uses modern tooling compatible with current Node releases)

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server (with hot reload):

```bash
npm run dev
```

Open the URL printed in the terminal (typically `http://localhost:5173`).

## Scripts

| Command           | Description                                    |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start Vite in development mode                 |
| `npm run build`   | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Serve the production build locally             |
| `npm run lint`    | Run ESLint on the project                      |

## Project layout

```text
src/
  components/     # Header, Filters, Table
  pages/          # Order page shell
  shared/
    data/         # Static orders data
    slices/       # Redux order slice (theme, filters, orders)
    utils/        # Types and enums (Order, STATUS, MODE, DATE)
  App.tsx
  main.tsx
  store.ts        # Redux store configuration
```

## License

Private project (`"private": true` in `package.json`).
