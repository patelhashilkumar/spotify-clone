import re

file_path = r'c:\Users\hashi\Downloads\symphony\server.ts'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Add PrismaClient import
content = content.replace("import dotenv from 'dotenv';", "import dotenv from 'dotenv';\nimport { PrismaClient } from '@prisma/client';\nconst prisma = new PrismaClient();")

# We want to replace the DB Setup section completely
db_setup_pattern = r'// DB Setup.*?function saveDb\(\) \{.*?\}'
content = re.sub(db_setup_pattern, '', content, flags=re.DOTALL)

# In `getAllSongs`, it reads `db.likedSongs`. We need to change `getAllSongs` to be async, but let's just make the endpoints async and fetch likes.
# Actually, `getAllSongs` is used to serve `/api/songs`. We can change `/api/songs` to an async route that reads from Prisma!
songs_endpoint_pattern = r'app\.get\(\'\/api\/songs\', \(req: Request, res: Response\) => \{.*?\}\);'
new_songs_endpoint = """app.get('/api/songs', async (req: Request, res: Response) => {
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
      genre: s.genres?.[0]?.name || 'Unknown',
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
            title: f.replace(/\\.[^/.]+$/, '').replace(/_/g, ' '),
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
});"""
content = re.sub(songs_endpoint_pattern, new_songs_endpoint, content, flags=re.DOTALL)


# Update playlists endpoint GET
playlists_get_pattern = r'app\.get\(\'\/api\/playlists\', \(req: Request, res: Response\) => \{.*?\}\);'
new_playlists_get = """app.get('/api/playlists', async (req: Request, res: Response) => {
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
});"""
content = re.sub(playlists_get_pattern, new_playlists_get, content, flags=re.DOTALL)


# Update playlists endpoint POST
playlists_post_pattern = r'app\.post\(\'\/api\/playlists\', \(req: Request, res: Response\) => \{.*?\}\);'
new_playlists_post = """app.post('/api/playlists', async (req: Request, res: Response) => {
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
});"""
content = re.sub(playlists_post_pattern, new_playlists_post, content, flags=re.DOTALL)


# Update like toggle
like_pattern = r'app\.post\(\'\/api\/songs\/:id\/like\', \(req: Request, res: Response\) => \{.*?\}\);'
new_like = """app.post('/api/songs/:id/like', async (req: Request, res: Response) => {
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
});"""
content = re.sub(like_pattern, new_like, content, flags=re.DOTALL)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("server.ts patched successfully for Prisma.")
