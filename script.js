/**
 * TV Show Episode Display - Level 200 (Search & Selector)
 */

function setup() {
  const allEpisodes = getAllEpisodes();
  const rootElem = document.getElementById("root");

  // 1. Header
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
   * Render function
   */
  function renderEpisodes(episodeList) {
    episodesContainer.innerHTML = "";
    countDisplay.innerText = `Displaying ${episodeList.length}/${allEpisodes.length} episodes`;

    episodeList.forEach((episode) => {
      const episodeCode = formatCode(episode.season, episode.number);
      const card = document.createElement("article");
      card.className = "episode-card";
      card.id = `episode-${episode.id}`; // Useful for direct navigation
      
      card.innerHTML = `
        <h3>${episode.name} - ${episodeCode}</h3>
        <img src="${episode.image ? episode.image.medium : ''}" alt="${episode.name}">
        <div class="summary-text">${episode.summary}</div>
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
    const filtered = allEpisodes.filter((ep) => {
      return (
        ep.name.toLowerCase().includes(searchTerm) || 
        ep.summary.toLowerCase().includes(searchTerm)
      );
    });
    // Reset selector to "Show all" when searching
    episodeSelect.value = "ALL"; 
    renderEpisodes(filtered);
  });

  // 6. Selector Logic
  episodeSelect.addEventListener("change", (e) => {
    const selectedId = e.target.value;
    
    if (selectedId === "ALL") {
      renderEpisodes(allEpisodes);
    } else {
      const selectedEpisode = allEpisodes.filter(ep => ep.id == selectedId);
      renderEpisodes(selectedEpisode);
    }
    // Clear search bar when using selector for clarity
    searchBar.value = "";
  });

  // 7. Footer
  const footer = document.createElement("footer");
  footer.innerHTML = `<hr><p>Data provided by <a href="https://www.tvmaze.com/" target="_blank">TVMaze.com</a></p>`;
  rootElem.appendChild(footer);
}

function formatCode(s, n) {
  return `S${String(s).padStart(2, "0")}E${String(n).padStart(2, "0")}`;
}

window.onload = setup;