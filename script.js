let gameSeq = [];
let userSeq = [];
let Highscore = 0;

let btns = ["green","red","blue","purple"];
let allbtn = document.querySelectorAll(".box");
console.log(allbtn);

let start = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(start == false){
        console.log("Game started!");
    }
    start = true;
    levelUp();
})

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText = `Level ${level}`;
    let index = Math.floor(Math.random() * 3);
    let color = btns[index];
    let randbtn = document.querySelector(`.${color}`);
    gameFlash(randbtn);
    gameSeq.push(color);
    console.log(gameSeq);

}

function gameFlash(btn){
    btn.classList.add("gameFlash");
    setTimeout(function(){
        btn.classList.remove("gameFlash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}

for(btn of allbtn){
    btn.addEventListener("click",btnPress);
}

function btnPress(){
    let btn = this;
    userFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
   
    checkSeq(userSeq.length-1);

}

function checkSeq(idx){
    if(gameSeq[idx] == userSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,2000);
        }
    }else{
        if(Highscore < level){
            Highscore = level;
        }

        h2.innerHTML = `Game Over! Press any key to start.<br>Your score:${level}<br>High score:${Highscore}`;

        reset();
    }
}

function reset(){
    start = false;
    userSeq=[];
    gameSeq=[];
    level = 0;
}
