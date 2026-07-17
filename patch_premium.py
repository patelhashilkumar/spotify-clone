import os
import re

app_path = r'c:\Users\hashi\Downloads\symphony\src\App.tsx'
with open(app_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add motion import and Mic icon
imports_old = """import { 
  Play, Pause, SkipForward, SkipBack, Shuffle, RotateCcw, 
  Volume2, VolumeX, Heart, Search, Home, Library, Plus, 
  Sparkles, ListMusic, User, ArrowLeft, ArrowRight, Mic, 
  Clock, Share2, Globe, Lock, Trash2, Edit3, Music, X,
  Check, Info, Flame, Trophy, HelpCircle
} from 'lucide-react';
import LandingPage from './components/LandingPage';"""

imports_new = """import { 
  Play, Pause, SkipForward, SkipBack, Shuffle, RotateCcw, 
  Volume2, VolumeX, Heart, Search, Home, Library, Plus, 
  Sparkles, ListMusic, User, ArrowLeft, ArrowRight, Mic, 
  Clock, Share2, Globe, Lock, Trash2, Edit3, Music, X,
  Check, Info, Flame, Trophy, HelpCircle, Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import LandingPage from './components/LandingPage';"""
content = content.replace(imports_old, imports_new)


# 2. Update activeTab type
tab_old = "const [activeTab, setActiveTab] = useState<'home' | 'search' | 'library' | 'artist' | 'album' | 'profile'>('home');"
tab_new = "const [activeTab, setActiveTab] = useState<'home' | 'search' | 'library' | 'artist' | 'album' | 'profile' | 'lyrics'>('home');"
content = content.replace(tab_old, tab_new)


# 3. Add ambient gradient helper and Lyrics sync logic
helper_anchor = "// Filters"
helper_new = """  // Dynamic Ambient Background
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

  // Filters"""
content = content.replace(helper_anchor, helper_new)


# 4. Apply background and Animated Main Content
main_layout_old = """<div id="premium-streaming-dashboard" className="flex flex-col h-screen w-full bg-[#121212] text-white font-sans overflow-hidden">
          
          {/* Main App Container */}
          <div className="flex flex-1 overflow-hidden">"""

main_layout_new = """<div id="premium-streaming-dashboard" className={`flex flex-col h-screen w-full bg-gradient-to-br ${getAmbientGradient(currentSong?.genre)} text-white font-sans overflow-hidden transition-colors duration-1000`}>
          
          {/* Main App Container */}
          <div className="flex flex-1 overflow-hidden">"""
content = content.replace(main_layout_old, main_layout_new)

# 5. Wrap Main View in AnimatePresence and motion.div
content = content.replace("          {/* Main Content Area */}", "          {/* Main Content Area */}")
# We need to find the <main> block and replace its internal rendering
main_anchor = """            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto relative pb-24 md:pb-0" id="main-scroll-area">
              
              {/* Header Overlay */}
              <header className="sticky top-0 z-30 bg-black/60 backdrop-blur-xl border-b border-white/5 p-4 flex items-center justify-between">"""

main_new = """            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto relative pb-24 md:pb-0" id="main-scroll-area">
              
              {/* Header Overlay */}
              <header className="sticky top-0 z-30 bg-black/60 backdrop-blur-xl border-b border-white/5 p-4 flex items-center justify-between">"""
content = content.replace(main_anchor, main_new)

# Find the end of header and start of tab content to inject AnimatePresence
content = content.replace("""              </header>

              {/* Views */}
              <div className="pb-10">""", """              </header>

              {/* Views */}
              <AnimatePresence mode="wait">
              <motion.div 
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="pb-10"
              >""")

# Find the end of the pb-10 div
# Since there are multiple views, let's just close AnimatePresence at the end of <main>
content = content.replace("""              </div>
            </main>""", """              </motion.div>
              </AnimatePresence>
            </main>""")


# 6. Add Lyrics View
lyrics_view = """
                {/* Lyrics View */}
                {activeTab === 'lyrics' && currentSong && (
                  <div className="p-8 max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[70vh]">
                    <img src={currentSong.coverUrl} alt="Cover" className="w-64 h-64 rounded-2xl shadow-2xl shadow-black/50 mb-12 opacity-40 blur-xl absolute -z-10" />
                    <div className="w-full space-y-8" ref={lyricContainerRef}>
                      {currentSong.lyrics && currentSong.lyrics.length > 0 ? (
                        currentSong.lyrics.map((lyric, idx) => {
                          const nextLyricTime = currentSong.lyrics[idx + 1]?.time || Infinity;
                          const isActive = currentTime >= lyric.time && currentTime < nextLyricTime;
                          const isPassed = currentTime >= nextLyricTime;
                          
                          return (
                            <motion.div 
                              key={idx}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ 
                                opacity: isActive ? 1 : (isPassed ? 0.3 : 0.5),
                                scale: isActive ? 1.1 : 1,
                                filter: isActive ? 'blur(0px)' : 'blur(1px)'
                              }}
                              transition={{ duration: 0.5 }}
                              className={`text-center transition-all duration-300 ${isActive ? 'text-4xl md:text-6xl font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]' : 'text-2xl md:text-3xl font-bold text-zinc-500'}`}
                            >
                              {lyric.text}
                            </motion.div>
                          );
                        })
                      ) : (
                        <div className="text-center text-zinc-500 text-2xl font-bold">No lyrics available for this song.</div>
                      )}
                    </div>
                  </div>
                )}
"""

content = content.replace("{/* Profile View */}", lyrics_view + "\n                {/* Profile View */}")


# 7. Add Lyrics Button to Player Bar
player_controls_old = """                  <button className="text-zinc-400 hover:text-white transition-colors"><Mic size={16} /></button>
                  <button className="text-zinc-400 hover:text-white transition-colors"><ListMusic size={16} /></button>"""

player_controls_new = """                  <button 
                    onClick={() => setActiveTab(activeTab === 'lyrics' ? 'home' : 'lyrics')}
                    className={`${activeTab === 'lyrics' ? 'text-[#1DB954]' : 'text-zinc-400'} hover:text-white transition-colors`}
                  >
                    <Mic size={16} />
                  </button>
                  <button className="text-zinc-400 hover:text-white transition-colors"><ListMusic size={16} /></button>"""
content = content.replace(player_controls_old, player_controls_new)

# 8. Micro-interactions: Play/Pause button and Like button
play_btn_old = """                <button onClick={handlePlayPause} className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform">
                  {isPlaying ? <Pause size={16} fill="black" /> : <Play size={16} fill="black" className="ml-0.5" />}
                </button>"""
play_btn_new = """                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePlayPause} 
                  className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                >
                  {isPlaying ? <Pause size={16} fill="black" /> : <Play size={16} fill="black" className="ml-0.5" />}
                </motion.button>"""
content = content.replace(play_btn_old, play_btn_new)

like_btn_old = """                <button onClick={() => toggleLikeSong(currentSong)} className="text-zinc-400 hover:text-white transition-colors">
                  <Heart size={16} className={currentSong.isLiked ? 'fill-[#1DB954] text-[#1DB954]' : ''} />
                </button>"""
like_btn_new = """                <motion.button 
                  whileTap={{ scale: 0.8 }}
                  onClick={() => toggleLikeSong(currentSong)} 
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  <Heart size={16} className={currentSong.isLiked ? 'fill-[#1DB954] text-[#1DB954]' : ''} />
                </motion.button>"""
content = content.replace(like_btn_old, like_btn_new)


with open(app_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("App.tsx enhanced with premium features.")
