/**
 * StorageManager handles persistence using the Browser's LocalStorage API.
 * This is clean, self-contained, and preserves state across reloads.
 */
const StorageManager = {
  KEYS: {
    FAVORITES: "music_player_favorites",
    RECENTLY_PLAYED: "music_player_recently_played",
    VOLUME: "music_player_volume",
    SHUFFLE: "music_player_shuffle",
    REPEAT: "music_player_repeat"
  },

  // --- FAVORITES MANAGEMENT ---
  getFavorites() {
    try {
      const favs = localStorage.getItem(this.KEYS.FAVORITES);
      return favs ? JSON.parse(favs) : [];
    } catch (e) {
      console.error("Error reading favorites from localStorage", e);
      return [];
    }
  },

  toggleFavorite(songId) {
    const favorites = this.getFavorites();
    const index = favorites.indexOf(songId);
    let isFav = false;

    if (index === -1) {
      favorites.push(songId);
      isFav = true;
    } else {
      favorites.splice(index, 1);
    }

    try {
      localStorage.setItem(this.KEYS.FAVORITES, JSON.stringify(favorites));
    } catch (e) {
      console.error("Error saving favorites to localStorage", e);
    }
    return isFav;
  },

  isFavorite(songId) {
    return this.getFavorites().includes(songId);
  },

  // --- RECENTLY PLAYED MANAGEMENT ---
  getRecentlyPlayed() {
    try {
      const recent = localStorage.getItem(this.KEYS.RECENTLY_PLAYED);
      return recent ? JSON.parse(recent) : [];
    } catch (e) {
      console.error("Error reading recently played from localStorage", e);
      return [];
    }
  },

  addRecentlyPlayed(songId) {
    let recent = this.getRecentlyPlayed();
    // Remove if already exists to push to front
    recent = recent.filter(id => id !== songId);
    recent.unshift(songId);

    // Keep only last 10 tracks
    if (recent.length > 10) {
      recent = recent.slice(0, 10);
    }

    try {
      localStorage.setItem(this.KEYS.RECENTLY_PLAYED, JSON.stringify(recent));
    } catch (e) {
      console.error("Error saving recently played to localStorage", e);
    }
    return recent;
  },

  // --- PLAYER SETTINGS ---
  saveVolume(volume) {
    try {
      localStorage.setItem(this.KEYS.VOLUME, volume.toString());
    } catch (e) {
      console.error("Error saving volume", e);
    }
  },

  getVolume() {
    const vol = localStorage.getItem(this.KEYS.VOLUME);
    return vol !== null ? parseFloat(vol) : 0.8; // default to 80%
  },

  saveShuffleState(isShuffle) {
    try {
      localStorage.setItem(this.KEYS.SHUFFLE, isShuffle ? "true" : "false");
    } catch (e) {
      console.error("Error saving shuffle state", e);
    }
  },

  getShuffleState() {
    return localStorage.getItem(this.KEYS.SHUFFLE) === "true";
  },

  saveRepeatState(mode) {
    // Mode can be: 'none', 'one', 'all'
    try {
      localStorage.setItem(this.KEYS.REPEAT, mode);
    } catch (e) {
      console.error("Error saving repeat state", e);
    }
  },

  getRepeatState() {
    const mode = localStorage.getItem(this.KEYS.REPEAT);
    return mode || "none"; // default to none
  }
};

// Export StorageManager globally
window.StorageManager = StorageManager;
