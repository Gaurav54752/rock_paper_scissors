let userScore = 0;
let computerScore = 0;

const IMG_MAP = {
  rock: "assets/fist.png",
  paper: "assets/palm.png",
  scissors: "assets/finger.png"
};

function play(userChoice) {
  const choices = ["rock", "paper", "scissors"];
  const pcChoice = choices[Math.floor(Math.random() * 3)];

  document.getElementById("home").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  const userPick = document.getElementById("userPick");
  const pcPick = document.getElementById("pcPick");

  // Reset glow effects
  userPick.className = `choice big ${userChoice}`;
  pcPick.className = `choice big ${pcChoice}`;

  // Update images
  userPick.querySelector("img").src = IMG_MAP[userChoice];
  pcPick.querySelector("img").src = IMG_MAP[pcChoice];

  let status = "";

  if (userChoice === pcChoice) {
    status = "TIE UP";
    // Both get glow on tie
    userPick.classList.add("glow");
    pcPick.classList.add("glow");
  }
  else if (
    (userChoice === "rock" && pcChoice === "scissors") ||
    (userChoice === "paper" && pcChoice === "rock") ||
    (userChoice === "scissors" && pcChoice === "paper")
  ) {
    status = "YOU WIN";
    userScore++;
    // Only user gets glow
    userPick.classList.add("glow");
  }
  else {
    status = "YOU LOST";
    computerScore++;
    // Only PC gets glow
    pcPick.classList.add("glow");
  }

  document.getElementById("statusText").innerText = status;
  document.getElementById("userScore").innerText = userScore;
  document.getElementById("computerScore").innerText = computerScore;

  // Show NEXT button when user reaches 15 wins
  if (userScore >= 15) {
    document.getElementById("nextBtn").classList.remove("hidden");
    document.querySelector(".rules-btn").classList.add("shift-left");
    const rulesModal = document.getElementById("rulesModal");
    if (!rulesModal.classList.contains("hidden")) {
      rulesModal.classList.add("shift-left");
    }
  }
}

function playAgain() {
  document.getElementById("result").classList.add("hidden");
  document.getElementById("home").classList.remove("hidden");
}

function goToFinal() {
  document.querySelector(".header").classList.add("hidden");
  document.querySelector(".rules-btn").classList.add("hidden");
  document.getElementById("nextBtn").classList.add("hidden");
  document.getElementById("home").classList.add("hidden");
  document.getElementById("result").classList.add("hidden");
  document.getElementById("finalWin").classList.remove("hidden");
  
  // Update final score text
  document.getElementById("finalScore").innerText = `${computerScore} x ${userScore}`;
}

function resetAll() {
  // Reset scores
  userScore = 0;
  computerScore = 0;
  
  // Update score display
  document.getElementById("userScore").innerText = userScore;
  document.getElementById("computerScore").innerText = computerScore;
  
  // Hide final screen and next button
  document.getElementById("finalWin").classList.add("hidden");
  document.getElementById("nextBtn").classList.add("hidden");
  
  // Reset RULES button position
  document.querySelector(".rules-btn").classList.remove("shift-left");
  document.getElementById("rulesModal").classList.remove("shift-left");
  
  // Show header and game
  document.querySelector(".header").classList.remove("hidden");
  document.querySelector(".rules-btn").classList.remove("hidden");
  document.getElementById("home").classList.remove("hidden");
}

function openRules() {
  const rulesModal = document.getElementById("rulesModal");
  rulesModal.classList.remove("hidden");
  
  // If NEXT button is visible, shift the modal too
  if (!document.getElementById("nextBtn").classList.contains("hidden")) {
    rulesModal.classList.add("shift-left");
  }
}

function closeRules() {
  document.getElementById("rulesModal").classList.add("hidden");
}