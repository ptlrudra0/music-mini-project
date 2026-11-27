const songsData = [
  {
    title: "Oh, Pretty Woman",
    artist: "Roy Orbison",
    mood: "upbeat",
    cover: "covers/oh-pretty-woman.jpg",
    youtube: "https://www.youtube.com/watch?v=Ikweq0THs88"
  },
  {
    title: "Khoya Khoya Chand",
    artist: "Suman Sridhar",
    mood: "late night",
    cover: "covers/khoya-khoya-chand.jpg",
    youtube: "https://www.youtube.com/watch?v=zdrXrnxM_1U"
  },
  {
    title: "Can't Take My Eyes Off You",
    artist: "Heath Ledger",
    mood: "upbeat",
    cover: "covers/cant-take-my-eyes-off-you.jpg",
    youtube: "https://www.youtube.com/watch?v=rore790l_sk"
  },
  {
    title: "Evening Breeze",
    artist: "Local Train",
    mood: "slow",
    cover: "covers/evening-breeze.jpg",
    youtube: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    mood: "slow",
    cover: "covers/tum-hi-ho.jpg",
    youtube: "https://www.youtube.com/watch?v=WWZxDA81JFk"
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    mood: "slow",
    cover: "covers/perfect.jpg",
    youtube: "https://www.youtube.com/watch?v=2Vv-BfVoq4g"
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    mood: "late night",
    cover: "covers/blinding-lights.jpg",
    youtube: "https://www.youtube.com/watch?v=4NRXx6U8ABQ"
  },
  {
    title: "Uptown Funk",
    artist: "Mark Ronson",
    mood: "upbeat",
    cover: "covers/uptown-funk.jpg",
    youtube: "https://www.youtube.com/watch?v=OPf0YbXqDm0"
  },
  {
    title: "Billie Jean",
    artist: "Michael Jackson",
    mood: "late night",
    cover: "covers/billie-jean.jpg",
    youtube: "https://www.youtube.com/watch?v=Zi_XLOBDo_Y"
  },
  {
    title: "Stand By Me",
    artist: "Ben E. King",
    mood: "slow",
    cover: "covers/stand-by-me.jpg",
    youtube: "https://www.youtube.com/watch?v=TJx9E-rUqhg"
  },
  {
    title: "Mere Bina",
    artist: "Nikhil D'Souza",
    mood: "slow",
    cover: "covers/mere-bina.jpg",
    youtube: "https://www.youtube.com/watch?v=XvUSsh3gdO4"
  },
  {
    title: "Maharani",
    artist: "Arpit Bala",
    mood: "upbeat",
    cover: "covers/maharani.jpg",
    youtube: "https://www.youtube.com/watch?v=N1s-GN1SWqY"
  }
];

const songs = JSON.parse(JSON.stringify(songsData));

function showSongs(list) {
  const grid = document.getElementById("songs-grid");
  document.getElementById("status").innerText = "";
  grid.innerHTML = "";

  for (let i = 0; i < list.length; i++) {
    const song = list[i];
    const cleanMood = song.mood.replace(/\s+/g, " ").trim();

    const card = document.createElement("div");
    card.className = "song-card";

    card.innerHTML = `
      <img src="${song.cover}" alt="${song.title}" onclick="openYouTube('${song.youtube}')">
      <p class="song-title">${song.title}</p>
      <p class="song-artist">${song.artist}</p>
      <span class="song-mood">${cleanMood}</span>
    `;

    grid.appendChild(card);
  }
}

function filterSongs(selectedMood) {
  if (selectedMood === "all") {
    showSongs(songs);
    return;
  }

  const regex = new RegExp("^" + selectedMood + "$", "i");
  const filtered = songs.filter(function(song) {
    return regex.test(song.mood);
  });

  showSongs(filtered);
}

function searchSongs() {
  const rawInput = document.getElementById("search-input").value;
  const status = document.getElementById("status");

  const cleanQuery = rawInput.replace(/[^\p{L}\p{N}\s]/gu, "").trim();

  if (cleanQuery === "") {
    status.innerText = "Please type a valid song or artist name.";
    return;
  }

  const regex = new RegExp(cleanQuery.replace(/\s+/g, ".*"), "i");
  const found = songs.filter(function(song) {
    return regex.test(song.title + " " + song.artist);
  });

  if (found.length === 0) {
    showSongs([]);
    status.innerText = "No songs found.";
    return;
  }

  showSongs(found);
  status.innerText = "Showing results for: " + cleanQuery;
}

function openYouTube(url) {
  window.open(url, "_blank");
}

showSongs(songs);

document.getElementById("search-input").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    searchSongs();
  }
});
