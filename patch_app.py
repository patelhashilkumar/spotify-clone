import os
import re

app_path = r'c:\Users\hashi\Downloads\symphony\src\App.tsx'
with open(app_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update toggleLikeSong to hit the API
toggle_like_old = """  const toggleLikeSong = (song: Song) => {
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
  };"""

toggle_like_new = """  const toggleLikeSong = async (song: Song) => {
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
  };"""
content = content.replace(toggle_like_old, toggle_like_new)

# 2. Add Upload Logic and UI in Library
upload_logic = """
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
"""
content = content.replace("// Gemini AI Playlist Builder", upload_logic + "\n  // Gemini AI Playlist Builder")

library_ui_old = """                      <p className="text-zinc-400 text-sm mb-6">Create your first playlist and start building your collection.</p>
                      <button 
                        onClick={createNewPlaylist}
                        className="bg-white text-black font-bold py-3 px-8 rounded-full text-sm hover:scale-105 transition-transform"
                      >
                        Create Playlist
                      </button>"""

library_ui_new = """                      <p className="text-zinc-400 text-sm mb-6">Create your first playlist or upload your own downloaded music.</p>
                      <div className="flex flex-col sm:flex-row gap-4 items-center">
                        <button 
                          onClick={createNewPlaylist}
                          className="bg-white text-black font-bold py-3 px-8 rounded-full text-sm hover:scale-105 transition-transform"
                        >
                          Create Playlist
                        </button>
                        <label className="bg-[#1DB954] text-black font-bold py-3 px-8 rounded-full text-sm hover:scale-105 transition-transform cursor-pointer">
                          Upload Local MP3
                          <input type="file" accept=".mp3,.wav" className="hidden" onChange={handleFileUpload} />
                        </label>
                      </div>"""
content = content.replace(library_ui_old, library_ui_new)

# 3. Add Mobile Bottom Navigation Bar
bottom_nav = """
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
"""
content = content.replace("        </div>\n      )}\n    </div>", bottom_nav)

# 4. Mobile responsiveness for the player bar
player_old = """{/* Playing Bar (Spotify style) */}
          <div className="h-[90px] bg-[#181818] border-t border-[#282828] flex items-center justify-between px-4 z-40 relative">"""
player_new = """{/* Playing Bar (Spotify style) */}
          <div className="h-[90px] md:h-[90px] h-auto min-h-[70px] bg-[#181818] border-t border-[#282828] flex items-center justify-between px-2 md:px-4 z-40 relative mb-16 md:mb-0">"""
content = content.replace(player_old, player_new)

with open(app_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("App.tsx modified successfully.")
