import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, SkipForward, SkipBack, Shuffle, RotateCcw, 
  Volume2, VolumeX, Heart, Search, Home, Library, Plus, 
  Sparkles, ListMusic, User, ArrowLeft, ArrowRight, Mic, 
  Clock, Share2, Globe, Lock, Trash2, Edit3, Music, X,
  Check, Info, Flame, Trophy, HelpCircle, Maximize2, Disc, Headphones
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import LandingPage from './components/LandingPage';
import AudioVisualizer from './components/AudioVisualizer';

// Types
interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  audioUrl: string;
  coverUrl: string;
  genre: string;
  lyrics: { time: number; text: string }[];
  isLiked?: boolean;
}

interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  songs: Song[];
  isPublic: boolean;
  createdAt: string;
}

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

interface WrappedData {
  title: string;
  subline: string;
  summary: string;
}

interface Artist {
  id: string;
  name: string;
  bio: string;
  avatarUrl: string;
  bannerUrl: string;
  monthlyListeners: number;
}

export default function App() {
  // Navigation & View Control
  const [currentView, setCurrentView] = useState<'landing' | 'app'>('landing');
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'library' | 'artist' | 'album' | 'profile' | 'lyrics'>('home');

  // User Profile
  const [username, setUsername] = useState('Alex Rivera');
  const [userBio, setUserBio] = useState('Senior Frontend Developer & Avid Synthesizer Enthusiast.');
  const [userAvatarColor, setUserAvatarColor] = useState('bg-indigo-600');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Audio Engine & Player States
  const [songs, setSongs] = useState<Song[]>([]);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  
  // Custom Playlists & Library States
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [selectedAlbumSongs, setSelectedAlbumSongs] = useState<Song[]>([]);
  const [selectedAlbumName, setSelectedAlbumName] = useState('');
  const [selectedAlbumCover, setSelectedAlbumCover] = useState('');

  // Queue Management
  const [queue, setQueue] = useState<Song[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);

  // Interaction Modals / UI States
  const [searchQuery, setSearchQuery] = useState('');
  const [voiceSearchActive, setVoiceSearchActive] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [showAddSongModal, setShowAddSongModal] = useState<string | null>(null); // songId to add
  
  // AI Features State
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGeneratingAiPlaylist, setIsGeneratingAiPlaylist] = useState(false);
  const [aiRecommendNote, setAiRecommendNote] = useState('Listen to lofi and synthwave to ignite your creative workspace.');
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [isFetchingAiRecommendations, setIsFetchingAiRecommendations] = useState(false);

  // Spotify Wrapped Simulation State
  const [isWrappedActive, setIsWrappedActive] = useState(false);
  const [wrappedStep, setWrappedStep] = useState(1);
  const [wrappedData, setWrappedData] = useState<WrappedData | null>(null);
  const [isGeneratingWrapped, setIsGeneratingWrapped] = useState(false);

  // Friends Activity State
  const [friends, setFriends] = useState<FriendActivity[]>([]);
  const [showFriendActivity, setShowFriendActivity] = useState(true);

  // DOM Refs
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lyricContainerRef = useRef<HTMLDivElement | null>(null);

  // Fetch initial data from server
  useEffect(() => {
    async function initData() {
      try {
        const resSongs = await fetch('/api/songs');
        if (resSongs.ok) {
          const songsData = await resSongs.json();
          setSongs(songsData);
          if (songsData.length > 0) {
            setCurrentSong(songsData[0]);
            setQueue(songsData);
          }
        }

        const resPlaylists = await fetch('/api/playlists');
        if (resPlaylists.ok) {
          setPlaylists(await resPlaylists.json());
        }

        const resFriends = await fetch('/api/friends');
        if (resFriends.ok) {
          setFriends(await resFriends.json());
        }
      } catch (err) {
        console.warn('Network issue or backend starting. Loading fallback initial structures.');
        // High fidelity fallback structures in case API server isn't up during bundling
        const fallbacks: Song[] = [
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
              { time: 42, text: "[Searing Synthesizer Chorus]" }
            ],
            isLiked: true
          }
        ];
        setSongs(fallbacks);
        setCurrentSong(fallbacks[0]);
        setQueue(fallbacks);
      }
    }
    initData();
  }, []);

  // Sync Listen log with backend to get personalized recommendations
  useEffect(() => {
    if (currentSong) {
      triggerAiRecommendations();
    }
  }, [currentSong]);

  const triggerAiRecommendations = async () => {
    if (!currentSong) return;
    setIsFetchingAiRecommendations(true);
    try {
      const res = await fetch('/api/ai-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history: [currentSong] })
      });
      if (res.ok) {
        const data = await res.json();
        setAiRecommendNote(data.note);
        setAiSuggestions(data.suggestions || []);
      }
    } catch (e) {
      console.warn('AI Recommendations API fallback.');
    } finally {
      setIsFetchingAiRecommendations(false);
    }
  };

  // HTML5 Audio Event Listeners Synchronizer
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTime(audio.currentTime);

    // Auto-scroll lyrics
    if (lyricContainerRef.current && currentSong?.lyrics) {
      const activeIdx = currentSong.lyrics.findIndex(
        (l, index) => {
          const next = currentSong.lyrics[index + 1];
          return audio.currentTime >= l.time && (!next || audio.currentTime < next.time);
        }
      );
      if (activeIdx !== -1) {
        const activeEl = lyricContainerRef.current.children[activeIdx] as HTMLElement;
        if (activeEl) {
          lyricContainerRef.current.scrollTo({
            top: activeEl.offsetTop - 60,
            behavior: 'smooth'
          });
        }
      }
    }
  };

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setDuration(audio.duration);
  };

  const handleAudioEnded = () => {
    handleNext();
  };

  // Playback Operations
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const seekValue = parseFloat(e.target.value);
    audio.currentTime = seekValue;
    setCurrentTime(seekValue);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (v > 0) setIsMuted(false);
  };

  const selectSong = (song: Song, customQueue?: Song[]) => {
    setCurrentSong(song);
    setIsPlaying(true);
    if (customQueue) {
      setQueue(customQueue);
      const idx = customQueue.findIndex(s => s.id === song.id);
      setQueueIndex(idx !== -1 ? idx : 0);
    } else {
      // Find inside general list
      const idx = queue.findIndex(s => s.id === song.id);
      if (idx !== -1) setQueueIndex(idx);
    }
  };

  const handleNext = () => {
    if (queue.length === 0) return;
    let nextIdx = queueIndex + 1;
    if (isShuffle) {
      nextIdx = Math.floor(Math.random() * queue.length);
    } else if (nextIdx >= queue.length) {
      nextIdx = isRepeat ? 0 : queue.length - 1;
    }
    setQueueIndex(nextIdx);
    setCurrentSong(queue[nextIdx]);
    setCurrentTime(0);
  };

  const handlePrev = () => {
    if (queue.length === 0) return;
    let prevIdx = queueIndex - 1;
    if (prevIdx < 0) {
      prevIdx = isRepeat ? queue.length - 1 : 0;
    }
    setQueueIndex(prevIdx);
    setCurrentSong(queue[prevIdx]);
    setCurrentTime(0);
  };

  // Keyboard Shortcuts Handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid firing if the user is writing in inputs
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        handlePlayPause();
      } else if (e.code === 'ArrowRight' && e.ctrlKey) {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft' && e.ctrlKey) {
        e.preventDefault();
        handlePrev();
      } else if (e.code === 'ArrowUp') {
        e.preventDefault();
        setVolume(prev => Math.min(1, prev + 0.1));
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        setVolume(prev => Math.max(0, prev - 0.1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, queueIndex, queue, isShuffle, isRepeat]);

  // Playlist Operations
  const createNewPlaylist = async () => {
    try {
      const name = prompt('Enter playlist name:', 'My Symphony Curation');
      if (!name) return;
      const desc = prompt('Enter description (optional):', 'Selected background waves.');
      
      const res = await fetch('/api/playlists', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description: desc })
      });
      if (res.ok) {
        const newP = await res.json();
        setPlaylists(prev => [...prev, newP]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deletePlaylist = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this playlist?')) return;
    try {
      const res = await fetch(`/api/playlists/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setPlaylists(prev => prev.filter(p => p.id !== id));
        if (selectedPlaylist?.id === id) {
          setSelectedPlaylist(null);
          setActiveTab('home');
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addSongToPlaylist = async (playlistId: string, song: Song) => {
    const playlist = playlists.find(p => p.id === playlistId);
    if (!playlist) return;
    if (playlist.songs.some(s => s.id === song.id)) {
      alert('This song is already in the playlist.');
      setShowAddSongModal(null);
      return;
    }
    const updatedSongs = [...playlist.songs, song];
    try {
      const res = await fetch(`/api/playlists/${playlistId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ songs: updatedSongs })
      });
      if (res.ok) {
        const freshPlaylist = await res.json();
        setPlaylists(prev => prev.map(p => p.id === playlistId ? freshPlaylist : p));
        if (selectedPlaylist?.id === playlistId) {
          setSelectedPlaylist(freshPlaylist);
        }
        setShowAddSongModal(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('song', file);
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        alert('Song uploaded successfully! Please refresh to see it.');
        // optionally refresh songs from /api/songs here
        const resSongs = await fetch('/api/songs');
        if (resSongs.ok) {
          setSongs(await resSongs.json());
        }
      } else {
        alert('Upload failed');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Gemini AI Playlist Builder
  const handleAiPlaylistGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setIsGeneratingAiPlaylist(true);
    try {
      const res = await fetch('/api/ai-playlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt })
      });
      if (res.ok) {
        const generatedP = await res.json();
        setPlaylists(prev => [generatedP, ...prev]);
        setSelectedPlaylist(generatedP);
        setActiveTab('library');
        setAiPrompt('');
      } else {
        alert('Could not complete dynamic generation.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAiPlaylist(false);
    }
  };

  // Simulated Voice Search
  const triggerVoiceSearch = () => {
    if (voiceSearchActive) return;
    setVoiceSearchActive(true);
    setVoiceTranscript('Listening to your environment...');

    const promptSamples = [
      'late night chill lofi',
      'ambient coffee shop music',
      'high energy coding beats',
      'retro synthwave drive'
    ];

    setTimeout(() => {
      const randomPrompt = promptSamples[Math.floor(Math.random() * promptSamples.length)];
      setVoiceTranscript(`&quot;${randomPrompt}&quot;`);
      setSearchQuery(randomPrompt);
      setTimeout(() => {
        setVoiceSearchActive(false);
        setVoiceTranscript('');
      }, 1000);
    }, 2200);
  };

  // Like Song Toggle
  const toggleLikeSong = async (song: Song) => {
    try {
      await fetch(`/api/songs/${song.id}/like`, { method: 'POST' });
    } catch (e) {
      console.error(e);
    }
    const updatedSongs = songs.map(s => {
      if (s.id === song.id) {
        return { ...s, isLiked: !s.isLiked };
      }
      return s;
    });
    setSongs(updatedSongs);
    if (currentSong?.id === song.id) {
      setCurrentSong({ ...currentSong, isLiked: !currentSong.isLiked });
    }
  };

  // Launch Spotify Wrapped Clone using Gemini
  const triggerWrapped = async () => {
    setIsGeneratingWrapped(true);
    try {
      const res = await fetch('/api/wrapped', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topGenre: 'Synthwave',
          totalMinutes: 1420,
          listenCount: 248
        })
      });
      if (res.ok) {
        setWrappedData(await res.json());
        setIsWrappedActive(true);
        setWrappedStep(1);
      }
    } catch (e) {
      setIsWrappedActive(true);
    } finally {
      setIsGeneratingWrapped(false);
    }
  };

  // Open Artist Profile
  const openArtistPage = async (artistName: string) => {
    try {
      const res = await fetch('/api/artists');
      if (res.ok) {
        const artists: Artist[] = await res.json();
        const matched = artists.find(a => a.name.toLowerCase() === artistName.toLowerCase()) || artists[0];
        setSelectedArtist(matched);
        setActiveTab('artist');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Open Album Page
  const openAlbumPage = (albumName: string, coverUrl: string) => {
    const albumSongs = songs.filter(s => s.album.toLowerCase() === albumName.toLowerCase());
    setSelectedAlbumName(albumName);
    setSelectedAlbumCover(coverUrl);
    setSelectedAlbumSongs(albumSongs.length > 0 ? albumSongs : songs.slice(0, 3));
    setActiveTab('album');
  };

  // Helpers
  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

    // Dynamic Ambient Background
  const getAmbientGradient = (genre?: string) => {
    switch (genre?.toLowerCase()) {
      case 'synthwave': return 'from-purple-900/40 via-[#121212] to-[#121212]';
      case 'electronic': return 'from-blue-900/40 via-[#121212] to-[#121212]';
      case 'lofi': return 'from-orange-900/30 via-[#121212] to-[#121212]';
      case 'jazz': return 'from-amber-900/30 via-[#121212] to-[#121212]';
      case 'classical': return 'from-slate-800/50 via-[#121212] to-[#121212]';
      case 'local': return 'from-emerald-900/30 via-[#121212] to-[#121212]';
      default: return 'from-zinc-900/40 via-[#121212] to-[#121212]';
    }
  };

  // Filters
  const filteredSongs = songs.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const likedSongsList = songs.filter(s => s.isLiked);

  return (
    <div id="app-root-container" className="h-full">
      {currentView === 'landing' ? (
        <LandingPage onLaunchPlayer={() => setCurrentView('app')} />
      ) : (
        <div id="premium-streaming-dashboard" className="flex flex-col h-screen w-full bg-black text-white font-sans overflow-hidden transition-colors duration-1000">
          
          {/* Main App Container */}
          <div className="flex flex-1 overflow-hidden p-2 pb-0 gap-2">
            
            {/* Left Sidebar Layout */}
            <aside id="app-sidebar" className="hidden md:flex w-[280px] bg-[#121212] rounded-lg flex-col p-5 gap-6 select-none shrink-0">
              {/* Logo */}
              <div onClick={() => setActiveTab('home')} className="flex items-center gap-2.5 cursor-pointer">
                <div className="w-8 h-8 bg-[#1DB954] rounded-full flex items-center justify-center shadow-[0_0_12px_rgba(29,185,84,0.2)]">
                  <div className="w-4 h-4 bg-black rounded-full" />
                </div>
                <span className="font-black text-xl tracking-tight">Symphony</span>
              </div>

              {/* Navigation Group */}
              <nav id="sidebar-nav" className="flex flex-col gap-3.5">
                <button 
                  id="nav-home"
                  onClick={() => { setActiveTab('home'); setSelectedPlaylist(null); }}
                  className={`flex items-center gap-4 font-bold text-sm text-left transition-colors cursor-pointer ${activeTab === 'home' ? 'text-[#1DB954]' : 'text-zinc-400 hover:text-white'}`}
                >
                  <Home size={18} /> Home
                </button>
                <button 
                  id="nav-search"
                  onClick={() => { setActiveTab('search'); setSelectedPlaylist(null); }}
                  className={`flex items-center gap-4 font-bold text-sm text-left transition-colors cursor-pointer ${activeTab === 'search' ? 'text-[#1DB954]' : 'text-zinc-400 hover:text-white'}`}
                >
                  <Search size={18} /> Search
                </button>
                <button 
                  id="nav-library"
                  onClick={() => { setActiveTab('library'); setSelectedPlaylist(null); }}
                  className={`flex items-center gap-4 font-bold text-sm text-left transition-colors cursor-pointer ${activeTab === 'library' ? 'text-[#1DB954]' : 'text-zinc-400 hover:text-white'}`}
                >
                  <Library size={18} /> Your Library
                </button>
              </nav>

              {/* Action Rows */}
              <div className="flex flex-col gap-3.5 mt-2">
                <button 
                  id="btn-create-playlist"
                  onClick={createNewPlaylist}
                  className="flex items-center gap-4 text-xs font-bold text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <div className="bg-zinc-800 p-1.5 rounded-sm text-white">
                    <Plus size={12} />
                  </div>
                  Create Playlist
                </button>
                <button 
                  id="btn-liked-playlist"
                  onClick={() => { setActiveTab('library'); setSelectedPlaylist(null); }}
                  className="flex items-center gap-4 text-xs font-bold text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <div className="bg-gradient-to-br from-indigo-700 to-blue-300 p-1.5 rounded-sm text-white">
                    <Heart size={12} fill="currentColor" />
                  </div>
                  Liked Songs ({likedSongsList.length})
                </button>
              </div>

              <div className="h-[1px] bg-zinc-800/60 w-full my-2" />

              {/* Custom Playlists list panel */}
              <div id="playlists-scroller" className="flex-1 overflow-y-auto flex flex-col gap-2.5 text-xs text-zinc-400">
                <span className="font-bold text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Playlists</span>
                {playlists.map((p) => (
                  <div 
                    key={p.id}
                    onClick={() => { setSelectedPlaylist(p); setActiveTab('library'); }}
                    className={`flex items-center justify-between group rounded px-2 py-1.5 cursor-pointer transition-all ${selectedPlaylist?.id === p.id ? 'bg-[#282828] text-white font-bold' : 'hover:bg-zinc-900 hover:text-white'}`}
                  >
                    <span className="truncate pr-2">{p.name}</span>
                    <button 
                      onClick={(e) => deletePlaylist(p.id, e)}
                      className="opacity-0 group-hover:opacity-100 hover:text-red-400 transition-opacity p-0.5"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </aside>

            {/* Main Center Stage Area */}
            <main id="app-main-stage" className="flex-1 flex flex-col bg-[#121212] rounded-lg overflow-hidden relative">
              
              {/* Glass Header */}
              <header className="h-16 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20 bg-black/20 backdrop-blur-md border-b border-white/5 select-none shrink-0">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-zinc-400 cursor-pointer hover:text-white">‹</div>
                  <div className="w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-zinc-400 cursor-pointer hover:text-white">›</div>
                </div>

                {/* Profile Controls */}
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setCurrentView('landing')}
                    className="text-xs font-bold text-zinc-400 hover:text-white transition-colors border border-zinc-700 px-3.5 py-1.5 rounded-full"
                  >
                    View Landing
                  </button>
                  <button 
                    id="btn-wrapped-trigger"
                    onClick={triggerWrapped}
                    disabled={isGeneratingWrapped}
                    className="bg-zinc-800 text-xs text-zinc-300 font-bold px-4 py-1.5 rounded-full hover:scale-105 active:scale-95 transition-transform flex items-center gap-1.5 hover:text-emerald-400"
                  >
                    <Sparkles size={12} /> {isGeneratingWrapped ? 'Curating...' : 'Wrapped 2026'}
                  </button>
                  
                  <div 
                    onClick={() => setActiveTab('profile')}
                    className="flex items-center gap-2 bg-black/50 hover:bg-black/80 rounded-full p-1 pr-3 cursor-pointer transition-colors"
                  >
                    <div className={`w-7 h-7 rounded-full ${userAvatarColor} flex items-center justify-center text-xs font-bold`}>
                      {username.charAt(0)}
                    </div>
                    <span className="text-xs font-bold truncate max-w-[100px]">{username}</span>
                  </div>
                </div>
              </header>

              {/* Dynamic Scrollable Panel Content */}
              <AnimatePresence mode="wait">
              <motion.div 
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                id="main-content-scroll" 
                className="flex-1 overflow-y-auto px-4 md:px-8 py-6"
              >
                
                {/* 1. Dashboard View */}
                {activeTab === 'home' && (
                  <div id="home-dashboard-pane">
                    {/* Clean Dashboard Hero Banner */}
                    <div className="relative w-full rounded-2xl overflow-hidden mb-12 bg-[#0a0a0a] border border-white/10 shadow-2xl flex flex-col md:flex-row items-center md:justify-between group">
                      {/* Background Glow */}
                      <div className="absolute top-[-50%] left-[-10%] w-[60%] h-[150%] bg-[#1DB954]/20 blur-[120px] pointer-events-none group-hover:bg-[#1DB954]/30 transition-colors duration-1000"></div>
                      
                      {/* Left Content */}
                      <div className="p-8 md:p-10 flex flex-col gap-4 z-10 w-full md:w-3/5">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-full w-fit mb-2">
                          <Sparkles size={14} className="text-[#1DB954]" />
                          <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-300">Welcome back, {username}</span>
                        </div>
                        
                        <h1 className="text-4xl md:text-5xl font-black leading-[1.1] tracking-tight text-white">
                          The Next Era of <br className="hidden md:block"/>
                          <span className="bg-gradient-to-r from-[#1DB954] to-emerald-300 text-transparent bg-clip-text">Sound & Soul</span>
                        </h1>
                        
                        <p className="text-sm text-zinc-400 max-w-md mt-2 leading-relaxed">
                          Discover beautiful soundscapes and curate your world in a high-density, lightning-fast dashboard.
                        </p>
                        
                        <div className="flex flex-wrap items-center gap-3 mt-4">
                          <button className="bg-[#1DB954] text-black px-6 py-3 text-xs font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(29,185,84,0.3)] rounded-full flex items-center gap-2">
                            Start Listening <Play size={14} fill="currentColor" />
                          </button>
                        </div>
                      </div>

                      {/* Right Image/Graphic */}
                      <div className="relative w-full md:w-2/5 h-48 md:h-full min-h-[280px] z-10 hidden sm:block">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent z-10 md:w-1/3"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10 md:hidden"></div>
                        <img 
                          src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=800" 
                          alt="Resonance Waves"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute bottom-6 right-6 z-20 bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-lg flex items-center gap-3 shadow-xl">
                          <div className="w-8 h-8 rounded-full bg-[#1DB954]/20 flex items-center justify-center text-[#1DB954]">
                            <Headphones size={16} />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white">Spatial Audio</div>
                            <div className="text-[9px] font-semibold text-zinc-400 uppercase">3D Dolby Atmos</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Top Favorites Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                      <div 
                        onClick={() => openAlbumPage('Resonance Waves', 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=200')}
                        className="bg-white/5 hover:bg-white/10 transition-colors rounded-md overflow-hidden flex items-center group cursor-pointer border border-white/5"
                      >
                        <div className="w-20 h-20 bg-gradient-to-tr from-green-600 to-green-900 shadow-lg shrink-0" />
                        <span className="px-4 font-bold text-sm truncate">Daily Mix 1</span>
                        <button className="ml-auto mr-4 w-10 h-10 bg-[#1DB954] rounded-full shadow-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play size={16} fill="currentColor" className="text-black ml-0.5" />
                        </button>
                      </div>

                      <div 
                        onClick={() => openAlbumPage('Legendary Sessions', 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=200')}
                        className="bg-white/5 hover:bg-white/10 transition-colors rounded-md overflow-hidden flex items-center group cursor-pointer border border-white/5"
                      >
                        <div className="w-20 h-20 bg-gradient-to-tr from-purple-600 to-pink-900 shadow-lg shrink-0" />
                        <span className="px-4 font-bold text-sm truncate">Discover Weekly</span>
                        <button className="ml-auto mr-4 w-10 h-10 bg-[#1DB954] rounded-full shadow-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play size={16} fill="currentColor" className="text-black ml-0.5" />
                        </button>
                      </div>

                      <div 
                        onClick={() => { setActiveTab('library'); setSelectedPlaylist(null); }}
                        className="bg-white/5 hover:bg-white/10 transition-colors rounded-md overflow-hidden flex items-center group cursor-pointer border border-white/5"
                      >
                        <div className="w-20 h-20 bg-gradient-to-tr from-orange-600 to-red-900 shadow-lg shrink-0" />
                        <span className="px-4 font-bold text-sm truncate">Liked Songs ({likedSongsList.length})</span>
                        <button className="ml-auto mr-4 w-10 h-10 bg-[#1DB954] rounded-full shadow-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play size={16} fill="currentColor" className="text-black ml-0.5" />
                        </button>
                      </div>
                    </div>

                    

                    {/* Catalog Recommendation List */}
                    <div className="mb-8">
                      <h2 className="text-xl font-extrabold mb-4">Recommended For You</h2>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {songs.slice(0, 6).map((song) => (
                          <div 
                            key={song.id}
                            className="bg-[#181818] p-3.5 rounded-lg hover:bg-zinc-800/80 transition-all group relative cursor-pointer"
                          >
                            <div className="aspect-square w-full rounded-md bg-zinc-800 relative mb-3.5 overflow-hidden shadow-md">
                              <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover" />
                              <button 
                                onClick={(e) => { e.stopPropagation(); selectSong(song, songs); }}
                                className="absolute bottom-2 right-2 w-10 h-10 bg-[#1DB954] text-black rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-105 active:scale-95"
                              >
                                <Play size={16} fill="currentColor" className="ml-0.5" />
                              </button>
                            </div>
                            <h4 onClick={() => selectSong(song, songs)} className="font-bold text-xs truncate hover:underline">{song.title}</h4>
                            <p onClick={() => openArtistPage(song.artist)} className="text-[10px] text-zinc-400 mt-1 truncate hover:underline">{song.artist}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Search View with Gemini AI */}
                {activeTab === 'search' && (
                  <div id="search-view-pane">
                    <h2 className="text-2xl font-extrabold mb-6">Explore & Generate</h2>
                    
                    {/* Search Controls Row */}
                    <div className="flex gap-4 mb-8">
                      <div className="flex-1 relative">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                        <input 
                          type="text" 
                          placeholder="What music do you want to hear?"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-[#282828] border border-transparent focus:border-zinc-700 rounded-full py-2.5 pl-11 pr-4 text-xs font-medium text-white placeholder-zinc-500 focus:outline-none"
                        />
                        {searchQuery && (
                          <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white">
                            <X size={14} />
                          </button>
                        )}
                      </div>
                      <button 
                        onClick={triggerVoiceSearch}
                        className={`px-4 bg-[#282828] hover:bg-[#323232] rounded-full flex items-center justify-center text-zinc-400 hover:text-white transition-colors relative cursor-pointer ${voiceSearchActive ? 'text-[#1DB954] bg-emerald-950/20' : ''}`}
                      >
                        <Mic size={18} className={voiceSearchActive ? 'animate-bounce' : ''} />
                      </button>
                    </div>

                    {/* Voice Feedback overlay simulation */}
                    {voiceSearchActive && (
                      <div className="bg-emerald-950/10 border border-[#1DB954]/20 rounded-xl p-4 mb-6 flex items-center gap-3 animate-pulse">
                        <div className="w-2 h-2 rounded-full bg-[#1DB954]" />
                        <span className="text-xs text-[#1DB954] font-semibold" dangerouslySetInnerHTML={{ __html: voiceTranscript }} />
                      </div>
                    )}

                    {/* Gemini AI Prompt Architect Panel */}
                    

                    {/* AI Coach Insights Sidebar snippet */}
                    {aiRecommendNote && (
                      <div className="bg-white/5 border border-white/5 p-4 rounded-xl mb-8 flex gap-3.5 items-start">
                        <Info size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-1">AI Recommendation Insights</p>
                          <p className="text-xs text-zinc-300 leading-relaxed">{aiRecommendNote}</p>
                          {aiSuggestions.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2.5">
                              {aiSuggestions.map((title, i) => (
                                <span 
                                  key={i} 
                                  onClick={() => {
                                    const match = songs.find(s => s.title.toLowerCase() === title.toLowerCase());
                                    if (match) selectSong(match, songs);
                                  }}
                                  className="bg-[#181818] border border-white/5 hover:border-[#1DB954]/40 text-[10px] text-[#1DB954] rounded-full px-2.5 py-1 transition-colors cursor-pointer"
                                >
                                  + Play &quot;{title}&quot;
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Search results catalog */}
                    <div>
                      <h3 className="font-extrabold text-sm mb-4">
                        {searchQuery ? `Search Results for &quot;${searchQuery}&quot;` : 'All Tracks Available'}
                      </h3>
                      
                      <div className="flex flex-col gap-[1px]">
                        {filteredSongs.map((song) => (
                          <div 
                            key={song.id}
                            className="bg-[#181818]/40 hover:bg-white/10 rounded-md px-3 py-2.5 flex items-center justify-between group transition-colors cursor-pointer"
                            onDoubleClick={() => selectSong(song, songs)}
                          >
                            <div className="flex items-center gap-4 min-w-0">
                              <div className="relative w-12 h-12 shrink-0">
                                <img src={song.coverUrl} alt={song.title} className="w-full h-full rounded object-cover shadow-sm group-hover:brightness-50 transition-all" />
                                <button 
                                  onClick={(e) => { e.stopPropagation(); selectSong(song, songs); }}
                                  className="absolute inset-0 hidden group-hover:flex items-center justify-center rounded"
                                >
                                  <Play size={20} fill="currentColor" className="text-white drop-shadow-md" />
                                </button>
                              </div>
                              <div className="min-w-0 flex flex-col justify-center">
                                <h4 onClick={(e) => { e.stopPropagation(); selectSong(song, songs); }} className="text-sm font-bold truncate hover:underline leading-tight text-white mb-1">{song.title}</h4>
                                <p onClick={(e) => { e.stopPropagation(); openArtistPage(song.artist); }} className="text-xs text-zinc-400 hover:text-white truncate hover:underline leading-tight transition-colors">{song.artist}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-4">
                              <span className="text-xs text-zinc-500 hidden sm:block w-24 text-right">{song.genre}</span>
                              <button 
                                onClick={(e) => { e.stopPropagation(); toggleLikeSong(song); }}
                                className={`transition-colors p-1.5 ${song.isLiked ? 'text-[#1DB954]' : 'text-zinc-400 hover:text-white'}`}
                              >
                                <Heart size={16} fill={song.isLiked ? 'currentColor' : 'none'} />
                              </button>
                              <button 
                                onClick={(e) => { e.stopPropagation(); setShowAddSongModal(song.id); }}
                                className="text-zinc-400 hover:text-white p-1.5"
                              >
                                <Plus size={18} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Library View */}
                {activeTab === 'library' && (
                  <div id="library-view-pane">
                    {selectedPlaylist ? (
                      /* Display Selected Playlist */
                      <div>
                        {/* Hero Header */}
                        <div className="flex flex-col md:flex-row gap-6 items-end mb-8 border-b border-white/5 pb-8">
                          <img 
                            src={selectedPlaylist.coverUrl || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=300'} 
                            alt={selectedPlaylist.name} 
                            className="w-48 h-48 rounded shadow-2xl object-cover shrink-0"
                          />
                          <div className="flex-1">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Curated Playlist</span>
                            <h2 className="text-4xl font-black mt-2 mb-3 leading-tight">{selectedPlaylist.name}</h2>
                            <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">{selectedPlaylist.description}</p>
                            <div className="text-[10px] text-zinc-500 mt-4 flex items-center gap-3">
                              <span>Symphony Creator</span>
                              <span>•</span>
                              <span>{selectedPlaylist.songs.length} songs</span>
                              <span>•</span>
                              <span>Created 2026</span>
                            </div>
                          </div>
                        </div>

                        {/* Tracks list table */}
                        <div className="flex flex-col gap-[1px]">
                          {selectedPlaylist.songs.length === 0 ? (
                            <div className="text-center py-12 text-zinc-500 text-[11px] flex flex-col items-center gap-3">
                              <ListMusic size={32} />
                              <p>No tracks added to this playlist yet. Browse Search and add songs.</p>
                            </div>
                          ) : (
                            selectedPlaylist.songs.map((song, idx) => (
                              <div 
                                key={song.id}
                                className="bg-[#181818]/40 hover:bg-zinc-800/60 rounded px-2 py-1.5 flex items-center justify-between group transition-colors"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span className="text-[10px] text-zinc-500 w-5 text-right group-hover:hidden">{idx + 1}</span>
                                  <button 
                                    onClick={() => selectSong(song, selectedPlaylist.songs)}
                                    className="text-[#1DB954] hidden group-hover:block w-5"
                                  >
                                    <Play size={14} fill="currentColor" />
                                  </button>
                                  <img src={song.coverUrl} alt={song.title} className="w-7 h-7 rounded object-cover shrink-0" />
                                  <div className="min-w-0">
                                    <h4 onClick={() => selectSong(song, selectedPlaylist.songs)} className="text-[11px] font-bold truncate cursor-pointer hover:underline leading-tight">{song.title}</h4>
                                    <p onClick={() => openArtistPage(song.artist)} className="text-[10px] text-zinc-400 truncate cursor-pointer hover:underline leading-tight">{song.artist}</p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-3">
                                  <span className="text-[10px] text-zinc-500">{formatTime(song.duration)}</span>
                                  <button 
                                    onClick={async (e) => {
                                      e.stopPropagation();
                                      const filtered = selectedPlaylist.songs.filter(s => s.id !== song.id);
                                      const res = await fetch(`/api/playlists/${selectedPlaylist.id}`, {
                                        method: 'PUT',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ songs: filtered })
                                      });
                                      if (res.ok) {
                                        const updated = await res.json();
                                        setPlaylists(prev => prev.map(p => p.id === selectedPlaylist.id ? updated : p));
                                        setSelectedPlaylist(updated);
                                      }
                                    }}
                                    className="text-zinc-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    ) : (
                      /* Library Main View (Liked tracks) */
                      <div>
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-12 h-12 bg-gradient-to-br from-indigo-700 to-blue-300 rounded-lg flex items-center justify-center text-white">
                            <Heart size={24} fill="currentColor" />
                          </div>
                          <div>
                            <h2 className="text-2xl font-extrabold">Liked Songs</h2>
                            <p className="text-xs text-zinc-400">{likedSongsList.length} Tracks liked across your collections.</p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-[1px]">
                          {likedSongsList.length === 0 ? (
                            <div className="text-center py-16 text-zinc-500 text-[11px] flex flex-col items-center gap-3">
                              <Heart size={36} className="text-zinc-600" />
                              <p>No liked tracks yet. Explore and tap the heart icon to save.</p>
                            </div>
                          ) : (
                            likedSongsList.map((song, idx) => (
                              <div 
                                key={song.id}
                                className="bg-[#181818]/40 hover:bg-zinc-800/60 rounded px-2 py-1.5 flex items-center justify-between group transition-colors"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span className="text-[10px] text-zinc-500 w-5 text-right group-hover:hidden">{idx + 1}</span>
                                  <button 
                                    onClick={() => selectSong(song, likedSongsList)}
                                    className="text-[#1DB954] hidden group-hover:block w-5"
                                  >
                                    <Play size={14} fill="currentColor" />
                                  </button>
                                  <img src={song.coverUrl} alt={song.title} className="w-7 h-7 rounded object-cover shrink-0" />
                                  <div className="min-w-0">
                                    <h4 onClick={() => selectSong(song, likedSongsList)} className="text-[11px] font-bold truncate cursor-pointer hover:underline leading-tight">{song.title}</h4>
                                    <p onClick={() => openArtistPage(song.artist)} className="text-[10px] text-zinc-400 truncate cursor-pointer hover:underline leading-tight">{song.artist}</p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-3">
                                  <span className="text-[10px] text-zinc-500">{formatTime(song.duration)}</span>
                                  <button 
                                    onClick={() => toggleLikeSong(song)}
                                    className="text-[#1DB954]"
                                  >
                                    <Heart size={12} fill="currentColor" />
                                  </button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 4. Artist Page View */}
                {activeTab === 'artist' && selectedArtist && (
                  <div id="artist-view-pane">
                    {/* Hero Banner */}
                    <div 
                      className="h-56 rounded-xl bg-cover bg-center flex flex-col justify-end p-6 relative overflow-hidden mb-8 border border-white/5"
                      style={{ backgroundImage: `linear-gradient(to top, rgba(18,18,18,0.9), rgba(18,18,18,0.1)), url(${selectedArtist.bannerUrl})` }}
                    >
                      <div className="relative z-10">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#1DB954]">Verified Artist</span>
                        <h1 className="text-4xl font-black mt-2 mb-1.5 leading-tight">{selectedArtist.name}</h1>
                        <p className="text-xs text-zinc-300 font-medium">{selectedArtist.monthlyListeners.toLocaleString()} monthly listeners</p>
                      </div>
                    </div>

                    {/* Bio Paragraph */}
                    <div className="bg-[#181818] p-5 rounded-xl mb-8 border border-white/5">
                      <h3 className="font-extrabold text-sm mb-2 text-zinc-300">Biography</h3>
                      <p className="text-xs text-zinc-400 leading-relaxed leading-6">{selectedArtist.bio}</p>
                    </div>

                    {/* Artist Tracks catalog */}
                    <div>
                      <h3 className="font-extrabold text-sm mb-4">Popular Releases</h3>
                      <div className="flex flex-col gap-[1px]">
                        {songs.filter(s => s.artist === selectedArtist.name).map((song, idx) => (
                          <div 
                            key={song.id}
                            className="bg-[#181818]/40 hover:bg-zinc-800/60 rounded px-2 py-1.5 flex items-center justify-between group transition-colors"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-[10px] text-zinc-500 w-4 text-right">{idx + 1}</span>
                              <img src={song.coverUrl} alt={song.title} className="w-7 h-7 rounded object-cover shrink-0" />
                              <div className="min-w-0">
                                <h4 onClick={() => selectSong(song, songs)} className="text-[11px] font-bold truncate cursor-pointer hover:underline leading-tight">{song.title}</h4>
                                <p className="text-[10px] text-zinc-400 truncate leading-tight">{song.album}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] text-zinc-500">{formatTime(song.duration)}</span>
                              <button 
                                onClick={() => selectSong(song, songs)}
                                className="w-6 h-6 bg-[#1DB954] text-black rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow"
                              >
                                <Play size={10} fill="currentColor" className="ml-0.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. Album Page View */}
                {activeTab === 'album' && (
                  <div id="album-view-pane" className="-mt-16"> {/* Negative margin to push gradient up behind the transparent nav */}
                    
                    {/* Massive Header Gradient */}
                    <div className="flex flex-col md:flex-row gap-6 items-end pt-24 pb-6 px-6 md:px-8 bg-gradient-to-b from-[#4A4A4A] to-[#121212]">
                      <img 
                        src={selectedAlbumCover} 
                        alt={selectedAlbumName} 
                        className="w-40 h-40 md:w-60 md:h-60 shadow-[0_4px_60px_rgba(0,0,0,0.5)] object-cover shrink-0"
                      />
                      <div className="flex-1 flex flex-col gap-2">
                        <span className="text-xs font-bold text-white">Album</span>
                        <h1 className="text-4xl md:text-8xl font-black mb-1 leading-tight tracking-tighter clamp-2">{selectedAlbumName}</h1>
                        <div className="text-sm text-white flex items-center gap-1.5 mt-2 font-bold">
                          <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center text-[10px] shrink-0">
                            {selectedAlbumSongs[0]?.artist?.charAt(0) || 'A'}
                          </div>
                          <span className="hover:underline cursor-pointer">{selectedAlbumSongs[0]?.artist || 'Various Artists'}</span>
                          <span className="text-zinc-300 font-normal">• 2026 • {selectedAlbumSongs.length} songs, </span>
                          <span className="text-zinc-400 font-normal">
                            {Math.floor(selectedAlbumSongs.reduce((acc, s) => acc + s.duration, 0) / 60)} min {Math.floor(selectedAlbumSongs.reduce((acc, s) => acc + s.duration, 0) % 60)} sec
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="px-6 md:px-8 py-6 flex items-center gap-8">
                      <button className="w-14 h-14 bg-[#1DB954] text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shrink-0">
                        <Play size={24} fill="currentColor" className="ml-1" />
                      </button>
                      <button className="text-zinc-400 hover:text-white transition-colors">
                        <Heart size={32} />
                      </button>
                      <button className="text-zinc-400 hover:text-white transition-colors tracking-widest font-bold">
                        •••
                      </button>
                    </div>

                    {/* Tracklist Table */}
                    <div className="px-6 md:px-8 pb-12">
                      {/* Table Header */}
                      <div className="grid grid-cols-[16px_1fr_40px] gap-4 px-4 py-2 border-b border-white/10 text-xs text-zinc-400 tracking-wider mb-4">
                        <span className="text-right">#</span>
                        <span>Title</span>
                        <div className="flex justify-end"><Clock size={16} /></div>
                      </div>
                      
                      {/* Table Rows */}
                      <div className="flex flex-col">
                        {selectedAlbumSongs.map((song, idx) => (
                          <div 
                            key={song.id}
                            className="grid grid-cols-[16px_1fr_40px] gap-4 px-4 py-2.5 rounded-md hover:bg-white/10 group cursor-pointer items-center"
                            onDoubleClick={() => selectSong(song, selectedAlbumSongs)}
                          >
                            <div className="relative flex items-center justify-end w-4 h-4 text-right">
                              <span className="text-base text-zinc-400 group-hover:hidden">{idx + 1}</span>
                              <button 
                                onClick={() => selectSong(song, selectedAlbumSongs)}
                                className="hidden group-hover:flex text-white absolute inset-0 items-center justify-end"
                              >
                                <Play size={14} fill="currentColor" />
                              </button>
                            </div>
                            <div className="min-w-0 flex flex-col justify-center">
                              <h4 className="text-base text-white truncate">{song.title}</h4>
                              <span className="text-sm text-zinc-400 group-hover:text-white truncate transition-colors">{song.artist}</span>
                            </div>
                            <div className="text-sm text-zinc-400 flex justify-end">
                              {formatTime(song.duration)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 6. Profile View */}
                {activeTab === 'profile' && (
                  <div id="profile-view-pane">
                    <div className="bg-[#181818] border border-white/5 rounded-xl p-6 mb-8 flex flex-col md:flex-row gap-6 items-center">
                      <div className={`w-24 h-24 rounded-full ${userAvatarColor} flex items-center justify-center text-4xl font-black shrink-0`}>
                        {username.charAt(0)}
                      </div>
                      
                      <div className="flex-1 text-center md:text-left">
                        {isEditingProfile ? (
                          <div className="flex flex-col gap-3">
                            <input 
                              type="text" 
                              value={username} 
                              onChange={(e) => setUsername(e.target.value)}
                              className="bg-[#282828] border border-zinc-700 rounded px-3 py-1 text-sm focus:outline-none"
                            />
                            <textarea 
                              value={userBio} 
                              onChange={(e) => setUserBio(e.target.value)}
                              className="bg-[#282828] border border-zinc-700 rounded px-3 py-1 text-xs focus:outline-none h-16"
                            />
                            <div className="flex gap-2">
                              {['bg-indigo-600', 'bg-emerald-600', 'bg-rose-600', 'bg-amber-600'].map((col) => (
                                <button 
                                  key={col} 
                                  onClick={() => setUserAvatarColor(col)}
                                  className={`w-6 h-6 rounded-full ${col} border-2 ${userAvatarColor === col ? 'border-white' : 'border-transparent'}`}
                                />
                              ))}
                            </div>
                            <button 
                              onClick={() => setIsEditingProfile(false)}
                              className="mt-2 w-max bg-[#1DB954] text-black font-extrabold text-xs px-4 py-1.5 rounded-full"
                            >
                              Save Settings
                            </button>
                          </div>
                        ) : (
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#1DB954]">Symphony Curator</span>
                            <h2 className="text-3xl font-extrabold mt-1 mb-2">{username}</h2>
                            <p className="text-xs text-zinc-400 max-w-xl">{userBio}</p>
                            <button 
                              onClick={() => setIsEditingProfile(true)}
                              className="mt-4 border border-zinc-600 hover:border-white text-zinc-300 text-xs px-4 py-1.5 rounded-full transition-colors"
                            >
                              Edit Profile
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Listening metrics dashboard stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                      <div className="bg-[#181818]/60 border border-white/5 p-4 rounded-xl text-center">
                        <Flame size={20} className="text-[#1DB954] mx-auto mb-2 animate-bounce" />
                        <h4 className="text-xl font-black text-white">12 Days</h4>
                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mt-1">Listening Streak</p>
                      </div>
                      <div className="bg-[#181818]/60 border border-white/5 p-4 rounded-xl text-center">
                        <Clock size={20} className="text-emerald-400 mx-auto mb-2" />
                        <h4 className="text-xl font-black text-white">1,420</h4>
                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mt-1">Minutes Streamed</p>
                      </div>
                      <div className="bg-[#181818]/60 border border-white/5 p-4 rounded-xl text-center">
                        <Trophy size={20} className="text-indigo-400 mx-auto mb-2" />
                        <h4 className="text-xl font-black text-white">Top 3%</h4>
                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mt-1">HOME Fanbase</p>
                      </div>
                      <div className="bg-[#181818]/60 border border-white/5 p-4 rounded-xl text-center">
                        <Globe size={20} className="text-purple-400 mx-auto mb-2" />
                        <h4 className="text-xl font-black text-white">Synthwave</h4>
                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mt-1">Primary Genre</p>
                      </div>
                    </div>

                    {/* Call to Wrapped presentation card */}
                    <div className="bg-gradient-to-tr from-emerald-950/20 to-indigo-950/20 border border-[#1DB954]/20 p-6 rounded-xl text-center">
                      <h3 className="text-xl font-bold mb-2">Relive Your Symphony Wrapped</h3>
                      <p className="text-xs text-zinc-400 mb-6 max-w-md mx-auto">Instruct Gemini to analyze your customized statistical dashboard and compile your listening character archetype.</p>
                      <button 
                        onClick={triggerWrapped}
                        className="bg-[#1DB954] hover:bg-[#1ed760] text-black font-extrabold text-xs px-8 py-3 rounded-full shadow hover:scale-105 active:scale-95 transition-all"
                      >
                        Launch Interactive Slideshow
                      </button>
                    </div>
                  </div>
                )}

              </motion.div>
              </AnimatePresence>
            </main>

            {/* Friend Activity Feed */}
            {showFriendActivity && (
              <aside id="friend-activity-feed" className="w-[280px] bg-[#121212] rounded-lg p-5 flex flex-col gap-4 select-none shrink-0 hidden xl:flex">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-xs font-bold text-zinc-400 tracking-wider uppercase">Friend Activity</h3>
                  <span 
                    onClick={() => setShowFriendActivity(false)}
                    className="text-zinc-500 cursor-pointer hover:text-white transition-colors flex items-center justify-center p-1 hover:bg-white/10 rounded-full"
                  >
                    <X size={16} />
                  </span>
                </div>

                <div className="flex flex-col gap-4">
                  {friends.map((friend) => (
                    <div 
                      key={friend.id} 
                      className="flex gap-3.5 group cursor-pointer"
                      onClick={() => alert(`${friend.user.name}'s profile and listening history will be available in a future update!`)}
                    >
                      <div className="relative shrink-0 transition-transform group-hover:scale-105">
                        <div className={`w-9 h-9 rounded-full ${friend.user.avatarBg} flex items-center justify-center text-xs font-bold`}>
                          {friend.user.name.charAt(0)}
                        </div>
                        <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-black ${friend.user.status === 'online' ? 'bg-[#1DB954]' : 'bg-zinc-500'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold truncate group-hover:underline">{friend.user.name}</div>
                        <div className="text-[10px] text-zinc-400 truncate mt-0.5 group-hover:text-white transition-colors">{friend.songTitle} • {friend.artistName}</div>
                        <div className="text-[9px] text-zinc-500 mt-1 flex items-center gap-1.5">
                          <span>{friend.playlistName}</span>
                          <span>•</span>
                          <span>{friend.timeString}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => alert('Friend search and social features will be available soon!')}
                  className="w-full py-2 mt-auto border border-zinc-700 hover:border-white rounded-full text-[10px] font-bold tracking-widest uppercase text-zinc-300 hover:text-white transition-colors cursor-pointer active:scale-95"
                >
                  Find Friends
                </button>
              </aside>
            )}

          </div>

          {/* Mobile Bottom Nav */}
          <nav className="md:hidden flex items-center justify-around bg-black pt-2 pb-3 border-t border-white/5 shrink-0 z-50">
            <button onClick={() => { setActiveTab('home'); setSelectedPlaylist(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-white' : 'text-zinc-500'}`}>
              <Home size={20} />
              <span className="text-[10px] font-medium">Home</span>
            </button>
            <button onClick={() => { setActiveTab('search'); setSelectedPlaylist(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'search' ? 'text-white' : 'text-zinc-500'}`}>
              <Search size={20} />
              <span className="text-[10px] font-medium">Search</span>
            </button>
            <button onClick={() => { setActiveTab('library'); setSelectedPlaylist(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'library' ? 'text-white' : 'text-zinc-500'}`}>
              <Library size={20} />
              <span className="text-[10px] font-medium">Library</span>
            </button>
          </nav>

          {/* Bottom Music Player Bar Layout */}
          <footer id="playback-bar" className="h-auto md:h-[72px] bg-black flex flex-col md:flex-row items-center justify-between px-3 md:px-4 py-2 md:py-0 z-40 select-none shrink-0 relative gap-2 md:gap-0">
            
            {/* HTML Audio element */}
            {currentSong && (
              <audio 
                id="symphony-audio"
                ref={audioRef}
                src={currentSong.audioUrl}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={handleAudioEnded}
              />
            )}

            {/* Now Playing Column */}
            <div className="w-full md:w-[30%] flex items-center justify-between md:justify-start gap-4 min-w-0">
              <div className="flex items-center gap-3 md:gap-4 min-w-0">
                {currentSong ? (
                  <>
                    <img 
                      src={currentSong.coverUrl} 
                      alt={currentSong.title} 
                      className="w-10 h-10 md:w-14 md:h-14 rounded shadow-lg object-cover cursor-pointer shrink-0"
                      onClick={() => openAlbumPage(currentSong.album, currentSong.coverUrl)}
                    />
                    <div className="min-w-0">
                      <h4 className="text-[11px] md:text-xs font-bold hover:underline cursor-pointer truncate" onClick={() => openAlbumPage(currentSong.album, currentSong.coverUrl)}>{currentSong.title}</h4>
                      <p className="text-[9px] md:text-[10px] text-zinc-400 hover:underline cursor-pointer truncate mt-0.5" onClick={() => openArtistPage(currentSong.artist)}>{currentSong.artist}</p>
                    </div>
                    <button 
                      onClick={() => toggleLikeSong(currentSong)}
                      className={`ml-1 md:ml-2 cursor-pointer transition-colors shrink-0 ${currentSong.isLiked ? 'text-[#1DB954]' : 'text-zinc-400 hover:text-white'}`}
                    >
                      <Heart size={14} fill={currentSong.isLiked ? 'currentColor' : 'none'} className="md:w-4 md:h-4" />
                    </button>
                  </>
                ) : (
                  <div className="text-xs text-zinc-500">No Song Selected</div>
                )}
              </div>
              
              {/* Mobile Play/Pause right side of track info (hidden on desktop) */}
              <div className="flex md:hidden items-center gap-3 text-zinc-400 pr-2">
                 <button onClick={handlePlayPause} className="text-white hover:scale-105 active:scale-95 transition-transform">
                   {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
                 </button>
              </div>
            </div>

            {/* Playback Progress Center Column */}
            <div className="w-full md:w-[40%] flex flex-col items-center gap-1 md:gap-2">
              <div className="hidden md:flex items-center gap-6 text-zinc-400">
                <button 
                  onClick={() => setIsShuffle(!isShuffle)}
                  className={`hover:text-white transition-colors cursor-pointer ${isShuffle ? 'text-[#1DB954]' : ''}`}
                >
                  <Shuffle size={14} />
                </button>
                <button onClick={handlePrev} className="hover:text-white transition-colors cursor-pointer">
                  <SkipBack size={18} fill="currentColor" />
                </button>
                <button 
                  onClick={handlePlayPause}
                  className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-lg"
                >
                  {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
                </button>
                <button onClick={handleNext} className="hover:text-white transition-colors cursor-pointer">
                  <SkipForward size={18} fill="currentColor" />
                </button>
                <button 
                  onClick={() => setIsRepeat(!isRepeat)}
                  className={`hover:text-white transition-colors cursor-pointer ${isRepeat ? 'text-[#1DB954]' : ''}`}
                >
                  <RotateCcw size={14} />
                </button>
              </div>

              {/* Progress Seek Track */}
              <div className="flex items-center gap-2 md:gap-3.5 w-full max-w-[500px]">
                <span className="text-[9px] md:text-[10px] text-zinc-400 w-6 md:w-8 text-right font-medium">{formatTime(currentTime)}</span>
                <div className="relative flex-1 h-4 group flex items-center">
                  {/* Track Background */}
                  <div className="absolute w-full h-1 bg-[#4b5563] rounded-full">
                    {/* Track Fill */}
                    <div 
                      className="h-full bg-white group-hover:bg-[#1DB954] transition-colors rounded-full" 
                      style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                    ></div>
                  </div>
                  {/* Thumb */}
                  <div 
                    className="absolute w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow-md transform -translate-x-1/2 pointer-events-none" 
                    style={{ left: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                  ></div>
                  {/* Invisible Input for Interaction */}
                  <input 
                    type="range" 
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                </div>
                <span className="text-[9px] md:text-[10px] text-zinc-400 w-6 md:w-8 text-left font-medium">{formatTime(duration)}</span>
              </div>
            </div>

            {/* Volume / Visualizer Column */}
            <div className="hidden md:flex w-[30%] items-center justify-end gap-5">
              
              {/* Lyrics Panel trigger & canvas visualizer */}
              {currentSong && (
                <div className="w-24 shrink-0 hidden sm:block">
                  <AudioVisualizer isPlaying={isPlaying} audioRef={audioRef} />
                </div>
              )}

              {/* Volume Slider Controls */}
              <div className="flex items-center gap-2 w-28 group/vol">
                <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                
                <div className="relative flex-1 h-4 group flex items-center">
                  {/* Track Background */}
                  <div className="absolute w-full h-1 bg-[#4b5563] rounded-full">
                    {/* Track Fill */}
                    <div 
                      className="h-full bg-white group-hover:bg-[#1DB954] transition-colors rounded-full" 
                      style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
                    ></div>
                  </div>
                  {/* Thumb */}
                  <div 
                    className="absolute w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow-md transform -translate-x-1/2 pointer-events-none" 
                    style={{ left: `${(isMuted ? 0 : volume) * 100}%` }}
                  ></div>
                  {/* Invisible Input for Interaction */}
                  <input 
                    type="range" 
                    min={0}
                    max={1}
                    step={0.01}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                </div>
              </div>
            </div>

            {/* Floating Lyrics Overlay drawer on the right center above player */}
            {currentSong && isPlaying && (
              <div className="hidden md:flex absolute bottom-[100px] left-6 bg-black/80 backdrop-blur-md border border-white/5 rounded-xl p-4 w-72 h-44 flex-col shadow-2xl z-50">
                <div className="flex justify-between items-center mb-2 border-b border-white/5 pb-1 select-none">
                  <span className="text-[9px] font-bold uppercase text-[#1DB954] tracking-wider flex items-center gap-1">
                    <Music size={10} /> Active Lyrics Sync
                  </span>
                </div>
                <div 
                  ref={lyricContainerRef}
                  className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2 scroll-smooth text-center"
                >
                  {currentSong.lyrics.map((lyric, idx) => {
                    const active = currentTime >= lyric.time && 
                      (!currentSong.lyrics[idx + 1] || currentTime < currentSong.lyrics[idx + 1].time);
                    return (
                      <p 
                        key={idx}
                        className={`text-[11px] font-medium leading-relaxed transition-all-300 ${active ? 'text-[#1DB954] font-extrabold scale-105' : 'text-zinc-400'}`}
                      >
                        {lyric.text}
                      </p>
                    );
                  })}
                </div>
              </div>
            )}
          </footer>

          {/* ADD SONG TO PLAYLIST MODAL DRAWER */}
          {showAddSongModal && (
            <div className="absolute inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
              <div className="bg-[#181818] border border-white/10 rounded-xl max-w-md w-full p-6 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                <button 
                  onClick={() => setShowAddSongModal(null)}
                  className="absolute top-4 right-4 text-zinc-500 hover:text-white"
                >
                  <X size={16} />
                </button>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-zinc-300">Add to Playlist</h3>
                <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                  {playlists.map((playlist) => (
                    <div 
                      key={playlist.id}
                      onClick={() => {
                        const song = songs.find(s => s.id === showAddSongModal);
                        if (song) addSongToPlaylist(playlist.id, song);
                      }}
                      className="bg-zinc-900 hover:bg-zinc-800 p-3 rounded-lg flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <span className="text-xs font-bold">{playlist.name}</span>
                      <span className="text-[10px] text-zinc-500">{playlist.songs.length} songs</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* INTERACTIVE SPOTIFY WRAPPED FULL SCREEN MODAL */}
          {isWrappedActive && wrappedData && (
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a2315] via-[#121212] to-[#120822] z-50 flex items-center justify-center p-6">
              <div className="max-w-xl w-full bg-[#181818] border border-emerald-500/30 rounded-2xl p-8 relative shadow-2xl flex flex-col h-[400px] justify-between relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#1DB954]/10 rounded-full blur-[60px]" />
                
                <button 
                  onClick={() => setIsWrappedActive(false)}
                  className="absolute top-6 right-6 text-zinc-400 hover:text-white cursor-pointer z-20"
                >
                  <X size={20} />
                </button>

                {/* Slides content */}
                {wrappedStep === 1 && (
                  <div className="animate-in slide-in-from-right-4 duration-300 flex-1 flex flex-col justify-center text-center">
                    <Sparkles className="text-[#1DB954] mx-auto mb-4 animate-bounce" size={48} />
                    <h2 className="text-3xl font-black mb-2">Welcome to Wrapped 2026</h2>
                    <p className="text-sm text-zinc-400 max-w-sm mx-auto">We analyzed your full listening logs using Symphony AI curation models.</p>
                  </div>
                )}

                {wrappedStep === 2 && (
                  <div className="animate-in slide-in-from-right-4 duration-300 flex-1 flex flex-col justify-center">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#1DB954] mb-2 text-center">Your Absolute Highlights</span>
                    <h2 className="text-5xl font-black text-center text-white mb-6">1,420 Mins</h2>
                    <div className="grid grid-cols-2 gap-4 text-center text-xs">
                      <div className="bg-zinc-900 p-3 rounded-lg border border-white/5">
                        <p className="text-zinc-500">Top Genre</p>
                        <p className="font-bold mt-1 text-white">Synthwave</p>
                      </div>
                      <div className="bg-zinc-900 p-3 rounded-lg border border-white/5">
                        <p className="text-zinc-500">Listen Counts</p>
                        <p className="font-bold mt-1 text-white">248 Times</p>
                      </div>
                    </div>
                  </div>
                )}

                {wrappedStep === 3 && (
                  <div className="animate-in slide-in-from-right-4 duration-300 flex-1 flex flex-col justify-center text-center">
                    <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2">Your Acoustic Character Persona</span>
                    <h2 className="text-2xl font-black text-[#1DB954] mb-3">{wrappedData.title}</h2>
                    <p className="text-xs text-indigo-200 italic mb-4">&quot;{wrappedData.subline}&quot;</p>
                    <p className="text-xs text-zinc-400 leading-relaxed max-w-md mx-auto">{wrappedData.summary}</p>
                  </div>
                )}

                {/* Navigation indicators */}
                <div className="flex justify-between items-center mt-6">
                  <div className="flex gap-2">
                    {[1, 2, 3].map((step) => (
                      <div 
                        key={step} 
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${wrappedStep === step ? 'bg-[#1DB954]' : 'bg-zinc-700'}`} 
                      />
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {wrappedStep > 1 && (
                      <button 
                        onClick={() => setWrappedStep(wrappedStep - 1)}
                        className="text-xs font-bold text-zinc-400 hover:text-white"
                      >
                        Back
                      </button>
                    )}
                    {wrappedStep < 3 ? (
                      <button 
                        onClick={() => setWrappedStep(wrappedStep + 1)}
                        className="bg-white text-black text-xs font-extrabold px-5 py-2 rounded-full cursor-pointer"
                      >
                        Next
                      </button>
                    ) : (
                      <button 
                        onClick={() => setIsWrappedActive(false)}
                        className="bg-[#1DB954] text-black text-xs font-extrabold px-5 py-2 rounded-full cursor-pointer"
                      >
                        Finish
                      </button>
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}


          {/* Mobile Bottom Navigation */}
          {currentView === 'app' && (
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#181818] border-t border-white/5 flex justify-around items-center p-3 pb-safe z-50">
              <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-white' : 'text-zinc-500'}`}>
                <Home size={20} />
                <span className="text-[10px]">Home</span>
              </button>
              <button onClick={() => setActiveTab('search')} className={`flex flex-col items-center gap-1 ${activeTab === 'search' ? 'text-white' : 'text-zinc-500'}`}>
                <Search size={20} />
                <span className="text-[10px]">Search</span>
              </button>
              <button onClick={() => setActiveTab('library')} className={`flex flex-col items-center gap-1 ${activeTab === 'library' ? 'text-white' : 'text-zinc-500'}`}>
                <Library size={20} />
                <span className="text-[10px]">Library</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>

  );
}
