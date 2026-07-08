/**
 * PlaylistManager manages active playlist state, queue order, shuffle order, and indices.
 */
class PlaylistManager {
  constructor(songsList = []) {
    this.originalQueue = [...songsList];
    this.currentQueue = [...songsList]; // Will hold shuffled or ordered list
    this.currentIndex = 0;
    this.isShuffle = false;
    this.repeatMode = "none"; // 'none' | 'one' | 'all'
    
    // Track shuffle index history so user can navigate backward cleanly in shuffle mode
    this.shuffleHistory = [];
  }

  setQueue(songsList, startWithId = null) {
    this.originalQueue = [...songsList];
    this.currentQueue = [...songsList];
    
    if (this.isShuffle) {
      this.shuffleQueue();
    }
    
    if (startWithId) {
      this.setCurrentIndexById(startWithId);
    } else {
      this.currentIndex = 0;
    }
  }

  getQueue() {
    return this.currentQueue;
  }

  getCurrentSong() {
    if (this.currentQueue.length === 0) return null;
    return this.currentQueue[this.currentIndex];
  }

  setCurrentIndexById(songId) {
    const index = this.currentQueue.findIndex(song => song.id === songId);
    if (index !== -1) {
      this.currentIndex = index;
    }
  }

  toggleShuffle(forceValue = null) {
    this.isShuffle = forceValue !== null ? forceValue : !this.isShuffle;
    
    const currentSong = this.getCurrentSong();
    
    if (this.isShuffle) {
      this.shuffleQueue();
      // Ensure current song is placed at index 0 of currentQueue so playback doesn't jump
      if (currentSong) {
        this.currentQueue = this.currentQueue.filter(song => song.id !== currentSong.id);
        this.currentQueue.unshift(currentSong);
        this.currentIndex = 0;
      }
    } else {
      // Revert to original ordered queue
      this.currentQueue = [...this.originalQueue];
      if (currentSong) {
        this.setCurrentIndexById(currentSong.id);
      }
    }
    
    return this.isShuffle;
  }

  shuffleQueue() {
    // Fisher-Yates shuffle algorithm
    for (let i = this.currentQueue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.currentQueue[i], this.currentQueue[j]] = [this.currentQueue[j], this.currentQueue[i]];
    }
  }

  setRepeatMode(mode) {
    // mode must be 'none', 'one', or 'all'
    if (["none", "one", "all"].includes(mode)) {
      this.repeatMode = mode;
    }
    return this.repeatMode;
  }

  next() {
    if (this.currentQueue.length === 0) return null;

    if (this.repeatMode === "one") {
      // Keep same index
      return this.getCurrentSong();
    }

    if (this.currentIndex >= this.currentQueue.length - 1) {
      if (this.repeatMode === "all") {
        this.currentIndex = 0;
      } else {
        // End of playlist, return null to stop playing or play last
        return null;
      }
    } else {
      this.currentIndex++;
    }

    return this.getCurrentSong();
  }

  previous() {
    if (this.currentQueue.length === 0) return null;

    if (this.repeatMode === "one") {
      return this.getCurrentSong();
    }

    if (this.currentIndex <= 0) {
      if (this.repeatMode === "all") {
        this.currentIndex = this.currentQueue.length - 1;
      } else {
        // Keep current index at 0, or loop
        this.currentIndex = 0;
      }
    } else {
      this.currentIndex--;
    }

    return this.getCurrentSong();
  }
}

// Export PlaylistManager globally
window.PlaylistManager = PlaylistManager;
