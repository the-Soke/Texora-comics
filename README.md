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
CLIENT_URLS=https://your-frontend-url,https://your-custom-domain
CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
```

Set these variables on your frontend host before building:

```bash
VITE_API_MODE=api
VITE_API_URL=https://your-backend-url/api
```

If the frontend and backend are deployed together on one origin, `VITE_API_URL` can be omitted and the client will call `/api` on the current site. For separate Render services, `VITE_API_URL` must point to the backend service URL and the backend `CLIENT_URL` or `CLIENT_URLS` must include the frontend URL exactly.
