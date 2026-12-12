console.log("Lets start coding");

let humanScore = 0;
let computerScore = 0;

//get Computer choice by Math.random and Math.floor
function getComputerChoice() {
  const randomNumber = Math.floor(Math.random() * 3);
  console.log(randomNumber);
  switch (randomNumber) {
    case 0:
      return "Rock";
    case 1:
      return "Paper";
    default:
      return "Scissors";
  }
}

//get Human choice
function getHumanChoice() {
  let humanChoice = prompt("Enter one of Rock, Paper or Scissors");
  return humanChoice;
}

// contains logic of rock, paper and scissors
function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();
  humanChoice = humanChoice.replace(
    humanChoice.charAt(0),
    humanChoice.charAt(0).toUpperCase(),
  );
  console.log(humanChoice);
  console.log(computerChoice);

  if (humanChoice == "Rock" && computerChoice == "Paper") {
    alert("You lose! Paper beats Rock");
    computerScore++;
  }else if (humanChoice == "Paper" && computerChoice == "Rock") {
    alert("You win! Paper beats Rock");
    humanScore++;
  }else if (humanChoice == "Scissors" && computerChoice == "Rock") {
    alert("You Lose! Rock beats Scissors");
    computerScore++;
  } else if (humanChoice == "Rock" && computerChoice == "Scissors") {
    alert("You Win! Scissors beats Rock");
    humanScore++;
  } else if (humanChoice == "Paper" && computerChoice == "Scissors") {
    alert("You Lose! Scissors beats Paper");
    computerScore++;
  } else if (humanChoice == "Scissors" && computerChoice == "Paper") {
    alert("You Win! Scissors beats Paper");
    humanScore++;
  } else{
    alert("Draw");
  }
}

// playgame function will run playround function for 5 times
function playGame() {
  for (let i = 0; i < 5; i++) {

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }
  if(humanScore>computerScore){
    console.log("Human wins!");
  }else if(humanScore<computerScore){
    console.log("Computer Rules! :)");
  }else{
    console.log("Its a draw");
  }
   
}

playGame();
