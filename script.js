let boxes = document.querySelectorAll(".boxes");
let msg = document.querySelector(".msg");
let newGame = document.querySelector(".new-btn");
let reset = document.querySelector(".reset-btn");
let msgContainer = document.querySelector(".msg-content-hide")

let turno=true;
let count=0;

let winPatterns = [
    [0,3,6],
    [0,1,2],
    [0,4,8],
    [2,4,6],
    [1,4,7],
    [2,5,8],
    [6,7,8],
    [3,4,5]
];

    msgContainer.classList.add("hide");

let resetGame = ()=>{
    turno=true;
    count=0;
    enableBoxes()
    msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", ev => {
        if(turno){
            box.innerText="o"
            turno=false
        } else{
            box.innerText="x"
            turno=true
        }
        box.disabled=true;
        count++

let isWinner = checkWinner()

        if(count==9&&!isWinner){
            gameDraw()
        }
    })
});

let gameDraw = () => {
    msg.innerText = "Game is a draw"
    msgContainer.classList.remove("hide");
    disabledBox();
}

let disabledBox=()=>{
    for(let box of boxes){
            box.disabled = true;
    }
}

let enableBoxes = () => {
for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
}
};

const showWinner = (winner) => {
msg.innerText = `Congratulations, Winner is ${winner}`;
msgContainer.classList.remove("hide");
disabledBox();
};

const checkWinner = () => {
for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
    if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        return true;
    }
    }
}
};

newGame.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);