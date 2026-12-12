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

console.log(getComputerChoice());
console.log(getHumanChoice());
