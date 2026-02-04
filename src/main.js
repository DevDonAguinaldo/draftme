import "./style.css";

// State management
let state = {
  captains: [],
  players: [],
  teams: [],
  availablePlayers: [],
  currentTurnIndex: 0,
  draftStarted: false,
  draftOrder: [],
};

// Load state from localStorage on init
function loadState() {
  const savedState = localStorage.getItem("volleyballDraft");
  if (savedState) {
    state = JSON.parse(savedState);
    renderSetup();
    if (state.draftStarted) {
      showDraftSection();
      renderDraft();
    }
  }
}

// Save state to localStorage
function saveState() {
  localStorage.setItem("volleyballDraft", JSON.stringify(state));
}

// DOM Elements
const setupSection = document.getElementById("setup-section");
const draftSection = document.getElementById("draft-section");

const captainInput = document.getElementById("captain-input");
const addCaptainBtn = document.getElementById("add-captain-btn");
const captainsList = document.getElementById("captains-list");

const playerInput = document.getElementById("player-input");
const addPlayerBtn = document.getElementById("add-player-btn");
const playersList = document.getElementById("players-list");

const startDraftBtn = document.getElementById("start-draft-btn");
const resetBtn = document.getElementById("reset-btn");
const backToSetupBtn = document.getElementById("back-to-setup-btn");

const currentTurnDiv = document.getElementById("current-turn");
const draftPlayersList = document.getElementById("draft-players-list");
const teamsArea = document.getElementById("teams-area");

// Event Listeners
addCaptainBtn.addEventListener("click", addCaptain);
captainInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addCaptain();
});

addPlayerBtn.addEventListener("click", addPlayer);
playerInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addPlayer();
});

startDraftBtn.addEventListener("click", startDraft);
resetBtn.addEventListener("click", resetAll);
backToSetupBtn.addEventListener("click", backToSetup);

// Functions
function addCaptain() {
  const name = captainInput.value.trim();
  if (name && !state.captains.includes(name)) {
    state.captains.push(name);
    captainInput.value = "";
    renderCaptains();
    saveState();
  }
}

function removeCaptain(name) {
  state.captains = state.captains.filter((c) => c !== name);
  renderCaptains();
  saveState();
}

function addPlayer() {
  const name = playerInput.value.trim();
  if (name && !state.players.includes(name)) {
    state.players.push(name);
    playerInput.value = "";
    renderPlayers();
    saveState();
  }
}

function removePlayer(name) {
  state.players = state.players.filter((p) => p !== name);
  renderPlayers();
  saveState();
}

function renderCaptains() {
  captainsList.innerHTML = "";
  if (state.captains.length === 0) {
    captainsList.innerHTML =
      '<div class="empty-message">No captains added yet</div>';
    return;
  }
  state.captains.forEach((captain) => {
    const li = document.createElement("li");
    li.className = "list-item captain";
    li.innerHTML = `
            <span>👑 ${captain}</span>
            <button class="remove-btn" onclick="window.removeCaptain('${captain}')">Remove</button>
        `;
    captainsList.appendChild(li);
  });
}

function renderPlayers() {
  playersList.innerHTML = "";
  if (state.players.length === 0) {
    playersList.innerHTML =
      '<div class="empty-message">No players added yet</div>';
    return;
  }
  state.players.forEach((player) => {
    const li = document.createElement("li");
    li.className = "list-item";
    li.innerHTML = `
            <span>${player}</span>
            <button class="remove-btn" onclick="window.removePlayer('${player}')">Remove</button>
        `;
    playersList.appendChild(li);
  });
}

function renderSetup() {
  renderCaptains();
  renderPlayers();
}

function startDraft() {
  if (state.captains.length < 2) {
    alert("You need at least 2 captains to start the draft!");
    return;
  }
  if (state.players.length === 0) {
    alert("You need at least 1 player to draft!");
    return;
  }

  // Initialize draft
  state.draftStarted = true;
  state.availablePlayers = [...state.players];
  state.currentTurnIndex = 0;

  // Create teams
  state.teams = state.captains.map((captain) => ({
    captain: captain,
    players: [],
  }));

  // Create snake draft order
  createDraftOrder();

  saveState();
  showDraftSection();
  renderDraft();
}

function createDraftOrder() {
  // Snake draft: 1,2,3,3,2,1,1,2,3...
  state.draftOrder = [];
  const numCaptains = state.captains.length;
  let roundsNeeded = Math.ceil(state.players.length / numCaptains);

  for (let round = 0; round < roundsNeeded; round++) {
    if (round % 2 === 0) {
      // Forward order
      for (let i = 0; i < numCaptains; i++) {
        state.draftOrder.push(i);
      }
    } else {
      // Reverse order
      for (let i = numCaptains - 1; i >= 0; i--) {
        state.draftOrder.push(i);
      }
    }
  }
}

function showDraftSection() {
  setupSection.classList.add("hidden");
  draftSection.classList.remove("hidden");
}

function showSetupSection() {
  draftSection.classList.add("hidden");
  setupSection.classList.remove("hidden");
}

function renderDraft() {
  renderCurrentTurn();
  renderAvailablePlayers();
  renderTeams();
}

function renderCurrentTurn() {
  if (state.availablePlayers.length === 0) {
    currentTurnDiv.innerHTML =
      "🎉 Draft Complete! All players have been selected.";
    currentTurnDiv.style.background =
      "linear-gradient(135deg, #48bb78 0%, #38a169 100%)";
    return;
  }

  const currentTeamIndex = state.draftOrder[state.currentTurnIndex];
  const currentTeam = state.teams[currentTeamIndex];
  currentTurnDiv.innerHTML = `Current Pick: <strong>${currentTeam.captain}'s Team</strong>`;
}

function renderAvailablePlayers() {
  draftPlayersList.innerHTML = "";

  if (state.availablePlayers.length === 0) {
    draftPlayersList.innerHTML =
      '<div class="empty-message">No players remaining</div>';
    return;
  }

  state.availablePlayers.forEach((player) => {
    const li = document.createElement("li");
    li.className = "draft-player-item";

    const canDraft = state.availablePlayers.length > 0;

    li.innerHTML = `
            <span>${player}</span>
            <button
                class="btn btn-draft"
                onclick="window.draftPlayer('${player}')"
                ${!canDraft ? "disabled" : ""}
            >
                Draft
            </button>
        `;
    draftPlayersList.appendChild(li);
  });
}

function renderTeams() {
  teamsArea.innerHTML = "";

  state.teams.forEach((team, index) => {
    const isCurrentTurn =
      state.draftOrder[state.currentTurnIndex] === index &&
      state.availablePlayers.length > 0;

    const teamCard = document.createElement("div");
    teamCard.className = `team-card ${isCurrentTurn ? "active" : ""}`;

    const playersHTML =
      team.players.length > 0
        ? team.players.map((p) => `<li class="team-player">${p}</li>`).join("")
        : '<div class="empty-message">No players yet</div>';

    teamCard.innerHTML = `
            <div class="team-header">
                <h3>${team.captain}'s Team</h3>
                <span class="captain-badge">Captain</span>
            </div>
            <ul class="team-players">
                ${playersHTML}
            </ul>
            <div class="team-count">Players: ${team.players.length}</div>
        `;

    teamsArea.appendChild(teamCard);
  });
}

function draftPlayer(playerName) {
  if (state.availablePlayers.length === 0) return;

  const currentTeamIndex = state.draftOrder[state.currentTurnIndex];
  const currentTeam = state.teams[currentTeamIndex];

  // Add player to team
  currentTeam.players.push(playerName);

  // Remove from available players
  state.availablePlayers = state.availablePlayers.filter(
    (p) => p !== playerName,
  );

  // Move to next turn
  state.currentTurnIndex++;

  saveState();
  renderDraft();
}

function backToSetup() {
  if (state.draftStarted && state.teams.some((t) => t.players.length > 0)) {
    const confirm = window.confirm(
      "Going back will keep your current draft progress. Continue?",
    );
    if (!confirm) return;
  }
  showSetupSection();
}

function resetAll() {
  const confirm = window.confirm(
    "Are you sure you want to reset everything? This will clear all captains, players, and draft progress.",
  );
  if (!confirm) return;

  state = {
    captains: [],
    players: [],
    teams: [],
    availablePlayers: [],
    currentTurnIndex: 0,
    draftStarted: false,
    draftOrder: [],
  };

  saveState();
  showSetupSection();
  renderSetup();
}

// Expose functions to window for onclick handlers
window.removeCaptain = removeCaptain;
window.removePlayer = removePlayer;
window.draftPlayer = draftPlayer;

// Initialize app
loadState();
