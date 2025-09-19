# Chronoforge Prototype

A playable prototype for a browser-based hybrid medieval / sci-fi RPG inspired by text-and-menu classics. It ships with a Node.js API (Express + TypeScript) and a React + Three.js front-end that visualises arena battles and simulates expeditions.

## Prerequisites

- Node.js 20+
- npm 10+

## Getting Started

### 1. Install dependencies

```powershell
cd C:\Render\rpg-demo
npm install --prefix server
npm install --prefix client
```

### 2. Run the API service

```powershell
cd C:\Render\rpg-demo\server
npm run dev
```

The API listens on `http://localhost:5174` by default. Endpoints:

- `GET /hero` – fetch hero sheet
- `POST /combat/arena/battle` – resolve a battle and return the turn log
- `POST /expeditions` – simulate a multi-stage expedition
- `GET /tavern/jobs` – list tavern jobs
- `POST /tavern/jobs/:id/accept` – resolve a job and grant rewards

All state lives in-memory for the demo and resets when the process restarts.

### 3. Run the client

Open a new terminal:

```powershell
cd C:\Render\rpg-demo\client
npm run dev
```

Visit the URL shown by Vite (usually `http://localhost:5173`). The UI will call the API above.

## Production builds

```powershell
# Server
cd C:\Render\rpg-demo\server
npm run build

# Client
cd C:\Render\rpg-demo\client
npm run build
```

Client production assets land in `client/dist`. Server output emits TypeScript build artifacts into `server/dist`.

## Demo Features

- **Hero sheet** with artifacts, stats, resistances, currency, stamina.
- **Arena battles** produce deterministic logs and animate the fight in a Three.js scene.
- **Expeditions** chain several battles, tally rewards, and surface the final encounter in the arena viewer.
- **Tavern jobs** consume stamina and provide gold/xp rewards with success rolls.
- **Toast notifications** and command console for quick actions.

The current implementation is self-contained and easy to extend: add more data in `server/src/data.ts`, expand systems under `server/src/systems`, and enrich the front-end via components in `client/src/components`.
