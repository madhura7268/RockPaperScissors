let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscore =document.querySelector("#user-score");
const compscore =document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["Rock", "Paper", "Scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const drawGame = () => {
    msg.innerText = "Game was draw, play again";
    msg.style.backgroundColor = "#64858A";
}

const showWinner = (userwin, userChoice, compChoice) => {
    if(userwin === true){
        msg.innerText = `You win!, your ${userChoice} beats ${compChoice}` ;
        msg.style.backgroundColor = "#18C589";
        userScore ++ ;
        userscore.innerText = userScore ;
    }else {
        msg.innerText = `You lose ${compChoice} beats your ${userChoice}` ;
        msg.style.backgroundColor = "#C93669";
        compScore ++ ;
        compscore.innerText = compScore ;
    }
}

const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    const compChoice = genCompChoice();

    if(userChoice === compChoice){
        drawGame();
    }else {
        let userwin = true;
        if(userChoice === "Rock"){
            userwin = compChoice === "Paper" ? false : true ;
        }else if(userChoice === "Paper"){
            userwin = compChoice === "Rock" ? true : false ;
        }else {
            userwin = compChoice === "Rock" ? false : true ;
        }
        showWinner(userwin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        console.log("choice was clicked");
        const choiceId = choice.getAttribute("id");
        playGame(choiceId);
    });
}); 