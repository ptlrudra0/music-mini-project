const songsData = [
  {
    title: "Oh, Pretty Woman",
    artist: "Roy Orbison",
    mood: "upbeat",
    cover: "covers/oh-pretty-woman.jpg",
    youtube: "https://www.youtube.com/watch?v=_plbXnZGfgI"
  },
  {
    title: "Khoya Khoya Chand",
    artist: "Suman Sridhar",
    mood: "late night",
    cover: "covers/khoya-khoya-chand.jpg",
    youtube: "https://www.youtube.com/watch?v=6vY2v6p3R9A"
  },
  {
    title: "Can't Take My Eyes Off You",
    artist: "Frankie Valli",
    mood: "upbeat",
    cover: "covers/cant-take-my-eyes-off-you.jpg",
    youtube: "https://www.youtube.com/watch?v=J36z7F4-3X8"
  },
  {
    title: "Evening Breeze",
    artist: "Local Train",
    mood: "slow",
    cover: "covers/evening-breeze.jpg",
    youtube: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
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

function searchItunes() {
  const rawInput = document.getElementById("search-input").value;
  const status = document.getElementById("status");

  const cleanQuery = rawInput.replace(/[^a-zA-Z0-9\s]/g, "").trim();

  if (cleanQuery === "") {
    status.innerText = "Please type a valid song or artist name.";
    return;
  }

  status.innerText = "Searching iTunes...";

  const url = "https://itunes.apple.com/search?term=" + encodeURIComponent(cleanQuery) + "&media=music&entity=song&limit=8";

  fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      if (data.results.length === 0) {
        status.innerText = "No songs found.";
        return;
      }

      const itunesSongs = data.results.map(function(item) {
        const bigCover = item.artworkUrl100.replace(/100x100bb/, "600x600bb");
        const ytSearchLink = "https://www.youtube.com/results?search_query=" + encodeURIComponent(item.trackName + " " + item.artistName);

        return {
          title: item.trackName,
          artist: item.artistName,
          mood: item.primaryGenreName || "iTunes",
          cover: bigCover,
          youtube: ytSearchLink
        };
      });

      showSongs(itunesSongs);
      status.innerText = "Showing iTunes results for: " + cleanQuery;
    })
    .catch(function() {
      status.innerText = "Error fetching from iTunes.";
    });
}

function openYouTube(url) {
  window.open(url, "_blank");
}

showSongs(songs);
