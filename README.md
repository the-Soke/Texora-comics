# Texora

A modern comic reading platform inspired by Webtoon and GlobalComix, built with a React/Vite frontend and an Express/Sequelize backend scaffold.

## Structure

- `client/` - React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Framer Motion.
- `server/` - Node.js, Express, Sequelize, MySQL, JWT authentication, ES Modules.
- `africomix-homepage.html` - original static homepage reference.

## Run

```bash
npm install
npm run dev:client
npm run dev:server
```

The client starts with mock services. Set `VITE_API_MODE=api` and `VITE_API_URL=http://localhost:4000/api` to point it at the Express API.
