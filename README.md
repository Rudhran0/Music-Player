# AETHER - Premium Music Player Web Application

Aether is a complete, modern, premium-quality Music Player web application built from the ground up using **pure HTML, CSS, and Vanilla JavaScript (ES6+)**. Designed with a stunning futuristic glassmorphism theme, soft neon glow effects, and responsive transitions, it is a production-ready showcase piece for a professional portfolio.

![Aether Showcase Banner](screenshots/showcase.png)

## Features

- **Premium Responsive UI/UX**: An original interface inspired by modern streaming applications like Spotify and Apple Music. Built with HSL color pallets, glassmorphism, responsive multi-column layouts (converting from mobile stacks to sidebar navigation panels on desktops), and soft glowing neon borders.
- **Audio Core Functionality**:
  - Play, pause, skip, seek, progress bars, and volume sliders.
  - Interactive scrubbing/seeking along the timeline.
  - Interactive volume control with quick mute/unmute toggles.
- **Queue and Loop Settings**:
  - **Auto play next song**: Seamless transition from track to track.
  - **Shuffle Mode**: Randomized Fisher-Yates queue shuffling.
  - **Repeat Modes**: Repeat One (loops current track) and Repeat All (loops current category/queue).
- **Interactive Categories**: Filters songs dynamically via category pills (All, Trending, New Releases, Lo-Fi, English, Tamil, Pop, Rock).
- **Instant Search**: Full client-side matching search engine that filters matching song titles, artists, descriptions, and tags.
- **State Persistence (LocalStorage)**:
  - **Favorites Playlist**: Save/remove favorites with instant updates and local persistence.
  - **Recently Played**: Queue tracks played by the user, remembering history.
  - **Audio Settings**: Remembers volume levels, shuffle, and repeat modes between page reloads.
- **Micro-interactions & Animations**:
  - CSS keyframe-animated neon background blobs.
  - Smooth card lift hover transitions.
  - Active audio equalizer animations on tracks.
  - Spinning Vinyl disc artwork when music is playing (pauses on pause).
  - Dynamic button click ripple animations.

## Technologies Used

- **Markup**: Semantic HTML5 (structure & SVG icons)
- **Styling**: Vanilla CSS3 (Custom properties, CSS grid/flex, backdrop-filter glassmorphism, HSL neon-glow color-mixes, media query responsiveness)
- **Logic**: Modular Vanilla JavaScript (ES6+, Class wrappers, local storage API, HTML5 Audio API)

## Folder Structure

```
AETHER/
│
├── index.html          # Application entry point
├── README.md           # Documentation
├── LICENSE            # MIT License
├── .gitignore         # Version control ignore rules
│
├── css/
│   ├── style.css       # Core layout, grids, cards, colors
│   ├── player.css      # Now playing modal, vinyls, audio sliders
│   └── responsive.css  # Tablet and desktop media query optimizations
│
├── js/
│   ├── app.js          # App orchestrator & event bindings
│   ├── player.js       # Audio playback controller wrapper
│   ├── playlist.js     # Playing queue state, shuffle, repeat controls
│   ├── search.js       # Search filtering logic
│   ├── storage.js      # LocalStorage operations manager
│   └── songs.js        # Song database and metadata
│
└── assets/
    ├── songs/          # Downloaded local MP3 tracks
    └── images/         # Generated neon album cover arts
```

## Installation Guide

Aether is a static web application and requires no build steps, bundlers, or servers.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/Music-Player.git
   cd Music-Player
   ```
2. **Open the project**:
   - Double-click the `index.html` file to open it in your browser.
   - Alternatively, serve it locally using a simple development server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (npx)
     npx serve .
     ```

## Usage Instructions

- **Select Categories**: Click any horizontal category tab on the home screen to filter the list of songs instantly.
- **Play a Track**: Click on any track card in "Popular Songs", "Recently Played", or Search results to open the fullscreen "Now Playing" drawer.
- **Seek Timeline**: Drag the progress bar slider inside the player screen to seek to a specific position in the song.
- **Timeline Volume**: Drag the volume bar or click the speaker icon to mute/unmute audio.
- **Favorite a Song**: Click the heart outline on a track row or inside the player screen. The song is added to "Your Favorites", which can be accessed from the bottom navigation bar.
- **Search**: Click the magnifying glass in the header or navbar, type a search phrase, and watch results filter instantly.

## Screenshots Section

*Coming soon - screenshots are updated during deployment.*

## Future Improvements

- Add a dynamic audio visualizer using the HTML5 Web Audio API.
- Support user-defined playlists creation beyond standard favorites.
- Add song lyrics sync with timed subtitle highlights.
- Integrate with public Music APIs (like Musixmatch or Spotify web API) for expanded catalogs.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

Created as a portfolio design showcase. Project by **Aether Developers**.
