<div align="center">
  <img src="https://storage.googleapis.com/pr-newsroom-wp/1/2018/11/Spotify_Logo_RGB_Green.png" alt="Spotify Logo" width="200" />
  <h1>Spotify Clone</h1>
  <p>A full-stack Spotify clone featuring beautiful animations and modern web technologies.</p>
</div>

## 🚀 Features

- **Modern UI/UX**: Designed to look and feel like the real Spotify, utilizing smooth animations with Framer Motion.
- **Offline Curations**: Includes offline curated fallback playlists and music discovery paths.
- **Responsive Design**: Fully responsive layout tailored for all device sizes using Tailwind CSS.
- **Robust Backend**: Fast and scalable backend powered by Express and Prisma ORM.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS 4, Framer Motion, Lucide React
- **Backend**: Node.js, Express
- **Database**: Prisma ORM, SQLite (local)

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/patelhashilkumar/spotify-clone.git
   cd spotify-clone
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173` (or the port Vite provides).

## 📄 License

This project is open-source and available under the MIT License.
