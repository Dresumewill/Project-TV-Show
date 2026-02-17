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