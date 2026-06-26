let userScore = 0 ;
let compScore = 0 ;
let drawScore = 0 ;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreCount = document.querySelector("#userScore");
const compScoreCount = document.querySelector("#compScore");
const drawScoreCount = document.querySelector("#drawScore");

const genComChoice = () => {
    const option = ["rock","paper","scissors"];
    const ranIdx = Math.floor(Math.random () * 3);
    return option[ranIdx];
};

const drawGame = () => {
    drawScore++;
    drawScoreCount.innerText = drawScore;
    console.log("Game is graw");
    msg.innerText = "ohh ho game was draw";
};

const showWinner = (userWin,userChoice,compChoice) => {
    if (userWin) {
        userScore++;
        userScoreCount.innerText = userScore;
        console.log("YOU WIN");
        msg.innerText = "YEHHH  YOU WIN!";
    } else {
        compScore++;
        compScoreCount.innerText = compScore;
        console.log("YOU LOSE");
        msg.innerText = "LOL! YOU LOSE: PLAY AGAIN";
    }
}

const playGame = (userChoice) => {
    console.log("userChoice=",userChoice);
    //Generating computer choice
    const compChoice = genComChoice();
    console.log("computer choice =",compChoice);

    //Conditions
    if (userChoice === compChoice) {
        drawGame ();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            //paper and scissors
            userWin = compChoice === "paper" ? false : true ;
        } else if (userChoice === "paper") {
            //rock and scissors
            userWin = compChoice === "scissors" ? false : true ;
        } else {
            userWin = compChoice === "rock" ? false : true ;
        }
        showWinner(userWin);
    }
};

choices.forEach((choice) =>{
    choice.addEventListener("click",() =>{
         const userChoice = choice.getAttribute("id");
         playGame(userChoice); 
    });
});