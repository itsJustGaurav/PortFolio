# Gaurav Tiwari — MERN Portfolio

The portfolio website rebuilt as a MERN app.

- **MongoDB + Mongoose** stores projects, services, skills and contact messages
- **Express + Node** serves the REST API
- **React (Vite)** renders the site with the same animations: loader, particles, shattering hero, 3D project slider, tilt cards

## Setup

You need Node.js 18+ and MongoDB (local, or a free MongoDB Atlas cluster).

```bash
npm run install:all                  # installs root, server and client dependencies
cp server/.env.example server/.env   # then edit MONGO_URI if you use Atlas
npm run seed                         # fills MongoDB with projects, services and skills
npm run dev                          # API on :5000, site on http://localhost:5173
```

The site also works without the API: it starts with the data in `client/src/data.json` and switches to live data when the API answers.

## API

| Method | Route | What it does |
|---|---|---|
| GET | `/api/projects` | Projects for the slider |
| GET | `/api/services` | Services & pricing |
| GET | `/api/skills` | Skill cards (`kind: card`) and tech stack (`kind: stack`) |
| POST | `/api/contact` | Saves a message `{ name, email, message }` (5 per 15 min per IP) |

Messages are saved in the `messages` collection. Read them in MongoDB Compass or Atlas.

## Editing your content

- **Projects, services, skills:** edit `server/data.json` and `client/src/data.json` (keep them the same), then run `npm run seed`. Or edit the documents directly in MongoDB.
- **Project screenshots:** replace `client/public/images/project-1.webp` to `project-4.webp` (about 800×450), or point `image` in the data to another file.
- **Live and GitHub links:** fill `liveUrl` and `githubUrl` on a project. The slider shows the buttons only when they are set.
- **Photos:** `client/public/images/me-hero.webp` (hero) and `me-about.webp` (About frame). Transparent PNG or WebP works best.
- **Email shown in the contact box:** `client/src/components/Sections.jsx`, in `Contact`.

## Deploy

```bash
npm run build                      # builds client/dist
NODE_ENV=production npm start      # Express serves the API and the built site on one port
```

Set `MONGO_URI` (and `PORT`) in the host's environment variables. For separate hosting (site on Vercel, API on Render), set `VITE_API_URL` for the client and `CLIENT_URL` for the server.

## Structure

```
server/   server.js (routes) · models.js · seed.js · data.json
client/   src/App.jsx · src/components/* · src/index.css · public/images
```
