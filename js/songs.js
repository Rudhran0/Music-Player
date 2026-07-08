/**
 * Static database of songs for the Music Player application.
 * All songs use royalty-free instrumental tracks and generated premium cover arts.
 */
const songs = [
  {
    id: "song-1",
    title: "Neon Rain",
    artist: "Cyber Ambient",
    src: "assets/songs/song1.mp3",
    cover: "assets/images/cover1.png",
    category: ["All", "Trending", "Lo-Fi", "Pop"],
    duration: "06:12",
    description: "A futuristic ambient soundscape ideal for neonlit city nights and coding sessions."
  },
  {
    id: "song-2",
    title: "Grid Horizon",
    artist: "Synthwave Sunset",
    src: "assets/songs/song2.mp3",
    cover: "assets/images/cover2.png",
    category: ["All", "Trending", "New Releases", "Rock"],
    duration: "07:05",
    description: "Retro-futuristic beats that carry you along wireframe grids under electronic suns."
  },
  {
    id: "song-3",
    title: "Twilight Lantern",
    artist: "Indie Whisper",
    src: "assets/songs/song3.mp3",
    cover: "assets/images/cover3.png",
    category: ["All", "New Releases", "Tamil", "Lo-Fi"],
    duration: "05:44",
    description: "Cozy indie acoustic tracks providing a peaceful atmosphere and calming microtonals."
  },
  {
    id: "song-4",
    title: "Cosmic Guitarist",
    artist: "Nebula Dreams",
    src: "assets/songs/song4.mp3",
    cover: "assets/images/cover4.png",
    category: ["All", "Trending", "English", "Lo-Fi"],
    duration: "05:02",
    description: "A stellar fusion of acoustic string melodies drifting through astronomical nebulas."
  }
];

// Export songs globally (since we are using Vanilla JS script loads in index.html)
window.SONG_DATABASE = songs;
