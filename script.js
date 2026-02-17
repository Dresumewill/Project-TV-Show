/**
 * TV Show Episode Display - Level 200
 */

function setup() {
  const allEpisodes = getAllEpisodes(); // Assumes this is provided by episodes.js
  const rootElem = document.getElementById("root");

  // 1. Header
  const header = document.createElement("header");
  header.innerHTML = "<h1>TV Show Episodes</h1>";
  rootElem.appendChild(header);

  // 2. Search Controls
  const searchWrapper = document.createElement("div");
  searchWrapper.id = "search-wrapper";

  const searchBar = document.createElement("input");
  searchBar.id = "episode-search";
  searchBar.type = "text";
  searchBar.placeholder = "Search episodes...";

  const countDisplay = document.createElement("span");
  countDisplay.id = "count-display";
  countDisplay.style.marginLeft = "15px";

  searchWrapper.append(searchBar, countDisplay);
  rootElem.appendChild(searchWrapper);

  // 3. Episodes Container
  const episodesContainer = document.createElement("section");
  episodesContainer.id = "episodes-container";
  // Adding some basic layout styling via JS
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