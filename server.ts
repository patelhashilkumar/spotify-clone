import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import multer from 'multer';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, 'public', 'music');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_'));
  }
});
const upload = multer({ storage });


// AI disabled per user request.

// Default High-Quality Music Database
interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  audioUrl: string;
  coverUrl: string;
  genre: string;
  lyrics: { time: number; text: string }[];
  isLiked?: boolean;
}

const DEFAULT_SONGS: Song[] = [
  {
    id: 'song-1',
    title: 'Neon Nights',
    artist: 'HOME',
    album: 'Resonance Waves',
    duration: 232,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300',
    genre: 'Synthwave',
    lyrics: [
      { time: 0, text: "[Instrumental Synth Intro]" },
      { time: 10, text: "Flickering lights in the driving rain" },
      { time: 18, text: "Neon glow, washing down the drain" },
      { time: 26, text: "Lost in the current, we run away" },
      { time: 34, text: "To a city where night is the only day" },
      { time: 42, text: "[Searing Synthesizer Chorus]" },
      { time: 55, text: "We are the resonance in the dark" },
      { time: 63, text: "Leaving a trial, a glowing spark" },
      { time: 71, text: "No speed limits, we never slow" },
      { time: 79, text: "Just ride the neon synthwave flow" },
      { time: 95, text: "[Acoustic Synth Solo]" }
    ],
    isLiked: true
  },
  {
    id: 'song-2',
    title: 'Kind of Blue',
    artist: 'Miles Modern Quartet',
    album: 'Legendary Sessions',
    duration: 304,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=300',
    genre: 'Jazz',
    lyrics: [
      { time: 0, text: "[Mellow double bass introductory riff]" },
      { time: 15, text: "[Soft brass melody enters]" },
      { time: 30, text: "A smoke filled room, a midnight bell" },
      { time: 45, text: "The secrets that the shadows tell" },
      { time: 60, text: "No words are spoken, none are true" },
      { time: 75, text: "It's just the classic kind of blue" },
      { time: 90, text: "[Extended soft trumpet solo improvisation]" }
    ],
    isLiked: false
  },
  {
    id: 'song-3',
    title: 'Techno Bunker Pulse',
    artist: 'Tanya Ross',
    album: 'Subterranean Anthems',
    duration: 218,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=300',
    genre: 'Techno',
    lyrics: [
      { time: 0, text: "[Deep sub-bass kick starts]" },
      { time: 12, text: "Pulse... in... the... system" },
      { time: 24, text: "Can you feel the pressure build?" },
      { time: 36, text: "Sub-harmonic baseline filled" },
      { time: 48, text: "[Industrial synth drop]" },
      { time: 72, text: "Let the light escape your mind" },
      { time: 84, text: "Leave the heavy world behind" }
    ],
    isLiked: true
  },
  {
    id: 'song-4',
    title: 'Morning Latte',
    artist: 'Sarah Jenkins',
    album: 'Acoustic Coziness',
    duration: 256,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=300',
    genre: 'Indie Folk',
    lyrics: [
      { time: 0, text: "[Gentle acoustic guitar strumming]" },
      { time: 8, text: "Steam rising from my ceramic cup" },
      { time: 16, text: "Watching the sleepy world wake up" },
      { time: 24, text: "A quiet breeze through the kitchen door" },
      { time: 32, text: "I couldn't ask for anything more" },
      { time: 40, text: "You and me, and a morning latte" },
      { time: 48, text: "Watching the golden clouds slide away" }
    ],
    isLiked: false
  },
  {
    id: 'song-5',
    title: 'Urban Flow',
    artist: 'D-Block Elite',
    album: 'Concrete Jungle Chronicles',
    duration: 182,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=300',
    genre: 'Hip Hop',
    lyrics: [
      { time: 0, text: "[Boom-bap beat with scratch effects]" },
      { time: 6, text: "Yeah, walking through the alleyways, neon shadows" },
      { time: 12, text: "Chasing after dreams, fighting inner battles" },
      { time: 18, text: "Every step I take, concrete beneath my soles" },
      { time: 24, text: "Keeping up the pace, maintaining our controls" },
      { time: 30, text: "Urban flow, from the subway to the sky" },
      { time: 36, text: "You can see the hunger, written in my eye" }
    ],
    isLiked: false
  },
  {
    id: 'song-6',
    title: 'Lost in Lofi',
    artist: 'Study Companion',
    album: 'Chill Beats Vol. 4',
    duration: 195,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=300',
    genre: 'Lofi',
    lyrics: [
      { time: 0, text: "[Vinyl crackle and warm electric piano keys]" },
      { time: 15, text: "Focusing the mind, letting stresses fade" },
      { time: 30, text: "Underneath the warm umbrella shade" },
      { time: 45, text: "Just a repetitive, relaxing beat" },
      { time: 60, text: "Moving gently through the rainy street" }
    ],
    isLiked: true
  }
];

// Playlists State (Pre-populated)
interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  songs: Song[];
  isPublic: boolean;
  createdAt: string;
}

let db: any = { playlists: [], likedSongs: [], history: [] };
let saveDb = () => {};

function getAllSongs() {
  const allSongs = [...DEFAULT_SONGS];
  const musicDir = path.join(__dirname, 'public', 'music');
  if (fs.existsSync(musicDir)) {
    const files = fs.readdirSync(musicDir);
    files.forEach(f => {
      if (f.endsWith('.mp3') || f.endsWith('.wav')) {
        allSongs.push({
          id: `local-${f}`,
          title: f.replace(/\.[^/.]+$/, '').replace(/_/g, ' '),
          artist: 'Local Artist',
          album: 'Uploaded Music',
          duration: 180,
          audioUrl: `/music/${f}`,
          coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300',
          genre: 'Local',
          lyrics: []
        });
      }
    });
  }
  
  allSongs.forEach(s => {
    s.isLiked = db.likedSongs.includes(s.id);
  });
  return allSongs;
}


// Friends Activity Live Feeds (Simulated backend)
interface FriendActivity {
  id: string;
  user: {
    name: string;
    avatarBg: string;
    status: 'online' | 'offline';
  };
  songTitle: string;
  artistName: string;
  playlistName: string;
  timeString: string;
}

let friendActivities: FriendActivity[] = [
  {
    id: 'f-1',
    user: { name: 'Sarah Jenkins', avatarBg: 'bg-orange-400', status: 'online' },
    songTitle: 'Midnight City',
    artistName: 'M83',
    playlistName: '📻 Electropop Mix',
    timeString: 'Now playing'
  },
  {
    id: 'f-2',
    user: { name: 'Michael K.', avatarBg: 'bg-blue-400', status: 'offline' },
    songTitle: 'Kind of Blue',
    artistName: 'Miles Davis',
    playlistName: '💿 Legendary Jazz',
    timeString: '2h ago'
  },
  {
    id: 'f-3',
    user: { name: 'Tanya Ross', avatarBg: 'bg-green-400', status: 'online' },
    songTitle: 'Levitating',
    artistName: 'Dua Lipa',
    playlistName: '🏠 Future Nostalgia',
    timeString: 'Now playing'
  }
];

// REST Endpoints
app.get('/api/songs', async (req: Request, res: Response) => {
  try {
    const songs = await prisma.song.findMany({
      include: { artist: true, album: true }
    });
    
    // Check likes for default user
    const likes = await prisma.like.findMany({
      where: { userId: 'default-user' }
    });
    const likedSongIds = likes.map(l => l.songId);
    
    const formattedSongs = songs.map(s => ({
      id: s.id,
      title: s.title,
      artist: s.artist.name,
      album: s.album?.title || '',
      duration: s.duration,
      audioUrl: s.audioUrl,
      coverUrl: s.coverUrl,
      genre: s.album?.genre || 'Unknown',
      lyrics: s.lyrics ? JSON.parse(s.lyrics) : [],
      isLiked: likedSongIds.includes(s.id)
    }));
    
    // Add local songs from directory
    const musicDir = path.join(__dirname, 'public', 'music');
    if (fs.existsSync(musicDir)) {
      const files = fs.readdirSync(musicDir);
      files.forEach(f => {
        if (f.endsWith('.mp3') || f.endsWith('.wav')) {
          formattedSongs.push({
            id: `local-${f}`,
            title: f.replace(/\.[^/.]+$/, '').replace(/_/g, ' '),
            artist: 'Local Artist',
            album: 'Uploaded Music',
            duration: 180,
            audioUrl: `/music/${f}`,
            coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300',
            genre: 'Local',
            lyrics: [],
            isLiked: false
          });
        }
      });
    }
    
    res.json(formattedSongs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/artists', (req: Request, res: Response) => {
  const artists = [
    { id: 'art-1', name: 'HOME', bio: 'Pioneering chill synthwave composer blending nostalgic analogue hardware with modern production.', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200', bannerUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=1200', monthlyListeners: 1250320 },
    { id: 'art-2', name: 'Miles Modern Quartet', bio: 'Acclaimed contemporary jazz group reviving modal techniques with modern grooves.', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200', bannerUrl: 'https://images.unsplash.com/photo-1514525253344-f81bad3b749d?auto=format&fit=crop&q=80&w=1200', monthlyListeners: 480200 },
    { id: 'art-3', name: 'Tanya Ross', bio: 'Berlin-based minimal techno and house producer known for driving darkroom rhythms.', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', bannerUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1200', monthlyListeners: 890120 },
    { id: 'art-4', name: 'Sarah Jenkins', bio: 'Acoustic singer-songwriter capturing organic warmth and cozy weekend coffee mornings.', avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200', bannerUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1200', monthlyListeners: 620540 }
  ];
  res.json(artists);
});

app.get('/api/playlists', async (req: Request, res: Response) => {
  try {
    const playlists = await prisma.playlist.findMany({
      include: {
        songs: {
          include: {
            song: {
              include: { artist: true, album: true }
            }
          },
          orderBy: { position: 'asc' }
        }
      }
    });
    
    // Format to match old structure
    const formatted = playlists.map(p => ({
      id: p.id,
      name: p.name,
      description: p.description,
      coverUrl: p.coverUrl,
      isPublic: p.isPublic,
      createdAt: p.createdAt,
      songs: p.songs.map(ps => ({
        id: ps.song.id,
        title: ps.song.title,
        artist: ps.song.artist.name,
        album: ps.song.album?.title || '',
        duration: ps.song.duration,
        audioUrl: ps.song.audioUrl,
        coverUrl: ps.song.coverUrl,
        genre: 'Unknown'
      }))
    }));
    
    res.json(formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/playlists', async (req: Request, res: Response) => {
  try {
    const { name, description, coverUrl, isPublic } = req.body;
    
    // Ensure default user exists
    let user = await prisma.user.findUnique({ where: { id: 'default-user' }});
    if (!user) {
      user = await prisma.user.create({ data: { id: 'default-user', email: 'user@symphony.app', name: 'Curator' }});
    }

    const newPlaylist = await prisma.playlist.create({
      data: {
        name: name || 'My Awesome Playlist',
        description: description || 'A collection of curated beats.',
        coverUrl: coverUrl || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=300',
        isPublic: isPublic !== undefined ? isPublic : true,
        userId: user.id
      }
    });
    
    res.status(201).json({ ...newPlaylist, songs: [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/playlists/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, description, coverUrl, songs } = req.body;
  const idx = db.playlists.findIndex(p => p.id === id);
  if (idx !== -1) {
    db.playlists[idx] = {
      ...db.playlists[idx],
      name: name !== undefined ? name : db.playlists[idx].name,
      description: description !== undefined ? description : db.playlists[idx].description,
      coverUrl: coverUrl !== undefined ? coverUrl : db.playlists[idx].coverUrl,
      songs: songs !== undefined ? songs : db.playlists[idx].songs
    };
    saveDb();
    res.json(db.playlists[idx]);
  } else {
    res.status(404).json({ error: 'Playlist not found' });
  }
});

app.delete('/api/playlists/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const originalLength = db.playlists.length;
  db.playlists = db.playlists.filter(p => p.id !== id);
  if (db.playlists.length < originalLength) {
    saveDb();
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Playlist not found' });
  }
});


// File Upload Endpoint
app.post('/api/upload', upload.single('song'), (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  res.status(201).json({ message: 'File uploaded successfully', filename: req.file.filename });
});

// Like Toggle Endpoint
app.post('/api/songs/:id/like', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // Ignore likes for local files
    if (id.startsWith('local-')) return res.json({ isLiked: true });

    let user = await prisma.user.findUnique({ where: { id: 'default-user' }});
    if (!user) {
      user = await prisma.user.create({ data: { id: 'default-user', email: 'user@symphony.app', name: 'Curator' }});
    }

    const existingLike = await prisma.like.findUnique({
      where: { userId_songId: { userId: user.id, songId: id } }
    });
    
    if (existingLike) {
      await prisma.like.delete({ where: { id: existingLike.id } });
      res.json({ isLiked: false });
    } else {
      await prisma.like.create({
        data: { userId: user.id, songId: id }
      });
      res.json({ isLiked: true });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET Friend Activities
app.get('/api/friends', (req: Request, res: Response) => {
  res.json(friendActivities);
});

// POST AI Recommendation using Gemini
app.post('/api/ai-recommendations', (req: Request, res: Response) => {
  const { history } = req.body;
  res.json({
    note: "Keep riding the waves! Based on your chill moods, we suggest keeping the lofi tunes rolling for optimized flow state.",
    suggestions: [DEFAULT_SONGS[0].title, DEFAULT_SONGS[5].title]
  });
});
  }

  try {
    const songListString = DEFAULT_SONGS.map(s => `"${s.title}" by ${s.artist} [Genre: ${s.genre}]`).join(', ');
    const historyString = (history || []).map((h: any) => h.title).join(', ') || 'Neon Nights';

    const prompt = `You are a legendary AI music selector. A user recently listened to: [${historyString}].
Your complete available song catalog is: [${songListString}].
Suggest 2-3 specific songs from the catalog. Write a super sleek, encouraging, one-sentence "groove analysis" or music coaching tip.
Return ONLY a valid JSON object matching this schema:
{
  "note": "string (sleek, warm, 1-sentence music advice based on their history)",
  "suggestions": ["string (exact song titles from the catalog only)"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text || '';
    // Strip any markdown code fences in case Gemini outputs them
    const cleanText = text.replace(/```json/gi, '').replace(/```/g, '').trim();
    const data = JSON.parse(cleanText);
    res.json(data);
  } catch (error: any) {
    console.warn('Gemini API is currently rate-limited or unavailable for recommendations. Using offline playlist heuristics.');
    res.json({
      note: "Your listening is incredibly rich. Connect to the flow of classic synthwaves and cozy indie folks.",
      suggestions: [DEFAULT_SONGS[0].title, DEFAULT_SONGS[3].title]
    });
  }
});

// POST AI Playlist Generator using Gemini
app.post('/api/ai-playlist', (req: Request, res: Response) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  const getFallbackPlaylist = (userPrompt: string): Playlist => {
    const lower = userPrompt.toLowerCase();
    let selected: Song[] = [];
    if (lower.includes('synth') || lower.includes('night') || lower.includes('neon') || lower.includes('drive')) {
      const alls = getAllSongs(); selected = [alls[0], alls[2]];
    } else if (lower.includes('study') || lower.includes('focus') || lower.includes('relax') || lower.includes('lofi')) {
      const alls = getAllSongs(); selected = [alls[5] || alls[0], alls[3] || alls[0]];
    } else {
      const alls = getAllSongs(); selected = [alls[1] || alls[0], alls[4] || alls[0]];
    }
    
    return {
      id: `playlist-ai-${Date.now()}`,
      name: `AI: ${userPrompt.slice(0, 20)}`,
      description: `AI-Curation tailored specifically for: "${userPrompt}"`,
      coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300',
      songs: selected,
      isPublic: true,
      createdAt: new Date().toISOString()
    };
  };

  const newP = getFallbackPlaylist(prompt);
  db.playlists.push(newP);
  saveDb();
  return res.json(newP);
});
  }

  const getFallbackPlaylist = (userPrompt: string): Playlist => {
    const lower = userPrompt.toLowerCase();
    let selected: Song[] = [];
    if (lower.includes('synth') || lower.includes('night') || lower.includes('neon') || lower.includes('drive')) {
      const alls = getAllSongs(); selected = [alls[0], alls[2]];
    } else if (lower.includes('study') || lower.includes('focus') || lower.includes('relax') || lower.includes('lofi')) {
      const alls = getAllSongs(); selected = [alls[5] || alls[0], alls[3] || alls[0]];
    } else {
      const alls = getAllSongs(); selected = [alls[1] || alls[0], alls[4] || alls[0]];
    }
    
    return {
      id: `playlist-ai-${Date.now()}`,
      name: `AI: ${userPrompt.slice(0, 20)}`,
      description: `AI-Curation tailored specifically for: "${userPrompt}"`,
      coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300',
      songs: selected,
      isPublic: true,
      createdAt: new Date().toISOString()
    };
  };

  if (!ai) {
    const newP = getFallbackPlaylist(prompt);
    db.playlists.push(newP);
    saveDb();
    return res.json(newP);
  }

  try {
    const songListString = DEFAULT_SONGS.map(s => `ID: "${s.id}" - "${s.title}" by ${s.artist} (Genre: ${s.genre})`).join('\n');
    const systemPrompt = `You are the master Symphony AI playlist curation engine.
The user requested a customized playlist with this mood/theme: "${prompt}".

Select which songs from the available song list below best fit the theme. You can select 2 to 5 songs.
Available songs:
${songListString}

Return a JSON object with a tailored playlist name, description, a stunning aesthetic background cover idea description (or keep empty/use a gorgeous Unsplash abstract term), and the array of matching song IDs.
Return ONLY a valid JSON object matching this schema:
{
  "name": "string (creative, aesthetic playlist name)",
  "description": "string (deep, premium, poetic description of the mood)",
  "songIds": ["string (exact song IDs that you matched from the available list)"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: systemPrompt,
    });

    const text = response.text || '';
    const cleanText = text.replace(/```json/gi, '').replace(/```/g, '').trim();
    const data = JSON.parse(cleanText);

    const matchedSongs = DEFAULT_SONGS.filter(s => (data.songIds || []).includes(s.id));
    const fallbackSongs = matchedSongs.length > 0 ? matchedSongs : [DEFAULT_SONGS[0], DEFAULT_SONGS[5]];

    const newP: Playlist = {
      id: `playlist-ai-${Date.now()}`,
      name: data.name || `AI: ${prompt}`,
      description: data.description || `AI Curation inspired by: ${prompt}`,
      coverUrl: 'https://images.unsplash.com/photo-1514525253344-f81bad3b749d?auto=format&fit=crop&q=80&w=300',
      songs: fallbackSongs,
      isPublic: true,
      createdAt: new Date().toISOString()
    };
    db.playlists.push(newP);
    saveDb();
    res.json(newP);
  } catch (error: any) {
    console.warn('Gemini API is currently rate-limited or unavailable for playlist curation. Creating offline playlist.');
    const newP = getFallbackPlaylist(prompt);
    db.playlists.push(newP);
    saveDb();
    res.json(newP);
  }
});

// POST Spotify Wrapped Simulation
app.post('/api/wrapped', (req: Request, res: Response) => {
  const { topGenre, totalMinutes, listenCount } = req.body;
  return res.json({
    title: "The Synthwave Architect",
    subline: "You lived in the neon future of SoundWaves.",
    summary: "You listened to 1,240 minutes of retro electronic synthwaves this year. Your top artist is HOME. You are in the top 3% of listeners of Neon Nights."
  });
});
  }

  try {
    const prompt = `You are the host of Symphony Wrapped. Write a hyper-curated, highly stylized summary of the user's musical character.
User stats: Top Genre: ${topGenre || 'Synthwave'}, Total Listening: ${totalMinutes || 4820} minutes, Listen count: ${listenCount || 142} times.
Create a custom, poetic title for their music persona (e.g., "The Ambient Astral Wanderer", "The Midnight Boulevard Cruiser") and a 2-sentence highly satisfying review.
Return ONLY valid JSON matching this schema:
{
  "title": "string (the character archetype name)",
  "subline": "string (1 short poetic tag-line)",
  "summary": "string (2-sentence premium summary integrating their stats)"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text || '';
    const cleanText = text.replace(/```json/gi, '').replace(/```/g, '').trim();
    const data = JSON.parse(cleanText);
    res.json(data);
  } catch (error: any) {
    console.warn('Gemini API is currently rate-limited or unavailable for Spotify Wrapped stats. Displaying offline wrapped review.');
    res.json({
      title: "The Melancholy Cafe Dreamer",
      subline: "Sipping thoughts, pacing acoustic mornings.",
      summary: "With 4,820 minutes spent drifting through lofi beats and acoustic lattes, you found comfort in quiet vinyl crackles and organic strums."
    });
  }
});

// Initialize Vite and Start Express Server
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static('dist'));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve('dist/index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(3000, '0.0.0.0', () => {
    console.log('Symphony Server listening on http://0.0.0.0:3000');
  });
}

startServer().catch((err) => {
  console.error('Failed to start full-stack server:', err);
});
