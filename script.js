console.log("Lets start coding")

//get Computer choice by Math.random and Math.floor
function getComputerChoice(){

  const randomNumber = Math.floor((Math.random*3));
  switch(randomNumber){
    case 0:
        return "Rock";
    case 1:
        return "Paper";
    default:
        return "Scissors";
  }
}

//get Human choice
function getHumanChoice(){

    let humanChoice = prompt("Enter one of Rock, Paper or Scissors");
    return humanChoice;
}

function playRound(humanChoice, computerChoice){

    humanChoice = humanChoice.toLowerCase();
    humanChoice = humanChoice.replace(humanChoice.charAt(0), humanChoice.charAt(0).toUpperCase());
    console.log(humanChoice)

    if(humanChoice=="Rock" && computerChoice=="Paper"){
        console.log("You lose! Paper beats Rock");
        computerScore++;
    } else if(humanChoice=="Rock" && computerChoice=="Scissors"){
        console.log("You win! Rock beats Scissors");
        humanScore++; 
    } else if(humanChoice=="Paper" && computerChoice=="Scissors"){
        console.log("You Lose! Scissors beats Paper");
        computerScore++;
    } else if(humanChoice=="Scissors" && computerChoice=="Paper"){
        console.log("You Win! Scissors beats Paper");
        humanScore++;
    }  

}


let humanScore=0;
let computerScore=0;

console.log(getComputerChoice());
console.log(getHumanChoice());