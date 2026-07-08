/**
 * AETHER Music Player - Main Orchestrator Application Script
 * Integrates song data, storage management, player core, search filter, and player UI.
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- INITS & INSTANTIATIONS ---
  const songsData = window.SONG_DATABASE || [];
  const storage = window.StorageManager;
  const searchEngine = window.SearchEngine;
  
  const player = new AudioPlayer();
  const playlist = new PlaylistManager(songsData);
  
  // Set initial settings from storage
  const savedVolume = storage.getVolume();
  player.setVolume(savedVolume);
  
  const savedShuffle = storage.getShuffleState();
  playlist.toggleShuffle(savedShuffle);
  
  const savedRepeat = storage.getRepeatState();
  playlist.setRepeatMode(savedRepeat);

  // --- DOM NODES ---
  // Nav Panels & Tabs
  const homeView = document.getElementById("home-view");
  const searchView = document.getElementById("search-view");
  const favoritesView = document.getElementById("favorites-view");
  const navHomeBtn = document.getElementById("nav-home-btn");
  const navSearchBtn = document.getElementById("nav-search-btn");
  const navFavoritesBtn = document.getElementById("nav-favorites-btn");
  const navPlayerBtn = document.getElementById("nav-player-btn");
  const searchToggleBtn = document.getElementById("search-toggle-btn");
  const favoritesToggleBtn = document.getElementById("favorites-toggle-btn");
  
  // Main Lists
  const popularSongsList = document.getElementById("popular-song-list");
  const recentlyPlayedList = document.getElementById("recently-played-list");
  const recentlyEmptyState = document.getElementById("recently-empty-state");
  const favoritesSongsList = document.getElementById("favorites-song-list");
  const favoritesEmptyState = document.getElementById("favorites-empty-state");
  const categoryTabs = document.querySelectorAll(".category-tab");
  const recommendedPlaylistCards = document.querySelectorAll(".playlist-card");

  // Search Controls
  const searchInput = document.getElementById("search-input");
  const searchClearBtn = document.getElementById("search-clear-btn");
  const searchResultsList = document.getElementById("search-results-list");
  const searchEmptyState = document.getElementById("search-empty-state");

  // Featured Banner
  const featuredPlayBtn = document.getElementById("featured-play-btn");

  // Full Screen Now Playing Modal Controls
  const nowPlayingModal = document.getElementById("now-playing-modal");
  const playerCloseBtn = document.getElementById("player-close-btn");
  const playerFavBtn = document.getElementById("player-fav-btn");
  const playerArtwork = document.getElementById("player-artwork");
  const playerTitle = document.getElementById("player-title");
  const playerArtist = document.getElementById("player-artist");
  const playerCurrentTime = document.getElementById("player-current-time");
  const playerProgressBar = document.getElementById("player-progress-bar");
  const playerProgressBarFill = document.querySelector(".progress-bar-fill");
  const playerTotalDuration = document.getElementById("player-total-duration");
  
  const playerShuffleBtn = document.getElementById("player-shuffle-btn");
  const playerPrevBtn = document.getElementById("player-prev-btn");
  const playerPlayBtn = document.getElementById("player-play-btn");
  const playerNextBtn = document.getElementById("player-next-btn");
  const playerRepeatBtn = document.getElementById("player-repeat-btn");
  const repeatBadge = document.getElementById("repeat-badge");
  
  const playerVolumeBtn = document.getElementById("player-volume-btn");
  const playerVolumeBar = document.getElementById("player-volume-bar");
  const playerVolumeBarFill = document.querySelector(".volume-bar-fill");
  const playerQueueBtn = document.getElementById("player-queue-btn");

  // Mini Player Controls
  const miniPlayer = document.getElementById("mini-player");
  const miniArtwork = document.getElementById("mini-artwork");
  const miniTitle = document.getElementById("mini-title");
  const miniArtist = document.getElementById("mini-artist");
  const miniPlayBtn = document.getElementById("mini-play-btn");
  const navPlayerIcon = document.getElementById("nav-player-icon");
  const navPlayerIndicator = document.querySelector(".now-playing-indicator");

  // Current filter category
  let activeCategory = "All";

  // --- RENDER FUNCTIONS ---

  /**
   * Renders a list of songs into a target DOM container.
   */
  function renderSongList(songsToRender, container, listType = "normal") {
    container.innerHTML = "";
    
    if (songsToRender.length === 0) {
      return false;
    }

    songsToRender.forEach((song, idx) => {
      const isCurrent = player.currentSong && player.currentSong.id === song.id;
      const isPlaying = isCurrent && player.isPlaying;
      const isFav = storage.isFavorite(song.id);
      
      const songItem = document.createElement("div");
      songItem.className = `song-item ${isCurrent ? 'active' : ''} ${!player.isPlaying ? 'paused' : ''}`;
      songItem.dataset.id = song.id;

      songItem.innerHTML = `
        <div class="song-index">${String(idx + 1).padStart(2, '0')}</div>
        <div class="equalizer">
          <span class="eq-bar"></span>
          <span class="eq-bar"></span>
          <span class="eq-bar"></span>
        </div>
        <img class="song-item-artwork" src="${song.cover}" alt="${song.title} Cover">
        <div class="song-item-info">
          <span class="song-title">${song.title}</span>
          <span class="song-artist">${song.artist}</span>
        </div>
        <div class="song-item-actions">
          <span class="song-duration">${song.duration}</span>
          <button class="song-item-fav-btn icon-btn-small ${isFav ? 'active' : ''}" aria-label="Favorite">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
      `;

      // Event listener: click song item to play
      songItem.addEventListener("click", (e) => {
        // Exclude clicks on favorite button
        if (e.target.closest(".song-item-fav-btn")) {
          return;
        }
        playTrack(song.id, songsToRender);
      });

      // Event listener: toggle favorite
      const favBtn = songItem.querySelector(".song-item-fav-btn");
      favBtn.addEventListener("click", () => {
        const added = storage.toggleFavorite(song.id);
        favBtn.classList.toggle("active", added);
        if (added) {
          favBtn.querySelector("svg").setAttribute("fill", "currentColor");
        } else {
          favBtn.querySelector("svg").setAttribute("fill", "none");
        }
        updateFavoritesView();
        updateNowPlayingUI();
      });

      container.appendChild(songItem);
    });

    return true;
  }

  /**
   * Refreshes Homepage Music Lists based on active filter.
   */
  function updateHomeLists() {
    const filteredSongs = searchEngine.filterByCategory(activeCategory, songsData);
    renderSongList(filteredSongs, popularSongsList);
    
    // Update recently played
    updateRecentlyPlayedView();
  }

  /**
   * Refreshes Recently Played List.
   */
  function updateRecentlyPlayedView() {
    const recentIds = storage.getRecentlyPlayed();
    const recentSongs = recentIds
      .map(id => songsData.find(s => s.id === id))
      .filter(Boolean); // Filter out any undefineds if database changed
    
    const hasSongs = renderSongList(recentSongs, recentlyPlayedList);
    recentlyPlayedList.classList.toggle("hidden", !hasSongs);
    recentlyEmptyState.classList.toggle("hidden", hasSongs);
  }

  /**
   * Refreshes Favorites panel list.
   */
  function updateFavoritesView() {
    const favIds = storage.getFavorites();
    const favSongs = favIds
      .map(id => songsData.find(s => s.id === id))
      .filter(Boolean);

    const hasSongs = renderSongList(favSongs, favoritesSongsList);
    favoritesSongsList.classList.toggle("hidden", !hasSongs);
    favoritesEmptyState.classList.toggle("hidden", hasSongs);
  }

  // --- AUDIO LOGIC ---

  /**
   * Load and play a specific track.
   */
  function playTrack(songId, currentContextQueue = null) {
    const song = songsData.find(s => s.id === songId);
    if (!song) return;

    // Determine the queue context
    if (currentContextQueue && currentContextQueue.length > 0) {
      playlist.setQueue(currentContextQueue, songId);
    } else {
      playlist.setQueue(songsData, songId);
    }

    // Load and Play in engine
    player.load(song);
    player.play();

    // Store in Recently Played
    storage.addRecentlyPlayed(songId);
    
    // Refresh UIs
    updateRecentlyPlayedView();
    updatePlayingStateClasses();
    updateNowPlayingUI();
    showMiniPlayer(true);
  }

  /**
   * Updates UI components to match active play state classes.
   */
  function updatePlayingStateClasses() {
    const isPlaying = player.isPlaying;
    const currentSong = player.currentSong;

    // Update list items play/paused indicators
    document.querySelectorAll(".song-item").forEach(item => {
      const isCurrent = currentSong && item.dataset.id === currentSong.id;
      item.classList.toggle("active", isCurrent);
      item.classList.toggle("paused", !isPlaying);
    });

    // Update Play Buttons SVGs
    const playSvg = `
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <polygon points="5 3 19 12 5 21 5 3"></polygon>
      </svg>
    `;
    const pauseSvg = `
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <rect x="6" y="4" width="4" height="16"></rect>
        <rect x="14" y="4" width="4" height="16"></rect>
      </svg>
    `;

    // Central full player button
    playerPlayBtn.innerHTML = isPlaying ? pauseSvg : playSvg;
    
    // Mini player button
    const miniPlaySvg = `
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <polygon points="5 3 19 12 5 21 5 3"></polygon>
      </svg>
    `;
    const miniPauseSvg = `
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <rect x="6" y="4" width="4" height="16"></rect>
        <rect x="14" y="4" width="4" height="16"></rect>
      </svg>
    `;
    miniPlayBtn.innerHTML = isPlaying ? miniPauseSvg : miniPlaySvg;

    // Album Artwork Disk spin toggles
    if (isPlaying) {
      playerArtwork.classList.add("playing");
    } else {
      playerArtwork.classList.remove("playing");
    }

    // Bottom navbar indicator bars
    if (isPlaying && currentSong) {
      navPlayerIcon.classList.add("hidden");
      navPlayerIndicator.classList.remove("hidden");
    } else {
      navPlayerIcon.classList.remove("hidden");
      navPlayerIndicator.classList.add("hidden");
    }
  }

  /**
   * Refreshes the details inside the full player screen.
   */
  function updateNowPlayingUI() {
    const song = player.currentSong;
    if (!song) return;

    playerArtwork.src = song.cover;
    playerTitle.textContent = song.title;
    playerArtist.textContent = song.artist;
    
    // Check favorite status
    const isFav = storage.isFavorite(song.id);
    playerFavBtn.classList.toggle("active", isFav);
    playerFavBtn.querySelector("svg").setAttribute("fill", isFav ? "currentColor" : "none");

    // Mini Player
    miniArtwork.src = song.cover;
    miniTitle.textContent = song.title;
    miniArtist.textContent = song.artist;

    // Update timelines duration fallback
    playerTotalDuration.textContent = song.duration;
  }

  /**
   * Formats duration seconds into readable 0:00 output.
   */
  function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  /**
   * Control visibility of the Mini Player widget inside bottom navbar.
   */
  function showMiniPlayer(show) {
    if (show && player.currentSong) {
      // Don't show mini player on desktop screen, CSS will handle responsive hiding but let's toggles classes safely
      miniPlayer.classList.remove("hidden");
      navHomeBtn.classList.add("hidden");
      navSearchBtn.classList.add("hidden");
    } else {
      miniPlayer.classList.add("hidden");
      navHomeBtn.classList.remove("hidden");
      navSearchBtn.classList.remove("hidden");
    }
  }

  // --- ENGINE EVENT CALLBACK HOOKS ---
  
  player.onPlayStateChange = (isPlaying) => {
    updatePlayingStateClasses();
  };

  player.onTimeUpdate = (currentTime, duration) => {
    // Format elapsed timestamps
    playerCurrentTime.textContent = formatTime(currentTime);
    if (duration) {
      playerTotalDuration.textContent = formatTime(duration);
      // Update slider fill width
      const pct = (currentTime / duration) * 100;
      playerProgressBar.value = pct;
      playerProgressBarFill.style.width = `${pct}%`;
    }
  };

  player.onDurationChange = (duration) => {
    playerTotalDuration.textContent = formatTime(duration);
  };

  player.onTrackEnded = () => {
    // Auto play next track
    const nextSong = playlist.next();
    if (nextSong) {
      player.load(nextSong);
      player.play();
      storage.addRecentlyPlayed(nextSong.id);
      updateRecentlyPlayedView();
      updatePlayingStateClasses();
      updateNowPlayingUI();
    } else {
      updatePlayingStateClasses();
    }
  };

  player.onTrackError = () => {
    alert("Audio source file could not be loaded. Please ensure the MP3 tracks are downloaded correctly.");
  };

  // --- BUTTON EVENT LISTENERS ---

  // Central controls
  playerPlayBtn.addEventListener("click", () => {
    // If no song loaded, load first song from current database category
    if (!player.currentSong) {
      const list = searchEngine.filterByCategory(activeCategory, songsData);
      if (list.length > 0) playTrack(list[0].id, list);
    } else {
      player.togglePlay();
    }
  });

  miniPlayBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Avoid opening player modal from background click
    player.togglePlay();
  });

  playerNextBtn.addEventListener("click", () => {
    const nextSong = playlist.next();
    if (nextSong) {
      player.load(nextSong);
      player.play();
      storage.addRecentlyPlayed(nextSong.id);
      updateRecentlyPlayedView();
      updatePlayingStateClasses();
      updateNowPlayingUI();
    }
  });

  playerPrevBtn.addEventListener("click", () => {
    const prevSong = playlist.previous();
    if (prevSong) {
      player.load(prevSong);
      player.play();
      storage.addRecentlyPlayed(prevSong.id);
      updateRecentlyPlayedView();
      updatePlayingStateClasses();
      updateNowPlayingUI();
    }
  });

  // Shuffle toggle
  playerShuffleBtn.addEventListener("click", () => {
    const isShuffle = playlist.toggleShuffle();
    storage.saveShuffleState(isShuffle);
    playerShuffleBtn.classList.toggle("active", isShuffle);
    
    // Optional micro visual toast or ripple could go here
  });
  // Load initial shuffle UI state
  playerShuffleBtn.classList.toggle("active", savedShuffle);

  // Repeat toggle
  playerRepeatBtn.addEventListener("click", () => {
    const modes = ["none", "all", "one"];
    let curIdx = modes.indexOf(playlist.repeatMode);
    let nextIdx = (curIdx + 1) % modes.length;
    const nextMode = modes[nextIdx];
    
    playlist.setRepeatMode(nextMode);
    storage.saveRepeatState(nextMode);
    
    // Toggle active classes
    playerRepeatBtn.classList.toggle("active", nextMode !== "none");
    repeatBadge.classList.toggle("hidden", nextMode !== "one");
  });
  // Load initial repeat UI state
  playerRepeatBtn.classList.toggle("active", savedRepeat !== "none");
  repeatBadge.classList.toggle("hidden", savedRepeat !== "one");

  // Favorites trigger inside player
  playerFavBtn.addEventListener("click", () => {
    const currentSong = player.currentSong;
    if (!currentSong) return;
    
    const added = storage.toggleFavorite(currentSong.id);
    playerFavBtn.classList.toggle("active", added);
    playerFavBtn.querySelector("svg").setAttribute("fill", added ? "currentColor" : "none");
    
    updateFavoritesView();
    updateHomeLists();
  });

  // Timeline seeking scrubber
  playerProgressBar.addEventListener("input", (e) => {
    const pct = parseFloat(e.target.value);
    playerProgressBarFill.style.width = `${pct}%`;
  });

  playerProgressBar.addEventListener("change", (e) => {
    const pct = parseFloat(e.target.value);
    player.seekPercent(pct);
  });

  // Volume Bar controls
  playerVolumeBar.addEventListener("input", (e) => {
    const vol = parseFloat(e.target.value) / 100;
    player.setVolume(vol);
    playerVolumeBarFill.style.width = `${e.target.value}%`;
    storage.saveVolume(vol);
    
    // Toggle volume icon based on level
    updateVolumeIcon(vol);
  });

  playerVolumeBtn.addEventListener("click", () => {
    const isMuted = player.toggleMute();
    if (isMuted) {
      playerVolumeBarFill.style.width = `0%`;
      playerVolumeBar.value = 0;
      updateVolumeIcon(0);
    } else {
      const vol = player.getVolume();
      playerVolumeBarFill.style.width = `${vol * 100}%`;
      playerVolumeBar.value = vol * 100;
      updateVolumeIcon(vol);
    }
  });

  function updateVolumeIcon(vol) {
    const lowSvg = `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      </svg>
    `;
    const midSvg = `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      </svg>
    `;
    const highSvg = `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      </svg>
    `;

    if (vol === 0) {
      playerVolumeBtn.innerHTML = lowSvg; // Render basic outline as muted
      playerVolumeBtn.style.opacity = 0.5;
    } else if (vol < 0.5) {
      playerVolumeBtn.innerHTML = midSvg;
      playerVolumeBtn.style.opacity = 1;
    } else {
      playerVolumeBtn.innerHTML = highSvg;
      playerVolumeBtn.style.opacity = 1;
    }
  }
  // Initialize Volume Bar position
  playerVolumeBar.value = savedVolume * 100;
  playerVolumeBarFill.style.width = `${savedVolume * 100}%`;
  updateVolumeIcon(savedVolume);

  // Queue button alert (fallback list viewing)
  playerQueueBtn.addEventListener("click", () => {
    const queue = playlist.getQueue();
    const queueTitles = queue.map((song, i) => `${i+1}. ${song.title} - ${song.artist}`).join("\n");
    alert(`Active Queue:\n\n${queueTitles}`);
  });

  // --- NAVIGATION PAGE TRANSITIONS ---

  function switchView(target) {
    // Target can be: 'home', 'search', 'favorites'
    homeView.classList.add("hidden");
    searchView.classList.add("hidden");
    favoritesView.classList.add("hidden");

    navHomeBtn.classList.remove("active");
    navSearchBtn.classList.remove("active");
    navFavoritesBtn.classList.remove("active");
    
    // Header action buttons sync
    searchToggleBtn.classList.remove("active");
    favoritesToggleBtn.classList.remove("active");

    if (target === "home") {
      homeView.classList.remove("hidden");
      navHomeBtn.classList.add("active");
    } else if (target === "search") {
      searchView.classList.remove("hidden");
      navSearchBtn.classList.add("active");
      searchToggleBtn.classList.add("active");
      searchInput.focus();
    } else if (target === "favorites") {
      favoritesView.classList.remove("hidden");
      navFavoritesBtn.classList.add("active");
      favoritesToggleBtn.classList.add("active");
      updateFavoritesView();
    }
  }

  navHomeBtn.addEventListener("click", () => switchView("home"));
  navSearchBtn.addEventListener("click", () => switchView("search"));
  navFavoritesBtn.addEventListener("click", () => switchView("favorites"));
  
  // Header button navigation links
  searchToggleBtn.addEventListener("click", () => {
    const isCurrentlySearch = !searchView.classList.contains("hidden");
    switchView(isCurrentlySearch ? "home" : "search");
  });

  favoritesToggleBtn.addEventListener("click", () => {
    const isCurrentlyFavorites = !favoritesView.classList.contains("hidden");
    switchView(isCurrentlyFavorites ? "home" : "favorites");
  });

  // Mini Player panel trigger: click to expand Now Playing Overlay
  miniPlayer.addEventListener("click", () => {
    nowPlayingModal.classList.add("active");
  });

  navPlayerBtn.addEventListener("click", () => {
    if (player.currentSong) {
      nowPlayingModal.classList.add("active");
    } else {
      alert("No song is currently selected. Click a song on the home feed to play.");
    }
  });

  playerCloseBtn.addEventListener("click", () => {
    nowPlayingModal.classList.remove("active");
  });

  // --- INTERACTIVITY HOOKS ---

  // Category Tabs Filter Handler
  categoryTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      categoryTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      activeCategory = tab.dataset.category;
      updateHomeLists();
    });
  });

  // Featured Banner Play Button Event
  featuredPlayBtn.addEventListener("click", () => {
    // Play the first song of the list
    if (songsData.length > 0) {
      playTrack(songsData[0].id, songsData);
      nowPlayingModal.classList.add("active");
    }
  });

  // Recommended Playlist cards (Click to filter or play category tracks)
  recommendedPlaylistCards.forEach(card => {
    card.addEventListener("click", () => {
      const category = card.dataset.playlistCategory;
      const matchingSongs = searchEngine.filterByCategory(category, songsData);
      
      if (matchingSongs.length > 0) {
        // Play the first matching track of this playlist
        playTrack(matchingSongs[0].id, matchingSongs);
        nowPlayingModal.classList.add("active");
      }
    });
  });

  // Search input typing handler
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value;
    searchClearBtn.classList.toggle("hidden", query.length === 0);

    const matches = searchEngine.search(query, songsData);
    const hasResults = renderSongList(matches, searchResultsList, "search");
    
    searchResultsList.classList.toggle("hidden", !hasResults);
    searchEmptyState.classList.toggle("hidden", hasResults || query.length === 0);
  });

  searchClearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchClearBtn.classList.add("hidden");
    renderSongList(songsData, searchResultsList, "search");
    searchEmptyState.classList.add("hidden");
    searchInput.focus();
  });

  // Initialize Homepage Displays
  updateHomeLists();
  
  // Render default search view contents (all songs)
  renderSongList(songsData, searchResultsList, "search");

  // --- RIPPLE BUTTON CLICK EFFECT ---
  function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];

    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  }

  // Bind ripple to interactive buttons
  const rippleButtons = document.querySelectorAll(".btn, .category-tab, .playlist-card");
  rippleButtons.forEach(btn => {
    btn.addEventListener("click", createRipple);
  });

  // Inject Ripple CSS rule dynamically to avoid file dependencies
  const style = document.createElement("style");
  style.innerHTML = `
    .btn, .category-tab, .playlist-card {
      position: relative;
      overflow: hidden;
    }
    span.ripple {
      position: absolute;
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s linear;
      background-color: rgba(255, 255, 255, 0.2);
      pointer-events: none;
    }
    @keyframes ripple {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

});
