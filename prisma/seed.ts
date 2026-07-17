import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const DEFAULT_SONGS = [
  {
    id: 'song-1',
    title: 'Neon Nights',
    artistName: 'HOME',
    albumTitle: 'Resonance Waves',
    duration: 232,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300',
    genre: 'Synthwave',
    lyrics: "[]"
  },
  {
    id: 'song-2',
    title: 'Kind of Blue',
    artistName: 'Miles Modern Quartet',
    albumTitle: 'Legendary Sessions',
    duration: 304,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=300',
    genre: 'Jazz',
    lyrics: "[]"
  },
  {
    id: 'song-3',
    title: 'Techno Bunker Pulse',
    artistName: 'Tanya Ross',
    albumTitle: 'Subterranean Anthems',
    duration: 218,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=300',
    genre: 'Techno',
    lyrics: "[]"
  },
  {
    id: 'song-4',
    title: 'Morning Latte',
    artistName: 'Sarah Jenkins',
    albumTitle: 'Acoustic Coziness',
    duration: 256,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=300',
    genre: 'Indie Folk',
    lyrics: "[]"
  },
  {
    id: 'song-5',
    title: 'Urban Flow',
    artistName: 'D-Block Elite',
    albumTitle: 'Concrete Jungle Chronicles',
    duration: 182,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=300',
    genre: 'Hip Hop',
    lyrics: "[]"
  },
  {
    id: 'song-6',
    title: 'Lost in Lofi',
    artistName: 'Study Companion',
    albumTitle: 'Chill Beats Vol. 4',
    duration: 195,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=300',
    genre: 'Lofi',
    lyrics: "[]"
  }
];

async function main() {
  console.log('Seeding database...');
  
  // 1. Create Default User
  const user = await prisma.user.upsert({
    where: { email: 'user@symphony.app' },
    update: {},
    create: {
      id: 'default-user',
      email: 'user@symphony.app',
      name: 'Symphony Curator'
    }
  });

  // 2. Create Artists, Albums, and Songs
  for (const songData of DEFAULT_SONGS) {
    const artist = await prisma.artist.upsert({
      where: { name: songData.artistName },
      update: {},
      create: {
        id: `artist-${songData.artistName.replace(/\s+/g, '-').toLowerCase()}`,
        name: songData.artistName
      }
    });

    const album = await prisma.album.create({
      data: {
        title: songData.albumTitle,
        coverUrl: songData.coverUrl,
        releaseDate: new Date(),
        genre: songData.genre,
        artistId: artist.id
      }
    });

    await prisma.song.upsert({
      where: { id: songData.id },
      update: {},
      create: {
        id: songData.id,
        title: songData.title,
        audioUrl: songData.audioUrl,
        coverUrl: songData.coverUrl,
        duration: songData.duration,
        lyrics: songData.lyrics,
        artistId: artist.id,
        albumId: album.id
      }
    });
  }

  // 3. Create Default Playlists
  const pl1 = await prisma.playlist.create({
    data: {
      name: 'Chill Lofi Study Beats',
      description: 'Perfect background lofi beats for focused coding and late night studying.',
      coverUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=300',
      userId: user.id,
      songs: {
        create: [
          { songId: 'song-6', position: 0 },
          { songId: 'song-4', position: 1 },
          { songId: 'song-1', position: 2 }
        ]
      }
    }
  });

  const pl2 = await prisma.playlist.create({
    data: {
      name: 'Modern Jazz Collective',
      description: 'Smooth and complex jazz improvisations to ease your evening.',
      coverUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=300',
      userId: user.id,
      songs: {
        create: [
          { songId: 'song-2', position: 0 },
          { songId: 'song-4', position: 1 }
        ]
      }
    }
  });

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
