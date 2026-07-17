<div align="center">
  <img src="https://storage.googleapis.com/pr-newsroom-wp/1/2018/11/Spotify_Logo_RGB_Green.png" alt="Spotify Logo" width="200" />
  <h1>Spotify Clone</h1>
  <p>A full-stack Spotify clone featuring AI-powered capabilities, beautiful animations, and modern web technologies.</p>
</div>

## 🚀 Features

- **Modern UI/UX**: Designed to look and feel like the real Spotify, utilizing smooth animations with Framer Motion.
- **AI Integration**: Powered by Google's Gemini AI to enhance music discovery and user experience.
- **Responsive Design**: Fully responsive layout tailored for all device sizes using Tailwind CSS.
- **Robust Backend**: Fast and scalable backend powered by Express and Prisma ORM.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS 4, Framer Motion, Lucide React
- **Backend**: Node.js, Express
- **Database**: Prisma ORM, SQLite (local)
- **AI**: `@google/genai` (Gemini API)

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

3. Configure Environment Variables:
   Create a `.env` file in the root directory (you can copy from `.env.example` if it exists) and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. Set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open your browser and navigate to `http://localhost:5173` (or the port Vite provides).

## 📄 License

This project is open-source and available under the MIT License.
