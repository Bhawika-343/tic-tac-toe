let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#setbtn");
let newbtn =document.querySelector("#newbtn");
let msgcontainer=document.querySelector(".msgcontainer");
let msg=document.querySelector("#msg");
let count=0;
let turn0=true;
let oWins = 0;
let xWins = 0;
let draws=0;

let oWinsEl = document.getElementById("o-wins");
let xWinsEl = document.getElementById("x-wins");
let drawsEl = document.getElementById("draws");

const win=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("click")
        if(turn0){
            box.innerText="0";
            turn0=false;
            box.classList.add("o")
        } else{
            box.innerText="X";
            turn0=true;
            box.classList.add("X")
        }
        box.disabled=true;
        count++;

        let isWinner=checkWinner();
        if(count===9 && !isWinner){
            gameDraw();
        }
        updateTurnIndicator(); 
    })
})

 const gameDraw=()=>{
    msg.innerText=`Game was a Draw`;
    msgcontainer.classList.remove("hide");
    document.getElementById("turn-indicator").classList.add("hide");
    disableboxes();
 }
 const disableboxes=()=>{
   for(let b of boxes){
    b.disabled=true;
   }
 }

  const enableboxes=()=>{
   for(let b of boxes){
    b.disabled=false;
    b.innerText="";
    b.classList.remove("o","X");
    b.style.backgroundColor="bisque";
    b.classList.remove("blink");
   }
 }
 
 const showWinner=(winner) =>{
   msg.innerText=`🎉Congratulations!,Winner is ${winner}`;
   msgcontainer.classList.remove("hide");
    document.getElementById("turn-indicator").classList.add("hide");
   disableboxes();
    if (winner === "0") {
        oWins++;
        oWinsEl.innerText = oWins;
    } else {
        xWins++;
        xWinsEl.innerText = xWins;
    }
 }

 const checkWinner= ()=>{
    for(let patterns of win){
    
        let pos1=boxes[patterns[0]].innerText;
        let pos2=boxes[patterns[1]].innerText;
        let pos3=boxes[patterns[2]].innerText;

        if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                console.log("winner",pos1);
                showWinner(pos1);
                boxes[patterns[0]].classList.add("blink");
                boxes[patterns[1]].classList.add("blink");
                boxes[patterns[2]].classList.add("blink");

                return true;
            }
        }
    }
    return false;
 }

 const resetgame=()=>{
    turn0=true;
    count=0;
    enableboxes();
    msgcontainer.classList.add("hide");
     updateTurnIndicator();
    document.getElementById("turn-indicator").style.display = "block";
 }
 const updateTurnIndicator = () => {
    const indicator = document.getElementById("turn-indicator");
    indicator.innerText = turn0 ? "O's Turn" : "X's Turn";
};


 newbtn.addEventListener("click",resetgame);
 resetbtn.addEventListener("click",resetgame);