const gameboard = (() => {
  const board = ["", "", "", "", "", "", "", "", ""];
  const getBoard = () => board;
  const setBoard = (index, symbol) => {
    if (board[index] === "") {
      board[index] = symbol;
      return true;
    }
    return false;
  };
  const resetBoard = () => {
    for (let i = 0; i < board.length; i++) {
      board[i] = "";
    }
  };
  return { getBoard, setBoard, resetBoard };
})();

const playerFactory = (name, symbol) => {
  return { name, symbol };
};

const gameController = (function () {
  const player1NameInput = document.getElementById("player1-name");
  const player1SymbolInput = document.getElementById("player1-symbol");
  const player2NameInput = document.getElementById("player2-name");
  const player2SymbolInput = document.getElementById("player2-symbol");
  const statusDisplay = document.getElementById("status");

  let player1 = playerFactory("Player 1", "X");
  let player2 = playerFactory("Player 2", "O");
  let currentPlayer = player1;
  let gameActive = false;
  let gameStarted = false;

  const updateStatus = (message) => {
    statusDisplay.textContent = message;
  };

  const updateCurrentPlayerInfo = () => {
    updateStatus(`${currentPlayer.name}'s turn (${currentPlayer.symbol})`);
  };

  const renderBoard = () => {
    document.querySelectorAll(".cell").forEach((cell, index) => {
      cell.textContent = gameboard.getBoard()[index];
    });
  };

  const normalizeSymbol = (symbol) => symbol.trim().slice(0, 1).toUpperCase();

  const getPlayersFromInputs = () => {
    const firstName = player1NameInput.value.trim() || "Player 1";
    const secondName = player2NameInput.value.trim() || "Player 2";
    const firstSymbol = normalizeSymbol(player1SymbolInput.value) || "X";
    const secondSymbol = normalizeSymbol(player2SymbolInput.value) || "O";

    if (firstSymbol === secondSymbol) {
      updateStatus("Players need different symbols.");
      return null;
    }

    return {
      player1: playerFactory(firstName, firstSymbol),
      player2: playerFactory(secondName, secondSymbol),
    };
  };

  const startGame = () => {
    const players = getPlayersFromInputs();

    if (!players) return;

    player1 = players.player1;
    player2 = players.player2;
    currentPlayer = player1;
    gameActive = true;
    gameStarted = true;
    togglePlayArea();
    gameboard.resetBoard();
    resetColors();
    renderBoard();
    updateCurrentPlayerInfo();
  };

  updateStatus("Enter player names and symbols, then start the game.");

  const togglePlayArea = () => {
    document.getElementById("gamearea").style.display = "flex";
    document.getElementById("playerinfo").style.display = "none";
  };

  const switchPlayer = () => {
    currentPlayer = currentPlayer === player1 ? player2 : player1;
    if (gameActive) updateCurrentPlayerInfo();
  };

  const checkWin = () => {
    const board = gameboard.getBoard();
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
    const symbol = currentPlayer.symbol;
    const didWin = winConditions.some((condition) =>
      condition.every((tile) => board[tile] === symbol),
    );
    const tiles = winConditions.find((condition) =>
      condition.every((tile) => board[tile] === symbol),
    );

    return { didWin, tiles };
  };

  const checkDraw = () => {
    return gameboard.getBoard().every((cell) => cell !== "");
  };

  const makeMove = (index) => {
    if (!gameStarted || !gameActive) return;

    if (gameboard.setBoard(index, currentPlayer.symbol)) {
      const { didWin, tiles } = checkWin();

      if (didWin) {
        updateStatus(`${currentPlayer.name} wins!`);
        gameActive = false;
        colorWin(tiles);
      } else if (checkDraw()) {
        updateStatus("It's a draw!");
        gameActive = false;
        colorDraw();
      } else {
        switchPlayer();
      }
    }
  };

  const resetGame = () => {
    gameboard.resetBoard();
    currentPlayer = player1;
    gameActive = true;
    gameStarted = true;
    renderBoard();
    resetColors();
    updateCurrentPlayerInfo();
  };

  const colorWin = (tiles) => {
    const cells = document.querySelectorAll(".cell");
    tiles.forEach((tile) => {
      cells[tile].style.backgroundColor = "#6aaa64";
    });
  };

  const resetColors = () => {
    const cells = document.querySelectorAll(".cell");
    cells.forEach((cell) => {
      cell.style.backgroundColor = "";
    });
  };

  const colorDraw = () => {
    const cells = document.querySelectorAll(".cell");
    cells.forEach((cell) => {
      cell.style.backgroundColor = "lightyellow";
    });
  };

  return { makeMove, resetGame, startGame, renderBoard };
})();

document.getElementById("start").addEventListener("click", () => {
  gameController.startGame();
});

document.querySelectorAll(".cell").forEach((cell, index) => {
  cell.addEventListener("click", () => {
    gameController.makeMove(index);
    gameController.renderBoard();
  });
});

document.getElementById("reset").addEventListener("click", () => {
  gameController.resetGame();
});
