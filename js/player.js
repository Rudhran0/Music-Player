/**
 * AudioPlayer wraps the native HTML5 Audio API, offering a clean, event-driven interface.
 */
class AudioPlayer {
  constructor() {
    this.audio = new Audio();
    this.isPlaying = false;
    this.currentSong = null;
    
    // Callbacks to notify UI changes
    this.onPlayStateChange = null;
    this.onTimeUpdate = null;
    this.onDurationChange = null;
    this.onTrackEnded = null;
    this.onTrackError = null;

    this.initListeners();
  }

  initListeners() {
    this.audio.addEventListener("play", () => {
      this.isPlaying = true;
      if (this.onPlayStateChange) this.onPlayStateChange(true);
    });

    this.audio.addEventListener("pause", () => {
      this.isPlaying = false;
      if (this.onPlayStateChange) this.onPlayStateChange(false);
    });

    this.audio.addEventListener("timeupdate", () => {
      if (this.onTimeUpdate) {
        this.onTimeUpdate(this.audio.currentTime, this.audio.duration || 0);
      }
    });

    this.audio.addEventListener("durationchange", () => {
      if (this.onDurationChange) {
        this.onDurationChange(this.audio.duration || 0);
      }
    });

    this.audio.addEventListener("ended", () => {
      this.isPlaying = false;
      if (this.onTrackEnded) this.onTrackEnded();
    });

    this.audio.addEventListener("error", (e) => {
      console.error("Audio playback error:", e);
      this.isPlaying = false;
      if (this.onPlayStateChange) this.onPlayStateChange(false);
      if (this.onTrackError) this.onTrackError(e);
    });
  }

  load(song) {
    if (!song) return;
    const isSameSong = this.currentSong && this.currentSong.id === song.id;
    this.currentSong = song;

    if (!isSameSong) {
      this.audio.src = song.src;
      this.audio.load();
    }
  }

  play() {
    if (!this.audio.src) return;
    
    // HTML5 play() returns a promise. We should handle browser autoplay blocks gracefully.
    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.warn("Playback blocked by browser policy. Interaction required.", error);
        this.isPlaying = false;
        if (this.onPlayStateChange) this.onPlayStateChange(false);
      });
    }
  }

  pause() {
    this.audio.pause();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  seek(seconds) {
    if (!this.audio.src) return;
    this.audio.currentTime = seconds;
  }

  seekPercent(percent) {
    if (!this.audio.src || !this.audio.duration) return;
    const time = (percent / 100) * this.audio.duration;
    this.seek(time);
  }

  setVolume(volumeValue) {
    // volumeValue must be between 0.0 and 1.0
    const val = Math.max(0, Math.min(1, volumeValue));
    this.audio.volume = val;
    this.audio.muted = (val === 0);
  }

  getVolume() {
    return this.audio.muted ? 0 : this.audio.volume;
  }

  toggleMute() {
    this.audio.muted = !this.audio.muted;
    return this.audio.muted;
  }

  isMuted() {
    return this.audio.muted;
  }
}

// Export AudioPlayer globally
window.AudioPlayer = AudioPlayer;
