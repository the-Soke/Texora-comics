# Texora

A modern comic reading platform inspired by Webtoon and GlobalComix, built with a React/Vite frontend and an Express/Sequelize backend scaffold.

## Structure

- `client/` - React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Framer Motion.
- `server/` - Node.js, Express, Sequelize, MySQL, JWT authentication, ES Modules.
- `africomix-homepage.html` - original static homepage reference.

## Run

```bash
npm install
npm run dev
```

This starts both apps:

- Client: http://localhost:5173
- API: http://localhost:4000/api

The client uses the Express API in development through `client/.env.development`. If MySQL is not running, the API still starts with sample read data so the frontend can load while you set up the database.
