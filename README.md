# 🏐 Volleyball Draft

A simple, lightweight web application for organizing volleyball player drafts with your friends. Built with vanilla JavaScript, HTML, and CSS using Vite.

## Features

- ✅ Add multiple captains who will lead teams
- ✅ Add players to the draft pool
- ✅ Snake draft system (fair turn order that reverses each round)
- ✅ Data persists in localStorage (survives page refreshes)
- ✅ Simple, intuitive interface
- ✅ No database or backend required
- ✅ Responsive design for mobile and desktop

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open your browser to `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## How to Use

### Setup Phase

1. **Add Captains**: Enter captain names and click "Add Captain". You need at least 2 captains.
2. **Add Players**: Enter player names and click "Add Player". These are the players who will be drafted.
3. **Start Draft**: Once you have captains and players, click "Start Draft" to begin.

### Draft Phase

1. The app will show whose turn it is to pick
2. Click the "Draft" button next to a player's name to assign them to the current team
3. The turn automatically advances to the next captain
4. The draft uses a **snake order** (1→2→3, then 3→2→1, then 1→2→3, etc.) for fairness
5. Continue until all players are drafted

### Other Features

- **Remove**: You can remove captains or players during setup by clicking the "Remove" button
- **Back to Setup**: During the draft, you can return to setup to add more players or captains
- **Reset All**: Clear everything and start fresh
- **Auto-save**: All data is automatically saved to your browser's localStorage

## Data Persistence

All data is stored in your browser's localStorage, which means:
- ✅ Your draft survives page refreshes
- ✅ No server or database needed
- ✅ Works offline
- ⚠️ Data is browser-specific (won't sync across devices)
- ⚠️ Clearing browser data will reset the app

## Technology Stack

- **Vite** - Build tool and dev server
- **Vanilla JavaScript** - No frameworks, pure JS
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **localStorage** - Client-side data persistence

## Tips

- One person can control the draft for the whole group
- The active team is highlighted in green during the draft
- Each team card shows the captain and their drafted players
- You can see the total player count for each team

Enjoy your draft! 🏐