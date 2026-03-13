let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-button");
let msggcontainer = document.querySelector(".msg-container");
let msgwin = document.querySelector("#messagewin");
let resetnew= document.querySelector("#reset-new");

let turn0 = true;

const winpatterns = [
    [0 , 1 , 2],
    [0 , 3 , 6],
    [0 , 4 , 8],
    [1 , 4 , 7],
    [2 , 5 , 8],
    [2 , 4 , 6],
    [3 , 4 , 5],
    [6 , 7 , 8]
];

boxes.forEach( (box) => {
    box.addEventListener("click" , () => {
     console.log("Box ki bhen fodi");
   
     if (turn0) {
       box.innerText = "O";
       turn0 = false;
     }
     else {
        box.innerText = "X";
        turn0 = true;
     }
     box.disabled = true;
     
     checkWinner();
    });
});

const showwinner = (winner) => {
  msgwin.innerText = `Congratulations, winner is ${winner}`;  
  msggcontainer.classList.remove("hide");
}


const checkWinner = () => {
    for ( let pattern of winpatterns ){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if ( pos1val != "" && pos2val != "" && pos3val != "" ){
            if(pos1val === pos2val && pos2val === pos3val){
                showwinner(pos1val);
            }
        }
    }
}
