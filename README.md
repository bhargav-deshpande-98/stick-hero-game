# Stick Hero

A mobile-first clone of the popular "Stick Hero" bridge-building game built with React, TypeScript, and HTML5 Canvas.

## Game Mechanics

- **Hold** screen to grow the stick upward
- **Release** to drop the stick and create a bridge
- Stick must be the RIGHT length to reach the next platform
- **Too short** = stick doesn't reach, player falls
- **Too long** = stick extends past platform, player walks off and falls

## Bonus Mechanics

- **Sweet Spot** - Red zone in center of each platform gives +2 points
- Platform widths get narrower as score increases (harder difficulty)

## Features

- 🎮 Hold-and-release stick growing mechanic
- 🎯 Sweet spot bonus for precision
- 📈 Progressive difficulty (narrower platforms)
- ⚡ Smooth animations (stick falling, player walking)
- ✨ Particle effects
- 🔊 Sound effects
- 📷 Camera follow system
- 📱 Mobile-optimized touch controls
- 🏆 High score persistence

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- HTML5 Canvas
- Web Audio API

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Controls

- **Mobile**: Hold anywhere to grow stick, release to drop
- **Desktop**: Hold Space to grow, release to drop

## Project Structure

```
src/
├── components/     # React components
│   ├── Game.tsx   # Main game component
│   └── ui/        # UI components
├── hooks/         # Custom React hooks
│   └── useGame.ts # Game logic hook
├── lib/           # Utilities and helpers
│   ├── game/      # Game engine modules
│   └── utils.ts   # General utilities
├── pages/         # Page components
└── App.tsx        # Root component
```

## Game States

1. **IDLE** - Waiting for player to hold
2. **GROWING** - Stick is growing while holding
3. **FALLING** - Stick is falling after release
4. **WALKING** - Player walks across the stick
5. **TRANSITIONING** - Camera moving to next platform
6. **DYING** - Player falling off screen
7. **GAMEOVER** - Game ended

## License

MIT
