class GameBoard {
  // Private instance field to prevent direct external manipulation of the board state
  #board = ["", "", "", "", "", "", "", "", ""];

  getBoard() {
    // Return a copy to keep the original state encapsulated
    return [...this.#board];
  }

  setBoard(index, symbol) {
    if (this.#board[index] === "") {
      this.#board[index] = symbol;
      return true;
    }
    return false;
  }

  resetBoard() {
    this.#board.fill("");
  }
}

class Player {
  // Private instance fields
  #name;
  #symbol;

  constructor(name, symbol) {
    this.#name = name;
    this.#symbol = symbol;
  }

  // Getters to safely expose private fields as read-only properties
  get name() {
    return this.#name;
  }

  get symbol() {
    return this.#symbol;
  }
}

class GameController {
  // Static private field holding the single instance of this class
  static #instance = null;

  // Private instance fields for tracking game state
  #gameboard;
  #player1 = null;
  #player2 = null;
  #currentPlayer = null;
  #gameActive = false;
  #gameStarted = false;

  // Static private fields for DOM elements (shared across the class)
  static #player1NameInput = document.getElementById("player1-name");
  static #player1SymbolInput = document.getElementById("player1-symbol");
  static #player2NameInput = document.getElementById("player2-name");
  static #player2SymbolInput = document.getElementById("player2-symbol");
  static #statusDisplay = document.getElementById("status");

  // Constructor enforcing the Singleton pattern
  constructor() {
    if (GameController.#instance) {
      return GameController.#instance;
    }

    this.#gameboard = new GameBoard();
    this.#init();

    GameController.#instance = this;
  }

  // Static public method to retrieve the single instance
  static getInstance() {
    if (!GameController.#instance) {
      GameController.#instance = new GameController();
    }
    return GameController.#instance;
  }

  // Private method: setup event listeners and start UI state
  #init() {
    this.#updateStatus("Enter player names and symbols, then start the game.");

    document.getElementById("start").addEventListener("click", () => {
      this.#startGame();
    });

    document.querySelectorAll(".cell").forEach((cell, index) => {
      cell.addEventListener("click", () => {
        this.#makeMove(index);
        this.#renderBoard();
      });
    });

    document.getElementById("reset").addEventListener("click", () => {
      this.#resetGame();
    });
  }

  // Private method: updates status bar message
  #updateStatus(message) {
    GameController.#statusDisplay.textContent = message;
  }

  // Private method: updates whose turn it is
  #updateCurrentPlayerInfo() {
    this.#updateStatus(`${this.#currentPlayer.name}'s turn (${this.#currentPlayer.symbol})`);
  }

  // Private method: syncs DOM cells with board state
  #renderBoard() {
    const boardState = this.#gameboard.getBoard();
    document.querySelectorAll(".cell").forEach((cell, index) => {
      cell.textContent = boardState[index];
    });
  }

  // Private method: normalizes symbol input
  #normalizeSymbol(symbol) {
    return symbol.trim().slice(0, 1).toUpperCase();
  }

  // Private method: gets and validates players from input forms
  #getPlayersFromInputs() {
    const firstName = GameController.#player1NameInput.value.trim() || "Player 1";
    const secondName = GameController.#player2NameInput.value.trim() || "Player 2";
    const firstSymbol = this.#normalizeSymbol(GameController.#player1SymbolInput.value) || "X";
    const secondSymbol = this.#normalizeSymbol(GameController.#player2SymbolInput.value) || "O";

    if (firstSymbol === secondSymbol) {
      this.#updateStatus("Players need different symbols.");
      return null;
    }

    return {
      player1: new Player(firstName, firstSymbol),
      player2: new Player(secondName, secondSymbol),
    };
  }

  // Private method: transitions UI and configures the active game state
  #startGame() {
    const players = this.#getPlayersFromInputs();

    if (!players) return;

    this.#player1 = players.player1;
    this.#player2 = players.player2;
    this.#currentPlayer = this.#player1;
    this.#gameActive = true;
    this.#gameStarted = true;
    this.#togglePlayArea();
    this.#gameboard.resetBoard();
    this.#resetColors();
    this.#renderBoard();
    this.#updateCurrentPlayerInfo();
  }

  // Private method: switches interface display views
  #togglePlayArea() {
    document.getElementById("gamearea").style.display = "flex";
    document.getElementById("playerinfo").style.display = "none";
  }

  // Private method: toggles current active player
  #switchPlayer() {
    this.#currentPlayer = this.#currentPlayer === this.#player1 ? this.#player2 : this.#player1;
    if (this.#gameActive) this.#updateCurrentPlayerInfo();
  }

  // Private method: checks for win patterns
  #checkWin() {
    const board = this.#gameboard.getBoard();
    const winConditions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    const symbol = this.#currentPlayer.symbol;
    const didWin = winConditions.some((condition) =>
      condition.every((tile) => board[tile] === symbol)
    );
    const tiles = winConditions.find((condition) =>
      condition.every((tile) => board[tile] === symbol)
    );

    return { didWin, tiles };
  }

  // Private method: checks for full board status
  #checkDraw() {
    return this.#gameboard.getBoard().every((cell) => cell !== "");
  }

  // Private method: executes a turn placement
  #makeMove(index) {
    if (!this.#gameStarted || !this.#gameActive) return;

    if (this.#gameboard.setBoard(index, this.#currentPlayer.symbol)) {
      const { didWin, tiles } = this.#checkWin();

      if (didWin) {
        this.#updateStatus(`${this.#currentPlayer.name} wins!`);
        this.#gameActive = false;
        this.#colorWin(tiles);
      } else if (this.#checkDraw()) {
        this.#updateStatus("It's a draw!");
        this.#gameActive = false;
        this.#colorDraw();
      } else {
        this.#switchPlayer();
      }
    }
  }

  // Private method: restarts matching state
  #resetGame() {
    this.#gameboard.resetBoard();
    this.#currentPlayer = this.#player1;
    this.#gameActive = true;
    this.#gameStarted = true;
    this.#renderBoard();
    this.#resetColors();
    this.#updateCurrentPlayerInfo();
  }

  // Private method: colors winning cells green
  #colorWin(tiles) {
    const cells = document.querySelectorAll(".cell");
    tiles.forEach((tile) => {
      cells[tile].style.backgroundColor = "#6aaa64";
    });
  }

  // Private method: resets cell background colors
  #resetColors() {
    const cells = document.querySelectorAll(".cell");
    cells.forEach((cell) => {
      cell.style.backgroundColor = "";
    });
  }

  // Private method: colors board cells light yellow on draw
  #colorDraw() {
    const cells = document.querySelectorAll(".cell");
    cells.forEach((cell) => {
      cell.style.backgroundColor = "lightyellow";
    });
  }
}

// Instantiate/Retrieve Singleton Controller
GameController.getInstance();
