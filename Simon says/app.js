let gameSeq=[];
let userSeq=[];

let started = false;
let level=0;
let btns=["yellow","red","green","purple"];
let h2=document.querySelector("h2");


document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;
        levelup();
    }
    
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}


function levelup(){
    userSeq = []; 
    level++;
    h2.innerText=`Level ${level}`;
    
    let randidx=Math.floor(Math.random()*btns.length);
    let randColor=btns[randidx];
    let randbtn=document.querySelector(`.${randColor}`);
    // console.log(randidx);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randbtn);

}


function checkAnswer(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length===gameSeq.length){
            setTimeout(levelup,1000);
        }
    }else{
            h2.innerHTML=`Game over! your score is <b>${level}</b> <br>press any key to start.`;
            document.querySelector("body").style.backgroundColor = "red";
            setTimeout(() => {
                document.querySelector("body").style.backgroundColor = "white";
            }, 150);

            reset();
    }
}


function btnPress(){
    console.log(this);
    let btn=this;
    userFlash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(userSeq);
    checkAnswer(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset() {
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}