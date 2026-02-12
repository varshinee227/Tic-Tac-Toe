document.addEventListener("DOMContentLoaded", function () {

    let board = ["", "", "", "", "", "", "", "", ""];
    let currentPlayer = "X";
    let gameMode = "";
    let gameActive = true;
    let scoreX = 0;
    let scoreO = 0;

    const statusText = document.getElementById("status");
    const cells = document.querySelectorAll(".cell");
    const pvpBtn = document.getElementById("pvpBtn");
    const aiBtn = document.getElementById("aiBtn");
    const resetBtn = document.getElementById("resetBtn");
    const gameDiv = document.querySelector(".game");
    const modeDiv = document.querySelector(".mode-select");

    const winPatterns = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    pvpBtn.addEventListener("click", () => startGame("pvp"));
    aiBtn.addEventListener("click", () => startGame("ai"));
    resetBtn.addEventListener("click", resetBoard);

    cells.forEach(cell => {
        cell.addEventListener("click", () => {
            const index = cell.getAttribute("data-index");
            handleClick(index);
        });
    });

    function startGame(mode) {
        gameMode = mode;
        modeDiv.classList.add("hidden");
        gameDiv.classList.remove("hidden");
        resetBoard();
    }

    function handleClick(index) {
        if (!gameActive || board[index] !== "") return;

        board[index] = currentPlayer;
        cells[index].textContent = currentPlayer === "X" ? "🐶" : "🐱";

        if (checkWinner()) return;

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        updateStatus();

        if (gameMode === "ai" && currentPlayer === "O") {
            setTimeout(aiMove, 400);
        }
    }

    function aiMove() {
        let emptyCells = board
            .map((val, idx) => val === "" ? idx : null)
            .filter(val => val !== null);

        if (emptyCells.length === 0) return;

        let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        handleClick(randomIndex);
    }

    function checkWinner() {
        for (let pattern of winPatterns) {
            const [a, b, c] = pattern;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                gameActive = false;
                let winnerEmoji = board[a] === "X" ? "🐶" : "🐱";
                statusText.textContent = `🎉 ${winnerEmoji} Wins!`;

                if (board[a] === "X") scoreX++;
                else scoreO++;

                document.getElementById("scoreX").textContent = scoreX;
                document.getElementById("scoreO").textContent = scoreO;

                return true;
            }
        }

        if (!board.includes("")) {
            statusText.textContent = "😺 It's a Draw!";
            gameActive = false;
            return true;
        }

        return false;
    }

    function updateStatus() {
        statusText.textContent = `Player ${currentPlayer === "X" ? "🐶" : "🐱"} Turn`;
    }

    function resetBoard() {
        board = ["", "", "", "", "", "", "", "", ""];
        cells.forEach(cell => cell.textContent = "");
        currentPlayer = "X";
        gameActive = true;
        updateStatus();
    }

});