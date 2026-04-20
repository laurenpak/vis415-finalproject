// ── PLAYLIST DATA ──────────────────────────────────────────
// Song fields: { name, time, artist, album, photos: ["path/to/img.jpg", ...] }
// Add your image file paths to each song's photos array.
const playlists = {
  "And in this moment, I swear, we are infinite": [
    {
      name: "Purple Rain",
      time: "8:42",
      artist: "Prince",
      album: "Purple Rain",
      year: "",
      location: "",
      date: "",
      lyrics: "",
      audio: "songs/junior-fall/09 Purple Rain.m4a",
      artwork: "artwork/junior-fall/purple-rain.webp",
      photos: [
        "photos/junior-fall/purplerain-1.jpg",
        "photos/junior-fall/purplerain-2.jpg",
        "photos/junior-fall/purplerain-3.jpg",
        "photos/junior-fall/purplerain-4.jpg",
      ],
    },
    {
      name: "Somebody Else",
      time: "5:47",
      artist: "The 1975",
      album:
        "I like it when you sleep, for you are so beautiful yet so unaware of it",
      year: "",
      location: "",
      date: "",
      lyrics: "",
      audio: "songs/junior-fall/Somebody Else.mp3",
      artwork: "artwork/junior-fall/somebody-else.jpg",
      photos: [
        "photos/junior-fall/somebodyelse-1.jpg",
        "photos/junior-fall/somebodyelse-2.jpg",
        "photos/junior-fall/somebodyelse-3.jpg",
        "photos/junior-fall/somebodyelse-4.jpg",
        "photos/junior-fall/somebodyelse-5.jpg",
        "photos/junior-fall/somebodyelse-6.jpg",
        "photos/junior-fall/somebodyelse-7.jpg",
      ],
    },
    {
      name: "Moon (Feat. Bon Iver)",
      time: "5:17",
      artist: "Daniel Caesar, Bon Iver",
      album: "Son Of Spergy",
      year: "",
      location: "",
      date: "",
      lyrics: "blah blah",
      audio: "songs/junior-fall/Moon - daniel caesar.mp3",
      artwork: "artwork/junior-fall/son-of-spergy.png",
      photos: [
        "photos/junior-fall/moon-1.jpg",
        "photos/junior-fall/moon-2.jpg",
        "photos/junior-fall/moon-3.jpg",
        "photos/junior-fall/moon-4.jpg",
      ],
    },
  ],
  "Junior Fall": [
    {
      name: "Purple Rain",
      time: "8:42",
      artist: "Prince",
      album: "Purple Rain",
      year: "",
      location: "",
      date: "",
      lyrics: "",
      audio: "songs/junior-fall/09 Purple Rain.m4a",
      artwork: "artwork/junior-fall/purple-rain.webp",
      photos: [
        "photos/junior-fall/purplerain-1.jpg",
        "photos/junior-fall/purplerain-2.jpg",
        "photos/junior-fall/purplerain-3.jpg",
        "photos/junior-fall/purplerain-4.jpg",
      ],
    },
    {
      name: "Somebody Else",
      time: "5:47",
      artist: "The 1975",
      album:
        "I like it when you sleep, for you are so beautiful yet so unaware of it",
      year: "",
      location: "",
      date: "",
      lyrics: "",
      audio: "songs/junior-fall/Somebody Else.mp3",
      artwork: "artwork/junior-fall/somebody-else.jpg",
      photos: [
        "photos/junior-fall/somebodyelse-1.jpg",
        "photos/junior-fall/somebodyelse-2.jpg",
        "photos/junior-fall/somebodyelse-3.jpg",
        "photos/junior-fall/somebodyelse-4.jpg",
        "photos/junior-fall/somebodyelse-5.jpg",
        "photos/junior-fall/somebodyelse-6.jpg",
        "photos/junior-fall/somebodyelse-7.jpg",
      ],
    },
    {
      name: "Moon (Feat. Bon Iver)",
      time: "5:17",
      artist: "Daniel Caesar, Bon Iver",
      album: "Son Of Spergy",
      year: "",
      location: "",
      date: "",
      lyrics: "",
      audio: "songs/junior-fall/Moon - daniel caesar.mp3",
      artwork: "artwork/junior-fall/son-of-spergy.png",
      photos: [
        "photos/junior-fall/moon-1.jpg",
        "photos/junior-fall/moon-2.jpg",
        "photos/junior-fall/moon-3.jpg",
        "photos/junior-fall/moon-4.jpg",
      ],
    },
  ],
  "home for break": [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
  "art sessions": [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
  언니: [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
  "Junior Spring": [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
  "Junior Buzz": [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
  "san francisco": [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
  "new york city": [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
  "walks to class": [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
  Summer: [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
  "sophomore spring": [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
  Katey: [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
  "snow!": [
    {
      name: "Song Title",
      time: "3:30",
      artist: "Artist",
      album: "Album",
      photos: [],
    },
  ],
};

// ── DOM REFS ────────────────────────────────────────────────
const items = document.querySelectorAll(".playlist-item");
const emptyState = document.getElementById("empty-state");
const playlistView = document.getElementById("playlist-view");
const playlistName = document.getElementById("playlist-name");
const songList = document.getElementById("song-list");
const statusBar = document.getElementById("status-bar");

let currentSongs = [];
let activeMenu = null;
let currentPlaylistKey = null;
let currentSongIndex = null;
let isPlaying = false;
let currentSong = null;
let slideshowPhotos = [];
let slideshowIdx = 0;

// ── RENDER ──────────────────────────────────────────────────
function renderSongs(key) {
  const songs = playlists[key] || [];
  currentSongs = songs;
  songList.innerHTML = songs
    .map(
      (s, i) => `
      <div class="song-row">
        <span class="cell num">${i + 1}</span>
        <span class="cell check">&#10003;</span>
        <span class="cell name"><span class="song-name-text">${s.name}</span><button class="dots-btn" data-index="${i}">•••</button></span>
        <span class="cell time">${s.time}</span>
        <span class="cell">${s.artist}</span>
        <span class="cell">${s.album}</span>
        <span class="cell cloud"></span>
      </div>`,
    )
    .join("");
  statusBar.textContent = `${songs.length} song${songs.length !== 1 ? "s" : ""}`;

  // Dynamic playlist meta
  const totalSecs = songs.reduce((sum, s) => {
    const parts = s.time.split(":").map(Number);
    return (
      sum +
      (parts.length === 3
        ? parts[0] * 3600 + parts[1] * 60 + parts[2]
        : parts[0] * 60 + parts[1])
    );
  }, 0);
  const count = songs.length;
  let duration;
  if (totalSecs < 3600) {
    duration = `${Math.round(totalSecs / 60)} minute${Math.round(totalSecs / 60) !== 1 ? "s" : ""}`;
  } else if (totalSecs < 86400) {
    duration = `${(totalSecs / 3600).toFixed(1)} hours`;
  } else {
    duration = `${(totalSecs / 86400).toFixed(1)} days`;
  }
  document.getElementById("playlist-meta").textContent =
    `${count} song${count !== 1 ? "s" : ""}, ${duration}`;
}

// ── SONG SELECTION + THREE-DOT MENU ────────────────────────
songList.addEventListener("click", (e) => {
  const btn = e.target.closest(".dots-btn");
  if (btn) {
    e.stopPropagation();
    const idx = parseInt(btn.dataset.index);
    showDotsMenu(e, currentSongs[idx]);
    return;
  }

  const row = e.target.closest(".song-row");
  if (row) {
    const rows = [...songList.querySelectorAll(".song-row")];
    const idx = rows.indexOf(row);
    playSong(currentPlaylistKey, idx);
  }
});

function showDotsMenu(e, songData) {
  closeDotsMenu();
  const menu = document.createElement("div");
  menu.className = "dots-menu";
  menu.style.left = e.clientX + "px";
  menu.style.top = e.clientY + "px";

  const item = document.createElement("div");
  item.className = "dots-menu-item";
  item.textContent = "Get Info";
  item.addEventListener("click", () => {
    closeDotsMenu();
    showGetInfo(songData);
  });

  menu.appendChild(item);
  document.body.appendChild(menu);
  activeMenu = menu;

  const rect = menu.getBoundingClientRect();
  if (rect.right > window.innerWidth)
    menu.style.left = e.clientX - rect.width + "px";
  if (rect.bottom > window.innerHeight)
    menu.style.top = e.clientY - rect.height + "px";
}

function closeDotsMenu() {
  if (activeMenu) {
    activeMenu.remove();
    activeMenu = null;
  }
}

// ── SLIDESHOW ────────────────────────────────────────────────
function renderSlide() {
  const container = document.getElementById("slideshow-container");
  const ssPrev = document.getElementById("ss-prev");
  const ssNext = document.getElementById("ss-next");
  const ssCounter = document.getElementById("ss-counter");
  if (slideshowPhotos.length === 0) {
    container.innerHTML = `<span class="photo-empty">no photos yet</span>`;
    ssCounter.textContent = "";
    ssPrev.disabled = true;
    ssNext.disabled = true;
    return;
  }
  container.innerHTML = `
    <div class="slideshow-img-wrap">
      <img src="${slideshowPhotos[slideshowIdx]}" alt="" />
      <button class="ss-fs-btn" id="ss-fullscreen" title="Fullscreen">&#x26F6;</button>
    </div>`;
  ssCounter.textContent = `${slideshowIdx + 1} / ${slideshowPhotos.length}`;
  ssPrev.disabled = slideshowPhotos.length <= 1;
  ssNext.disabled = slideshowPhotos.length <= 1;
  ssPrev.onclick = () => {
    slideshowIdx =
      (slideshowIdx - 1 + slideshowPhotos.length) % slideshowPhotos.length;
    renderSlide();
  };
  ssNext.onclick = () => {
    slideshowIdx = (slideshowIdx + 1) % slideshowPhotos.length;
    renderSlide();
  };
  document.getElementById("ss-fullscreen").onclick = () => openFullscreen();
}

function openFullscreen() {
  const overlay = document.getElementById("fullscreen-overlay");
  let fsIdx = slideshowIdx;
  function updateFS() {
    document.getElementById("fs-img").src = slideshowPhotos[fsIdx];
    document.getElementById("fs-counter").textContent =
      `${fsIdx + 1} / ${slideshowPhotos.length}`;
  }
  document.getElementById("fs-prev").onclick = () => {
    fsIdx = (fsIdx - 1 + slideshowPhotos.length) % slideshowPhotos.length;
    updateFS();
  };
  document.getElementById("fs-next").onclick = () => {
    fsIdx = (fsIdx + 1) % slideshowPhotos.length;
    updateFS();
  };
  document.getElementById("fs-exit").onclick = () => {
    slideshowIdx = fsIdx;
    renderSlide();
    overlay.style.display = "none";
  };
  overlay.style.display = "flex";
  updateFS();
}

// ── INFO POPUP ──────────────────────────────────────────────
function showGetInfo(s) {
  document.getElementById("info-song-title").textContent = s.name;
  document.getElementById("info-song-sub1").textContent = s.artist;
  document.getElementById("info-song-sub2").textContent = s.album;
  document.getElementById("info-field-name").value = s.name;
  document.getElementById("info-field-artist").value = s.artist;
  document.getElementById("info-field-album").value = s.album;
  document.getElementById("info-field-albumartist").value = s.albumartist || "";
  document.getElementById("info-field-composer").value = s.composer || "";
  document.getElementById("info-field-location").value = s.location || "";
  document.getElementById("info-field-date").value = s.date || "";
  document.getElementById("info-field-year").value = s.year || "";
  document.getElementById("info-field-track").value = s.track || "";
  document.getElementById("info-field-genre").value = s.genre || "";
  document.getElementById("info-field-comments").value = s.comments || "";

  const lyricsPanel = document.getElementById("lyrics-panel");
  const lyricsText = s.lyrics || "";
  lyricsPanel.innerHTML = lyricsText
    ? lyricsText
        .split("\n\n")
        .map((p) => `<p class="lyrics-text">${p.replace(/\n/g, "<br>")}</p>`)
        .join("")
    : `<p class="lyrics-text" style="color:#aaa;font-style:italic;">no lyrics yet</p>`;

  const container = document.getElementById("slideshow-container");
  const photos = s.photos || [];
  slideshowPhotos = photos;
  slideshowIdx = 0;
  renderSlide();

  document
    .querySelectorAll(".info-tab")
    .forEach((t) => t.classList.remove("active"));
  document
    .querySelectorAll(".info-panel")
    .forEach((p) => p.classList.remove("active"));
  document.querySelector(".info-tab").classList.add("active");
  document
    .querySelector(".info-panel[data-panel='Photos']")
    .classList.add("active");

  // Header art
  const infoArtImg = document.getElementById("info-art-img");
  const infoArtPlaceholder = document.getElementById("info-art-placeholder");
  if (s.artwork) {
    infoArtImg.src = s.artwork;
    infoArtImg.style.display = "block";
    infoArtPlaceholder.style.display = "none";
  } else {
    infoArtImg.style.display = "none";
    infoArtPlaceholder.style.display = "inline";
  }

  // Artwork tab
  const apImg = document.getElementById("artwork-panel-img");
  const apPlaceholder = document.getElementById("artwork-panel-placeholder");
  if (s.artwork) {
    apImg.src = s.artwork;
    apImg.style.display = "block";
    apPlaceholder.style.display = "none";
  } else {
    apImg.style.display = "none";
    apPlaceholder.style.display = "inline";
  }

  document.getElementById("info-popup").style.display = "block";
}

function closeInfoPopup() {
  document.getElementById("info-popup").style.display = "none";
}

// ── DRAGGABLE POPUP ─────────────────────────────────────────
(function () {
  const popup = document.getElementById("info-popup");
  let dragging = false,
    ox = 0,
    oy = 0;

  popup.querySelector(".info-header").addEventListener("mousedown", (e) => {
    dragging = true;
    const rect = popup.getBoundingClientRect();
    popup.style.right = "auto";
    popup.style.left = rect.left + "px";
    popup.style.top = rect.top + "px";
    popup.style.transform = "none";
    ox = e.clientX - rect.left;
    oy = e.clientY - rect.top;
    e.preventDefault();
  });

  document.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    popup.style.left = e.clientX - ox + "px";
    popup.style.top = e.clientY - oy + "px";
  });

  document.addEventListener("mouseup", () => {
    dragging = false;
  });
})();

// ── TAB SWITCHING ───────────────────────────────────────────
document.querySelectorAll(".info-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".info-tab")
      .forEach((t) => t.classList.remove("active"));
    document
      .querySelectorAll(".info-panel")
      .forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    const panel = document.querySelector(
      `.info-panel[data-panel="${tab.textContent.trim()}"]`,
    );
    if (panel) panel.classList.add("active");
  });
});

document.addEventListener("click", (e) => {
  if (activeMenu && !activeMenu.contains(e.target)) closeDotsMenu();
});

// ── SIDEBAR PLAYLIST SELECTION ──────────────────────────────
items.forEach((item) => {
  item.addEventListener("click", () => {
    items.forEach((i) => i.classList.remove("active"));
    item.classList.add("active");
    const key = item.dataset.playlist;
    currentPlaylistKey = key;
    playlistName.textContent = key;
    renderSongs(key);
    emptyState.style.display = "none";
    playlistView.style.display = "flex";
  });
});

document.getElementById("playlist-play-btn").addEventListener("click", () => {
  if (currentPlaylistKey) playSong(currentPlaylistKey, 0);
});

// ── PLAY BUTTON ────────────────────────────────────────────
const audio = new Audio();

function playSong(key, idx) {
  if (currentPlaylistKey !== key) {
    currentPlaylistKey = key;
    const sidebarItem = document.querySelector(
      `.playlist-item[data-playlist="${key}"]`,
    );
    items.forEach((i) => i.classList.remove("active"));
    if (sidebarItem) sidebarItem.classList.add("active");
    playlistName.textContent = key;
    renderSongs(key);
    emptyState.style.display = "none";
    playlistView.style.display = "flex";
  }

  const song = playlists[key][idx];
  currentSong = song;

  const popup = document.getElementById("info-popup");
  if (popup.style.display === "block") showGetInfo(song);
  currentSongIndex = idx;
  isPlaying = true;

  document.getElementById("np-title").textContent = song.name;
  document.getElementById("np-artist").textContent =
    song.artist + " \u2014 " + song.album;
  document.getElementById("np-progress-row").style.display = "flex";

  // Album artwork — bottom-left panel + np-art box
  const artContainer = document.getElementById("album-art-container");
  const artImg = document.getElementById("album-art-img");
  const artPlaceholder = document.getElementById("album-art-placeholder");
  const npArtImg = document.getElementById("np-art-img");
  const npArtPlaceholder = document.getElementById("np-art-placeholder");
  artContainer.style.display = "flex";
  if (song.artwork) {
    artImg.src = song.artwork;
    artImg.style.display = "block";
    artPlaceholder.style.display = "none";
    npArtImg.src = song.artwork;
    npArtImg.style.display = "block";
    npArtPlaceholder.style.display = "none";
  } else {
    artImg.style.display = "none";
    artPlaceholder.style.display = "block";
    npArtImg.style.display = "none";
    npArtPlaceholder.style.display = "inline";
  }

  document.querySelectorAll(".song-row").forEach((r, i) => {
    r.classList.toggle("playing", i === idx);
    r.classList.remove("selected");
  });

  if (song.audio) {
    audio.src = song.audio;
    audio.play();
  } else {
    audio.pause();
    audio.src = "";
  }

  const bp = document.getElementById("btn-play");
  bp.innerHTML = "&#9646;&#9646;";
  bp.classList.add("is-paused");

  const ppb = document.getElementById("playlist-play-btn");
  if (ppb) ppb.classList.add("playing");
}

audio.addEventListener("ended", () => {
  if (currentPlaylistKey === null) return;
  const songs = playlists[currentPlaylistKey];
  const next = (currentSongIndex + 1) % songs.length;
  playSong(currentPlaylistKey, next);
});

// ── PROGRESS BAR ────────────────────────────────────────────
function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const ratio = audio.currentTime / audio.duration;
  document.getElementById("np-progress-fill").style.width = ratio * 100 + "%";
  document.getElementById("np-time-current").textContent = formatTime(
    audio.currentTime,
  );
  const remaining = audio.duration - audio.currentTime;
  document.getElementById("np-time-remaining").textContent =
    "-" + formatTime(remaining);
});

(function () {
  const track = document.getElementById("np-progress-track");
  let seeking = false;

  function seek(e) {
    if (!audio.duration) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(
      1,
      Math.max(0, (e.clientX - rect.left) / rect.width),
    );
    audio.currentTime = ratio * audio.duration;
  }

  track.addEventListener("mousedown", (e) => {
    seeking = true;
    seek(e);
    e.preventDefault();
  });
  document.addEventListener("mousemove", (e) => {
    if (seeking) seek(e);
  });
  document.addEventListener("mouseup", () => {
    seeking = false;
  });
})();

// ── VOLUME SLIDER ───────────────────────────────────────────
(function () {
  const track = document.getElementById("volume-track");
  const fill = document.getElementById("volume-fill");
  let dragging = false;

  function setVolume(e) {
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(
      1,
      Math.max(0, (e.clientX - rect.left) / rect.width),
    );
    fill.style.width = ratio * 100 + "%";
    audio.volume = ratio;
  }

  track.addEventListener("mousedown", (e) => {
    dragging = true;
    setVolume(e);
    e.preventDefault();
  });
  document.addEventListener("mousemove", (e) => {
    if (dragging) setVolume(e);
  });
  document.addEventListener("mouseup", () => {
    dragging = false;
  });
})();

document.getElementById("btn-play").addEventListener("click", () => {
  if (isPlaying) {
    isPlaying = false;
    audio.pause();
    const bp = document.getElementById("btn-play");
    bp.innerHTML = "&#9654;";
    bp.classList.remove("is-paused");
    const ppb = document.getElementById("playlist-play-btn");
    if (ppb) ppb.classList.remove("playing");
  } else if (currentSongIndex !== null && audio.src) {
    // Resume the already-loaded song from where it was paused
    isPlaying = true;
    audio.play();
    const bp = document.getElementById("btn-play");
    bp.innerHTML = "&#9646;&#9646;";
    bp.classList.add("is-paused");
  } else {
    // Nothing loaded yet — start fresh from first song
    const key = currentPlaylistKey || Object.keys(playlists)[0];
    playSong(key, 0);
  }
});

document.getElementById("album-art-container").addEventListener("click", () => {
  if (currentSong) showGetInfo(currentSong);
});

document.getElementById("np-art").addEventListener("click", () => {
  if (currentSong) showGetInfo(currentSong);
});

// ── PREV / NEXT ─────────────────────────────────────────────
function animateBtn(btn) {
  btn.classList.remove("clicked");
  void btn.offsetWidth; // reflow to restart animation
  btn.classList.add("clicked");
  btn.addEventListener("animationend", () => btn.classList.remove("clicked"), {
    once: true,
  });
}

document.getElementById("btn-next").addEventListener("click", () => {
  const btn = document.getElementById("btn-next");
  animateBtn(btn);
  if (currentPlaylistKey === null) return;
  const songs = playlists[currentPlaylistKey];
  const next =
    currentSongIndex === null ? 0 : (currentSongIndex + 1) % songs.length;
  playSong(currentPlaylistKey, next);
});

document.getElementById("btn-prev").addEventListener("click", () => {
  const btn = document.getElementById("btn-prev");
  animateBtn(btn);
  if (currentPlaylistKey === null) return;
  const songs = playlists[currentPlaylistKey];
  const prev =
    currentSongIndex === null
      ? 0
      : (currentSongIndex - 1 + songs.length) % songs.length;
  playSong(currentPlaylistKey, prev);
});

// ── SEARCH ──────────────────────────────────────────────────
(function () {
  const input = document.querySelector(".search-box");
  const wrap = document.querySelector(".search-wrap");

  const dropdown = document.createElement("div");
  dropdown.id = "search-dropdown";
  wrap.appendChild(dropdown);

  function openPlaylist(key) {
    const sidebarItem = document.querySelector(
      `.playlist-item[data-playlist="${key}"]`,
    );
    items.forEach((i) => i.classList.remove("active"));
    if (sidebarItem) sidebarItem.classList.add("active");
    currentPlaylistKey = key;
    playlistName.textContent = key;
    renderSongs(key);
    emptyState.style.display = "none";
    playlistView.style.display = "flex";
    input.value = "";
    dropdown.style.display = "none";
  }

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    dropdown.innerHTML = "";
    if (!q) {
      dropdown.style.display = "none";
      return;
    }

    const matches = Object.keys(playlists).filter((k) =>
      k.toLowerCase().includes(q),
    );
    if (matches.length === 0) {
      dropdown.style.display = "none";
      return;
    }

    matches.forEach((key) => {
      const item = document.createElement("div");
      item.className = "search-result";
      item.textContent = key;
      item.addEventListener("mousedown", (e) => {
        e.preventDefault();
        openPlaylist(key);
      });
      dropdown.appendChild(item);
    });

    dropdown.style.display = "block";
  });

  input.addEventListener("blur", () => {
    dropdown.style.display = "none";
  });
  input.addEventListener("focus", () => {
    if (input.value.trim()) input.dispatchEvent(new Event("input"));
  });
})();
