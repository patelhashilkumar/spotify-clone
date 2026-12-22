<p align="center">
  <img src="docs/assets/banner.svg" alt="Spotify Clone" width="100%">
</p>

<p align="center">
  <img alt="React: 19" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white">
  <img alt="style: Tailwind CSS 4" src="https://img.shields.io/badge/style-Tailwind%20CSS%204-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="server: Express" src="https://img.shields.io/badge/server-Express-000000?logo=express&logoColor=white">
  <img alt="database: Prisma + SQLite" src="https://img.shields.io/badge/database-Prisma%20%2B%20SQLite-2D3748?logo=prisma&logoColor=white">
</p>

<p align="center"><b>A practice clone of a music streaming app</b><br>
<i>Browse songs, build playlists, like tracks and upload your own, in an animated interface.</i></p>

<p align="center">
  <a href="#quickstart"><b>Quickstart</b></a> |
  <a href="#features"><b>Features</b></a> |
  <a href="#api"><b>API</b></a>
</p>

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%"></p>

## Features

| Feature | What it does |
|---|---|
| **Player** | Play music with an audio visualiser |
| **Playlists** | Create, edit and delete |
| **Likes** | Save favourite songs |
| **Upload** | Add your own track |
| **Responsive** | Works on phones and desktops |

> A learning project, not affiliated with Spotify. The recommendation and year-in-review endpoints return sample text.

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%"></p>

## How it works

<p align="center"><img src="docs/assets/flow.svg" alt="Animated diagram of how Spotify Clone works" width="100%"></p>

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%"></p>

## Quickstart

You need Node.js 18 or newer.

```bash
git clone https://github.com/patelhashilkumar/spotify-clone.git
cd spotify-clone
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Open **http://localhost:3000**.

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%"></p>

## API

| Path | Purpose |
|---|---|
| `GET /api/songs` | List songs |
| `POST /api/songs/:id/like` | Like or unlike |
| `GET` `POST /api/playlists` | List or create playlists |
| `PUT` `DELETE /api/playlists/:id` | Change or remove a playlist |
| `POST /api/upload` | Upload a song |

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%"></p>

## Repository

```text
src/          React interface
server.ts     Express API
prisma/       database schema and seed
public/       audio files
```

<p align="center"><img src="docs/assets/divider.svg" alt="" width="100%"></p>

## License

MIT
