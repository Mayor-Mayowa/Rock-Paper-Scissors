console.log("WELCOME CHALLENGER")
const choices = ["rock","paper","scissors"]


let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
  return choices[Math.floor(Math.random()*choices.length)]
}

  function playRound(humanChoice){
    const computerChoice = getComputerChoice();
    let result = "";

 if (humanChoice === computerChoice){
   result = "It's a tie";
 }

  else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "paper") ||
    (humanChoice === "paper" && computerChoice === "rock")
  ){
    humanScore++;
    result = "YOU WIN THIS ROUND";
  }
  else {
    computerScore++;
    result = "YOU LOSE THIS ROUND";
  }

  return result;
}



const buttons = document.querySelectorAll("button");
const resultsDiv = document.querySelector("#results");
const scoreDiv = document.querySelector("#score");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {

    const playerChoice = button.id;
    const result = playRound(playerChoice);

    resultsDiv.textContent = result;
    scoreDiv.textContent =
     "Player:" + humanScore + " | Computer:" + computerScore;

     if (humanScore === 5 || computerScore === 5){
      if(humanScore === 5){
        resultsDiv.textContent += " YOU ARE VICTORIOUS!";
      } else {
        resultsDiv.textContent += " YOU LOST WEAKLING!";
      }
      buttons.forEach(function (btn){
        btn.disabled = true;
      })
     }
  })
})