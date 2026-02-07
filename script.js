function setup() {
  const root = document.getElementById("root");

  // Get all episodes from provided file
  const episodes = getAllEpisodes();

  // Page title
  const title = document.createElement("h1");
  title.textContent = "TV Show Episodes";
  root.appendChild(title);

  // Search Bar
  const searchBar = document.createElement("input");
  searchBar.type = "text";
  searchBar.placeholder = "Search episodes by name or code...";
  searchBar.style.width = "100%";
  searchBar.style.padding = "8px";
  searchBar.style.marginBottom = "20px";
  root.appendChild(searchBar);

  // Episodes container
  const episodesContainer = document.createElement("section");
  episodesContainer.id = "episodes";
  root.appendChild(episodesContainer);

  // Render function (single source of truth)
  function renderEpisodes(episodeList) {
    episodesContainer.innerHTML = "";

    episodeList.forEach((episode) => {
      const episodeCode = formatEpisodeCode(
        episode.season,
        episode.number
      );

      const card = document.createElement("article");
      card.className = "episode-card";

      card.innerHTML = `
        <h2>${episode.name}</h2>
        <p><strong>${episodeCode}</strong></p>
        ${
          episode.image
            ? `<img src="${episode.image.medium}" alt="${episode.name}">`
            : `<p>No image available</p>`
        }
        <div class="summary">
          ${episode.summary || "No summary available."}
        </div>
        <p>
          <a href="${episode.url}" target="_blank" rel="noopener">
            View on TVMaze
          </a>
        </p>
      `;

      episodesContainer.appendChild(card);
    });
  }

  // Initial render
  renderEpisodes(episodes);

  // Search functionality
  searchBar.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();

    const filteredEpisodes = episodes.filter((episode) => {
      const code = formatEpisodeCode(
        episode.season,
        episode.number
      ).toLowerCase();

      return (
        episode.name.toLowerCase().includes(query) ||
        code.includes(query)
      );
    });

    renderEpisodes(filteredEpisodes);
  });

  // Footer (TVMaze requirement)
  const footer = document.createElement("footer");
  footer.innerHTML = `
    <p>
      Data originally from
      <a href="https://www.tvmaze.com" target="_blank" rel="noopener">
        TVMaze.com
      </a>
    </p>
  `;
  root.appendChild(footer);
}

// Utility: zero-padded episode code
function formatEpisodeCode(season, number) {
  const s = String(season).padStart(2, "0");
  const e = String(number).padStart(2, "0");
  return `S${s}E${e}`;
}


window.onload = setup;
