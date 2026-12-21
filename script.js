const moves = ["Rock", "Paper", "Scissors"];
let playerScore = 0;
let computerScore = 0;

const result = document.getElementById("result");
const choices = document.getElementById("choices");

function play(playerMove) {
  // Pick a random array index: 0, 1 or 2.
  const index = Math.floor(Math.random() * moves.length);
  const computerMove = moves[index];

  choices.textContent = "You chose " + playerMove + ". Computer chose " + computerMove + ".";

  if (playerMove === computerMove) {
    result.textContent = "It's a tie!";
  } else if (
    (playerMove === "Rock" && computerMove === "Scissors") ||
    (playerMove === "Paper" && computerMove === "Rock") ||
    (playerMove === "Scissors" && computerMove === "Paper")
  ) {
    result.textContent = "You win!";
    playerScore++;
  } else {
    result.textContent = "Computer wins!";
    computerScore++;
  }

  showScores();
}

function showScores() {
  document.getElementById("playerScore").textContent = playerScore;
  document.getElementById("computerScore").textContent = computerScore;
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  showScores();
  result.textContent = "Ready to play?";
  choices.textContent = "Each win earns one point.";
}
