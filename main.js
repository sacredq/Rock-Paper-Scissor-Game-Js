// const
const stoneBtn = document.getElementById("stone");
const paperBtn = document.getElementById("paper");
const scisssorsBtn = document.getElementById("scissors");

const compScore = document.getElementById("comp_score");
const playerScore = document.getElementById("player_score");
const drawLine = document.getElementById("draw");

const compImage = document.getElementById("comp_image");
const playerImage = document.getElementById("player_image");

// SCORE
    let rightScore = 0;
    let leftScore = 0;
    let drawScore = 0;
// IMAGE-CHANGING
const imageChange = {
    player1: "images/playerRock.png",
    player2: "images/playerPaper.png",
    player3: "images/playerSci.png",

    comp1: "images/compRock.png",
    comp2: "images/compPaper.png",
    comp3: "images/compSci.png"
};

function game(playerMove){
    // COMP
    let compMove = Math.floor(Math.random() * 3) + 1;

    playerImage.src = imageChange["player" + playerMove];
    compImage.src = imageChange["comp" + compMove];

    // game-code. 1 - stone, 2 - paper, 3 - scissors.
    if(playerMove === compMove){
        drawScore++;
        drawLine.textContent = drawScore;
    } else if((playerMove === 1 && compMove === 3) 
        || (playerMove === 2 && compMove === 1)
        || (playerMove === 3 && compMove === 2)){

            rightScore++;
            playerScore.textContent = rightScore;
    } else{
        leftScore++;
        compScore.textContent = leftScore;
    }
};

stoneBtn.addEventListener("click", function(){
    game(1);
});
paperBtn.addEventListener("click", function(){
    game(2);
});
scisssorsBtn.addEventListener("click", function(){
    game(3);
});

// restart game
function resetGame(){
    compImage.src = "images/compRock.png";
    playerImage.src = "images/playerRock.png";

    leftScore = 0;
    rightScore = 0;
    drawScore = 0;

    playerScore.textContent = "0";
    compScore.textContent = "0";
    drawLine.textContent = "0";
};

const resetBtn = document.getElementById("reset");

resetBtn.addEventListener("click", function(){
    resetGame();
});