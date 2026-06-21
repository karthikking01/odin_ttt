# Odin Project — Tic Tac Toe (JavaScript)

## Overview

This repository contains a Tic Tac Toe implementation completed as part of the JavaScript section of The Odin Project. It is a small browser-based game demonstrating DOM manipulation, game state management, and basic UI logic in vanilla JavaScript (no frameworks required).

## Features

- Two-player Tic Tac Toe gameplay (X vs O)
- Game state management and win/draw detection
- Simple, responsive UI suitable for desktops and mobile
- Easy to run locally (no build step required)

## Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Optionally, Python 3 or Node.js (for running a simple local server)

## Project structure (typical)

Files in this project commonly include:

- `index.html` — main HTML file (entry point)
- `styles.css` or `main.css` — styling
- `script.js` or `main.js` — game logic in JavaScript
  Adjust filenames as needed if your copy differs.

## How to run

Option 1 — Open directly in browser

1. Open `index.html` in your preferred browser (double-click or use "Open File").

Option 2 — Run a simple local HTTP server (recommended to avoid CORS/asset issues)

Using Python 3:

1. In the project root directory, run:
   python3 -m http.server 8000
2. Open http://localhost:8000 in your browser.

Using Node (http-server):

1. Install http-server if needed:
   npm install -g http-server
2. From the project root:
   http-server -c-1
3. Open the printed local URL in your browser (usually http://127.0.0.1:8080).

## Notes for development

- The game logic is implemented in vanilla JavaScript. Edit the main JS file to change behavior, add AI, or implement persistence.
- If you add modules or a build step, include an npm script and document it here.

## Treviewesting

- Gameplay testing is manual: play until a win, loss, or draw occurs to verify correctness.
- Consider adding unit tests for win/draw detection logic if you plan to extend the project.

## Contributing

Contributions and improvements are welcome. Suggested workflow:

1. Fork the repository.
2. Create a feature branch.
3. Open a pull request with a clear description of changes.

## License

Specify a license if you plan to share the project publicly (e.g., MIT). If no license is present, assume "All rights reserved."

## Credits

- Built while following The Odin Project JavaScript curriculum.

## Contact

For questions or suggestions, open an issue in this repository.

Enjoy playing and improving this Tic Tac Toe implementation!
