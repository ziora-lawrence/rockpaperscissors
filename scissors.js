//so were trying to use the random number generator to 
//generate a random number then link that number to rock paper and scissors 

//so first function
let randomNum;
function getComputerChoice() {
    randomNum = Math.floor(Math.random() * 3);
    if(randomNum === 0) {
        console.log("rock");
    }else if(randomNum === 1) {
        console.log("paper");
    }else {
        console.log("scissors");
    }
    console.log(randomNum);
    return randomNum;
}
//creating the way the user can input values but theres a problem with keeping scores how tf do you even determine when a user gets scored?
//very good question ngl anyways 
let finalInputNum;
function getUserInput() {
    let userInput = prompt("please enter rock paper or scissors");
    let userInputNoSpace = userInput.replaceAll(" ", "");
    let userInputLowerCase = userInputNoSpace.toLowerCase();
    let input = userInputLowerCase;
    if(input === "rock") {
        finalInputNum = 0;
    }else if(input === "paper") {
        finalInputNum = 1;
    }else if(input === "scissors") {
        finalInputNum = 2;
    }else {
        console.log("invalid input please prompt again");
        return getUserInput();
    }
    console.log(userInputLowerCase);
    console.log(finalInputNum);
    return finalInputNum;
}

//how do we even get around to grading this thing but thats why i used numbers so i can basically code it 

let gameCounter = 0;
//okay so while loop or just the normal if else statement? 
//what f

function playGame() {

    let humanScore = 0;
let computerScore = 0;
//how dow we calculate a win? 0 = rock 1 = paper and 2 = scissors
//paper beats rock so 1 > 0 
//rock beats scissors so 0 > 2
//scissors beats paper so 2 > 1
function playRound(humanChoice, computerChoice) {
    if(humanChoice === computerChoice) {
        console.log("tie");
    }else if(humanChoice === 1 && computerChoice === 0) {
        console.log("human wins 1 point to you");
        humanScore++;
        console.log(`Human Score: ${humanScore}`);
        //i just know this shit is going to be long asf and it doesnt even seem logicaly correct
    }else if(humanChoice === 0 && computerChoice === 2) {
        console.log("human wins 1 point to you");
        humanScore++;
        console.log(`Human Score: ${humanScore}`);
    }else if(humanChoice === 2 && computerChoice === 1) {
        console.log("human wins 1 point to you");
        humanScore++;
        console.log(`Human Score: ${humanScore}`);
    }else {
        console.log("computer wins 1 point to computer");
        computerScore++;
        console.log(`Computer Score: ${computerScore}`);
    }
}

    while(gameCounter < 5) {
        let finalInputNum2 = getUserInput();
        let randomNum2 = getComputerChoice();
        playRound(finalInputNum2, randomNum2);
        gameCounter++;
    }
    console.log(`Final Human Score: ${humanScore}`);
    console.log(`Final Computer Score: ${computerScore}`);
}
playGame();
