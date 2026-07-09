# Texora

A modern comic reading platform inspired by Webtoon and GlobalComix, built with a React/Vite frontend and an Express/Sequelize backend scaffold.

## Structure

- `client/` - React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Framer Motion.
- `server/` - Node.js, Express, Sequelize, PostgreSQL, Cloudinary uploads, JWT authentication, ES Modules.
- `africomix-homepage.html` - original static homepage reference.

## Run

```bash
npm install
npm run dev
```

This starts both apps:

- Client: http://localhost:5173
- API: http://localhost:4000/api

The client uses the Express API in development through `client/.env.development`. If PostgreSQL is not running, the API still starts with sample read data so the frontend can load while you set up the database.

## Production Environment

Set these variables on your backend host:

```bash
DATABASE_URL=postgresql://...
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=https://your-frontend-url
CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
```
