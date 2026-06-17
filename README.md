# Gadu Kethan Krishna Portfolio

A production-ready full stack portfolio built with React, Tailwind CSS, Framer Motion, Node.js, Express, MongoDB, Mongoose, and JWT authentication.

## Features

- Responsive portfolio pages: Home, About, Skills, Projects, Certifications, Contact
- Admin dashboard with protected CRUD for projects and certifications
- Contact form with frontend and backend validation
- MongoDB persistence with Mongoose models
- Optional in-memory fallback for local demo mode when `MONGO_URI` is not configured
- GitHub repositories integration
- Visitor counter, project stats, skeleton loaders, toast notifications
- Dark and light mode
- SEO meta tags, Open Graph tags, robots.txt, sitemap.xml
- Vercel-ready frontend and Render-ready backend configuration

## Quick Start

```bash
npm install
npm run dev
```

Client: http://localhost:5173

Server: http://localhost:5000

Admin login defaults in demo mode:

- Username: `admin`
- Password: `admin12345`

## Environment Setup

Copy `.env.example` to `.env` at the project root for local development. The server reads root `.env` automatically.

```bash
cp .env.example .env
```

Use a real `MONGO_URI` and strong `JWT_SECRET` before deployment.

## Seed Data

```bash
npm run seed
```

The seed script creates an admin user, sample projects, and sample certifications in MongoDB. If no `MONGO_URI` is configured, the app still runs in demo mode but seeding is skipped.

## Deployment

### Frontend on Vercel

- Root directory: `client`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL=https://your-render-api.onrender.com/api`

### Backend on Render

- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `ADMIN_USERNAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`

## API Summary

- `POST /api/auth/login`
- `GET /api/projects`
- `GET /api/projects/:id`
- `POST /api/projects`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`
- `GET /api/certifications`
- `POST /api/certifications`
- `PUT /api/certifications/:id`
- `DELETE /api/certifications/:id`
- `POST /api/contact`
- `GET /api/contact`
- `GET /api/stats`
- `POST /api/visitors`

Protected routes require:

```http
Authorization: Bearer <token>
```
