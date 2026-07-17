import React from 'react';
import { Play, Disc, Sparkles, Sliders, Laptop, Volume2, Headphones, Star, ArrowRight, Music, Users, ShieldCheck, Heart, Shuffle, SkipBack, SkipForward, RotateCcw } from 'lucide-react';

interface LandingPageProps {
  onLaunchPlayer: () => void;
}

export default function LandingPage({ onLaunchPlayer }: LandingPageProps) {
  return (
    <div id="landing-page-root" className="min-h-screen bg-[#0e0e0e] text-white overflow-x-hidden font-sans relative">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Sticky Top Navbar */}
      <nav id="landing-navbar" className="sticky top-0 z-50 bg-black/70 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center transition-all-300">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-[#1DB954] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(29,185,84,0.3)]">
            <div className="w-4 h-4 bg-black rounded-full" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">Symphony</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
          <a href="#features" className="hover:text-[#1DB954] transition-colors">Features</a>
          <a href="#trending" className="hover:text-[#1DB954] transition-colors">Trending</a>
          <a href="#testimonials" className="hover:text-[#1DB954] transition-colors">Community</a>
          <span className="text-zinc-600">|</span>
          <button onClick={onLaunchPlayer} className="hover:text-white transition-colors cursor-pointer">Login</button>
        </div>

        <button 
          id="btn-nav-launch"
          onClick={onLaunchPlayer} 
          className="bg-white text-black font-extrabold rounded-full px-6 py-2.5 text-xs tracking-wider uppercase hover:scale-105 active:scale-95 transition-all shadow-[0_4px_20px_rgba(255,255,255,0.15)] flex items-center gap-2"
        >
          Open App <ArrowRight size={14} />
        </button>
      </nav>

      {/* Hero Section */}
      <header className="relative max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-24 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 border-l-2 border-zinc-400 pl-4">Premium Audio Excellence</span>
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
                The Next Era of Sound & Soul
              </h1>
              <p className="text-lg text-zinc-400 max-w-xl">
                A premium full-stack music streaming platform. Discover beautiful soundscapes, synchronize lyrics, and curate your world in a high-density, lightning-fast dashboard.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={onLaunchPlayer}
                className="bg-[#1DB954] hover:bg-[#1ed760] text-black px-10 py-4 font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(29,185,84,0.4)] transition-all flex items-center gap-3 rounded-none"
              >
                Get Started Free
                <ArrowRight size={18} />
              </button>
              <button 
                onClick={onLaunchPlayer}
                className="bg-transparent border border-white/20 text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-white/5 hover:border-white/40 transition-all flex items-center gap-3 rounded-none"
              >
                Live Demo
                <Play size={18} fill="currentColor" />
              </button>
            </div>
            
            {/* Floating Badges in Context */}
            <div className="flex flex-wrap gap-4 pt-8">
              <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-2 flex items-center gap-3 rounded-md">
                <Disc size={16} className="text-zinc-400" />
                <span className="font-mono text-[10px] uppercase text-zinc-400 tracking-widest">120K Tracks - High-Fidelity MQA</span>
              </div>
              <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-2 flex items-center gap-3 rounded-md">
                <Headphones size={16} className="text-zinc-400" />
                <span className="font-mono text-[10px] uppercase text-zinc-400 tracking-widest">Spatial Audio - 3D Dolby Atmos</span>
              </div>
            </div>
          </div>
          
          {/* Right Column: Hero Asset */}
          <div className="lg:col-span-5 relative group mt-8 lg:mt-0">
            {/* Background Glow */}
            <div className="absolute -inset-4 bg-[#1DB954]/20 blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"></div>
            
            {/* Obsidian Glass Card */}
            <div className="bg-black/60 backdrop-blur-2xl border border-white/10 p-6 md:p-8 relative z-10 rounded-xl shadow-2xl">
              <div className="relative mb-6 aspect-square overflow-hidden shadow-2xl rounded-lg">
                <img 
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" 
                  src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=600"
                  alt="Resonance Waves"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="font-mono text-[10px] uppercase text-white tracking-widest font-bold">Live: Resonance Waves</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-bold text-white">Resonance Waves</h3>
                    <p className="text-sm text-zinc-400 mt-1">Synthesized Architecture • 2024</p>
                  </div>
                  <Heart size={28} className="text-zinc-400 hover:text-white cursor-pointer transition-colors" />
                </div>
                
                {/* Precision Slider (Audio Control) */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between font-mono text-[10px] text-zinc-500 uppercase font-bold">
                    <span>01:42</span>
                    <span>03:55</span>
                  </div>
                  <div className="relative h-[4px] bg-white/10 w-full rounded-full cursor-pointer group/slider">
                    <div className="absolute h-full bg-[#1DB954] rounded-full" style={{ width: '42%' }}></div>
                    <div className="absolute top-1/2 -translate-y-1/2 left-[42%] w-3 h-3 bg-white rounded-full opacity-0 group-hover/slider:opacity-100 shadow-lg transition-opacity"></div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-4 text-zinc-400">
                  <div className="flex gap-4 sm:gap-6 items-center">
                    <Shuffle size={18} className="hover:text-white cursor-pointer" />
                    <SkipBack size={20} className="hover:text-white cursor-pointer" fill="currentColor" />
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all text-black shadow-lg shrink-0">
                      <Play size={20} fill="currentColor" className="ml-1" />
                    </div>
                    <SkipForward size={20} className="hover:text-white cursor-pointer" fill="currentColor" />
                    <RotateCcw size={18} className="hover:text-white cursor-pointer" />
                  </div>
                  <div className="flex items-center gap-2 bg-black/40 border border-white/5 rounded-full px-3 py-1.5 hidden sm:flex w-24">
                    <Volume2 size={14} className="shrink-0" />
                    <div className="w-full h-1 bg-white/20 rounded-full flex-1">
                      <div className="h-full bg-white rounded-full w-[70%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metric Bar */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12">
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-black text-white">96kHz</p>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">Sample Rate</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-black text-white">24-Bit</p>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">Depth Precision</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-black text-white">&lt; 0.5ms</p>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">Engine Latency</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-black text-white">10M+</p>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">Elite Listeners</p>
          </div>
        </div>
      </header>

      {/* Interactive Feature Grid Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 md:px-12 py-24 border-t border-white/5 relative">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Unrivaled Audiophile Features</h2>
          <p className="text-sm text-zinc-400">We engineered a high-performance audio client focused on fluid aesthetics and pure sonic bliss.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#181818]/60 border border-white/5 p-6 rounded-2xl hover:border-[#1DB954]/30 transition-all-300 group cursor-pointer hover:-translate-y-1">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-[#1DB954] mb-6 group-hover:bg-[#1DB954]/10 transition-colors">
              <Sparkles size={24} />
            </div>
            <h3 className="text-lg font-bold mb-2">Gemini AI Architect</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">Provide prompts like &quot;late night coding vibe&quot; to compile customized dynamic playlists generated by Gemini-3.5-flash.</p>
          </div>

          <div className="bg-[#181818]/60 border border-white/5 p-6 rounded-2xl hover:border-emerald-500/30 transition-all-300 group cursor-pointer hover:-translate-y-1">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-emerald-400 mb-6 group-hover:bg-emerald-500/10 transition-colors">
              <Music size={24} />
            </div>
            <h3 className="text-lg font-bold mb-2">Synchronized Lyrics</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">Watch as high-density lyric matrices slide and highlight in real-time response to acoustic triggers.</p>
          </div>

          <div className="bg-[#181818]/60 border border-white/5 p-6 rounded-2xl hover:border-indigo-500/30 transition-all-300 group cursor-pointer hover:-translate-y-1">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-500/10 transition-colors">
              <Sliders size={24} />
            </div>
            <h3 className="text-lg font-bold mb-2">Visualizer Engine</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">Mesmerizing, high-density audio waves rendered dynamically on double-buffered HTML5 canvases.</p>
          </div>

          <div className="bg-[#181818]/60 border border-white/5 p-6 rounded-2xl hover:border-purple-500/30 transition-all-300 group cursor-pointer hover:-translate-y-1">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-purple-400 mb-6 group-hover:bg-purple-500/10 transition-colors">
              <Laptop size={24} />
            </div>
            <h3 className="text-lg font-bold mb-2">Wrapped Stats</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">Analyze your personal acoustic personality and compile interactive Year-End stats on-demand.</p>
          </div>
        </div>
      </section>

      {/* Trending Tracks Section */}
      <section id="trending" className="bg-black/40 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-extrabold">Trending Symphony Tracks</h2>
              <p className="text-xs text-zinc-400 mt-2">Listen to what other curators and audiophiles are playing tonight.</p>
            </div>
            <button onClick={onLaunchPlayer} className="text-xs font-bold text-[#1DB954] hover:underline flex items-center gap-1">
              Explore Catalog <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Neon Nights', artist: 'HOME', genre: 'Synthwave', image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=200' },
              { title: 'Kind of Blue', artist: 'Miles Modern Quartet', genre: 'Jazz', image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=200' },
              { title: 'Techno Bunker Pulse', artist: 'Tanya Ross', genre: 'Techno', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=200' },
              { title: 'Morning Latte', artist: 'Sarah Jenkins', genre: 'Indie Folk', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=200' }
            ].map((track, i) => (
              <div key={i} className="bg-[#181818] p-4 rounded-xl group relative cursor-pointer hover:bg-zinc-800/80 transition-all" onClick={onLaunchPlayer}>
                <div className="aspect-square w-full rounded-lg bg-zinc-800 mb-4 overflow-hidden relative shadow-lg">
                  <img src={track.image} alt={track.title} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 bg-[#1DB954] rounded-full flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-transform">
                      <Play size={18} fill="currentColor" className="text-black ml-1" />
                    </div>
                  </div>
                </div>
                <h4 className="font-bold text-sm truncate">{track.title}</h4>
                <p className="text-xs text-zinc-400 mt-1">{track.artist}</p>
                <span className="inline-block bg-white/5 border border-white/5 text-[10px] text-zinc-300 rounded px-2 py-0.5 mt-3">{track.genre}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community / Testimonials */}
      <section id="testimonials" className="max-w-7xl mx-auto px-6 md:px-12 py-24 border-t border-white/5">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold">Approved by Sonic Creators</h2>
          <p className="text-xs text-zinc-400 mt-2">Read what curators, designers, and programmers around the globe think about Symphony.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#181818]/40 border border-white/5 p-8 rounded-2xl">
            <div className="flex gap-1 mb-4 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed mb-6 italic">
              &quot;The audio visualizer is absolutely hypnotic. I open Symphony in the morning, feed in a mood, and let the AI compile lofi tracks while I write code. It&apos;s clean, fast, and gorgeous.&quot;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500" />
              <div>
                <h5 className="text-xs font-bold">Liam Cross</h5>
                <p className="text-[10px] text-zinc-500">Principal Engineer, Linear</p>
              </div>
            </div>
          </div>

          <div className="bg-[#181818]/40 border border-white/5 p-8 rounded-2xl">
            <div className="flex gap-1 mb-4 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed mb-6 italic">
              &quot;Symphony handles layout with unmatched density. Having immediate access to AI-playlist curation, lyric synchronization, and my local library on a single grid feels like magic.&quot;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-rose-500" />
              <div>
                <h5 className="text-xs font-bold">Maya Lin</h5>
                <p className="text-[10px] text-zinc-500">Design Lead, Stripe</p>
              </div>
            </div>
          </div>

          <div className="bg-[#181818]/40 border border-white/5 p-8 rounded-2xl">
            <div className="flex gap-1 mb-4 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed mb-6 italic">
              &quot;A masterpiece full-stack demonstration. Using Gemini to analyze my recent listening history and draft custom Spotify-Wrapped personas on the fly is extremely clever engineering.&quot;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500" />
              <div>
                <h5 className="text-xs font-bold">Arthur Vance</h5>
                <p className="text-[10px] text-zinc-500">Audiophile & Blogger</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-t from-emerald-950/20 to-transparent py-24 border-t border-white/5 text-center px-6 relative z-10">
        <h2 className="text-4xl md:text-5xl font-black mb-6">Experience the Pure Resonance</h2>
        <p className="text-sm text-zinc-400 max-w-md mx-auto mb-8">Join the community of developers and creators carving their sonic paths with Symphony.</p>
        <button 
          id="btn-cta-launch"
          onClick={onLaunchPlayer}
          className="bg-[#1DB954] hover:bg-[#1ed760] text-black font-extrabold rounded-full px-10 py-4 text-sm tracking-wider uppercase transition-all shadow-[0_10px_30px_rgba(29,185,84,0.3)] hover:scale-105"
        >
          Launch Web App Now
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black py-12 px-6 text-zinc-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#1DB954] rounded-full flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-black rounded-full" />
            </div>
            <span className="font-extrabold text-sm tracking-tight text-white">Symphony</span>
          </div>
          <p>© 2026 Symphony Premium Systems. Created for Google AI Studio Build. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Security</span>
            <span className="hover:text-white cursor-pointer">Privacy Terms</span>
            <span className="hover:text-white cursor-pointer">Credits</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
