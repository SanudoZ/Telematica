const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');

let currentPlayer = 'X';

let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

let running = true;

const winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener('click', cellClicked);
});

function cellClicked() {

    const index = this.getAttribute('data-index');

    if(board[index] !== "" || !running) {
        return;
    }

    board[index] = currentPlayer;

    this.textContent = currentPlayer;

    checkWinner();
}

function checkWinner() {

    let roundWon = false;

    for(let i = 0; i < winConditions.length; i++) {

        const condition = winConditions[i];

        const a = board[condition[0]];
        const b = board[condition[1]];
        const c = board[condition[2]];

        if(a === "" || b === "" || c === "") {
            continue;
        }

        if(a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if(roundWon) {

        statusText.textContent = `Ganó ${currentPlayer}`;

        running = false;

    } else if(!board.includes("")) {

        statusText.textContent = "Empate";

        running = false;

    } else {

        currentPlayer = currentPlayer === "X" ? "O" : "X";

        statusText.textContent = `Turno: ${currentPlayer}`;
    }
}

function restartGame() {

    currentPlayer = "X";

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    running = true;

    statusText.textContent = `Turno: ${currentPlayer}`;

    cells.forEach(cell => {
        cell.textContent = "";
    });
}
