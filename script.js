/**
 * Level 100 - TV Show Episode Display
 */

function setup() {
  const allEpisodes = getAllEpisodes();
  const rootElem = document.getElementById("root");

  // 1. Create and add a header/title
  const header = document.createElement("header");
  header.innerHTML = "<h1>TV Show Episodes</h1>";
  rootElem.appendChild(header);

  // 2. Control Panel (Search + Select)
  const controlsWrapper = document.createElement("div");
  controlsWrapper.id = "controls-wrapper";
  controlsWrapper.style.display = "flex";
  controlsWrapper.style.alignItems = "center";
  controlsWrapper.style.gap = "15px";
  controlsWrapper.style.marginBottom = "20px";

  // Episode Selector (Dropdown)
  const episodeSelect = document.createElement("select");
  episodeSelect.id = "episode-select";

   // Add "Show all" option
  const defaultOption = document.createElement("option");
  defaultOption.value = "ALL";
  defaultOption.textContent = "Show all episodes";
  episodeSelect.appendChild(defaultOption);

  // Populate dropdown with episodes
  allEpisodes.forEach((ep) => {
    const option = document.createElement("option");
    option.value = ep.id; // Using ID to uniquely identify
    option.textContent = `${formatCode(ep.season, ep.number)} - ${ep.name}`;
    episodeSelect.appendChild(option);
  });

  // Search Bar
  const searchBar = document.createElement("input");
  searchBar.id = "episode-search";
  searchBar.type = "text";
  searchBar.placeholder = "Search episodes...";

  // Counter
  const countDisplay = document.createElement("span");
  countDisplay.id = "count-display";

  controlsWrapper.append(episodeSelect, searchBar, countDisplay);
  rootElem.appendChild(controlsWrapper);

  // 3. Episodes Container
  const episodesContainer = document.createElement("section");
  episodesContainer.id = "episodes-container";
  episodesContainer.style.display = "flex";
  episodesContainer.style.flexWrap = "wrap";
  episodesContainer.style.gap = "20px";
  episodesContainer.style.justifyContent = "center";
  rootElem.appendChild(episodesContainer);
  
  /**
   * Render function (Logic to draw cards)
   */
  function renderEpisodes(episodeList) {
    episodesContainer.innerHTML = ""; // Clear existing cards
    
    // Update live counter (Requirement: Displaying X/Y episodes)
    countDisplay.innerText = `Displaying ${episodeList.length}/${allEpisodes.length} episodes`;

    episodeList.forEach((episode) => {
      const episodeCode = formatCode(episode.season, episode.number);
      const card = document.createElement("article");
      card.className = "episode-card";
      
      card.innerHTML = `
        <h3>${episode.name} - ${episodeCode}</h3>
        <img src="${episode.image ? episode.image.medium : ''}" alt="${episode.name}">
        <div class="summary-text">
          ${episode.summary}
        </div>
        <p><a href="${episode.url}" target="_blank">View on TVMaze.com</a></p>
      `;
      episodesContainer.appendChild(card);
    });
  }

  // 4. Initial Render
  renderEpisodes(allEpisodes);

  // 5. Search Logic
  searchBar.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    const filteredEpisodes = allEpisodes.filter((episode) => {
      const episodeCode = formatCode(episode.season, episode.number).toLowerCase();
      // Searches Name, Summary, and Episode Code
      return (
        episode.name.toLowerCase().includes(searchTerm) || 
        episode.summary.toLowerCase().includes(searchTerm) ||
        episodeCode.includes(searchTerm)
      );
    });

    renderEpisodes(filteredEpisodes);
  });

  // 6. Footer
  const footer = document.createElement("footer");
  footer.innerHTML = `
    <hr>
    <p>Data provided by <a href="https://www.tvmaze.com/" target="_blank">TVMaze.com</a></p>
  `;
  rootElem.appendChild(footer);
}

/**
 * Utility: format code to S01E01
 */
function formatCode(s, n) {
  return `S${String(s).padStart(2, "0")}E${String(n).padStart(2, "0")}`;
}

window.onload = setup;

  /* 4. Render all episodes
  makePageForEpisodes(allEpisodes, episodesContainer, countDisplay, allEpisodes.length);

  // 5. Search Event Listener
  searchBar.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    const filteredEpisodes = allEpisodes.filter((episode) => {
      const episodeCode = formatCode(episode.season, episode.number).toLowerCase();
      return (
        episode.name.toLowerCase().includes(searchTerm) || 
        episode.summary.toLowerCase().includes(searchTerm) ||
        episodeCode.includes(searchTerm)
      );
    });

    renderEpisodes(filteredEpisodes, episodesContainer, countDisplay, allEpisodes.length);
  });

  // 6. Add TVMaze Footer (Requirement 4)
  const footer = document.createElement("footer");
  footer.innerHTML = `
    <hr>
    <p>Data provided by <a href="https://www.tvmaze.com/" target="_blank">TVMaze.com</a></p>
  `;
  rootElem.appendChild(footer);
}

function makePageForEpisodes(episodeList, container, countDisplay, totalCount) {
  container.innerHTML = ""; 
  episodeList.forEach((episode) => {
    // Requirement 3: Combine season and episode into code (e.g. S02E07)
    const episodeCode = `S${String(episode.season).padStart(2, "0")}E${String(episode.number).padStart(2, "0")}`;

    // Create the card element
    const episodeCard = document.createElement("article");
    episodeCard.className = "episode-card";
    
    // Requirement 2: Display name, code, image, and summary
    episodeCard.innerHTML = `
      <h3>${episode.name} - ${episodeCode}</h3>
      <img src="${episode.image ? episode.image.medium : ''}" alt="Thumbnail for ${episode.name}">
      <div class="summary-text">
        ${episode.summary}
      </div>
    `;

    container.appendChild(episodeCard);
  });
}

function formatCode(s, n) {
  return `S${String(s).padStart(2, "0")}E${String(n).padStart(2, "0")}`;
}

window.onload = setup; */

/* function setup() {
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


window.onload = setup; */
