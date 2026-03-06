# FinanceFlow — SaaS Finance Dashboard

A modern finance dashboard built with Vue 3, TypeScript, and Vite. Track income, expenses, budgets, and view spending analytics with interactive charts.

![Vue 3](https://img.shields.io/badge/Vue-3.4-4FC08D?logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)

## Features

- **Authentication** — login / register pages, JWT token handling, protected routes
- **Dashboard** — total balance, income vs expenses bar chart, recent transactions
- **Transactions** — paginated table with search, category filtering, detail modal
- **Budgets** — create monthly budgets, progress bars with spending thresholds
- **Analytics** — category pie chart, monthly trend line chart, breakdown table
- **Dark Mode** — toggle between light and dark themes (persisted)
- **Responsive** — mobile-friendly sidebar and adaptive grid layout

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Vue 3 (Composition API, `<script setup>`) |
| Language | TypeScript |
| Build Tool | Vite |
| State Management | Pinia |
| Routing | Vue Router |
| Styling | TailwindCSS |
| HTTP Client | Axios |
| Utilities | VueUse |
| Charts | ECharts + vue-echarts |
| Mock API | json-server |

## Project Structure

```
src/
├── api/              # Axios client & API modules (auth, transactions, budgets, analytics)
├── assets/           # Global CSS (Tailwind base + component classes)
├── components/
│   ├── ui/           # Reusable UI: Modal, Spinner, StatCard, Pagination, EmptyState
│   ├── charts/       # ECharts wrappers: Bar, Pie, Line
│   └── dashboard/    # Dashboard-specific components
├── composables/      # useDarkMode, useFormValidation, usePagination
├── layouts/          # DashboardLayout (sidebar + topbar)
├── router/           # Routes + auth navigation guards
├── stores/           # Pinia stores (auth, transactions, budgets)
├── types/            # TypeScript interfaces & constants
└── views/            # Page components (Login, Register, Dashboard, Transactions, Budgets, Analytics)
```

## Prerequisites

- **Node.js** >= 18
- **npm** >= 9

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/finance-dashboard.git
cd finance-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the mock API server

```bash
npm run mock:api
```

This starts json-server on `http://localhost:3001` using `db.json` as the data source.

### 4. Start the development server

Open a **second terminal** and run:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### 5. Log in

Use the demo account on the login page:

- **Email:** `john@example.com`
- **Password:** any value (mock server does not verify passwords)

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run mock:api` | Start json-server mock API on port 3001 |

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory, ready to deploy to any static hosting (Vercel, Netlify, etc.).

## License

MIT
