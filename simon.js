let gameSeq=[];
let userSeq=[];
let color=["yellow", "red", "green", "blue"];

let started=false;
let level=0;

let para=document.querySelector(".levelup");

//start game
document.addEventListener("keypress", function(){
  if(started==false){
    //console.log("game is started");
    started=true;
    levelup();
  }
});

function gameflash(btn){
  btn.classList.add("flash");
  setTimeout(function(){
    btn.classList.remove("flash");
  }, 250);
};

function userflash(btn){
  btn.classList.add("userflash");
  setTimeout(function(){
    btn.classList.remove("userflash");
  }, 250);
};



function levelup(){
  userSeq=[];//reset
  level++;
  para.innerText=`Level ${level}`;

  let randomidx=Math.floor(Math.random()*3);
  let randomcolor=color[randomidx];
  let randombtn=document.querySelector(`.${randomcolor}`);
  gameSeq.push(randomcolor);
  gameflash(randombtn);
  
}

function userpress(){
  let btn=this;
  userflash(btn);
  let usercolor=btn.getAttribute("id");
  userSeq.push(usercolor);
  checkAns(userSeq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
for(btns of allbtns){
  btns.addEventListener("click", userpress);
}

function checkAns(idx){
  //checking same color 
  if(userSeq[idx]===gameSeq[idx]){
    //after each level it will wait 1 sec and calls levelup function 
    if(userSeq.length==gameSeq.length){
      setTimeout(levelup, 1000);

    }
  }else{
    para.innerHTML=`Game over! Your score was <b>${level}</b><br>Press any key to start`;
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
      document.querySelector("body").style.backgroundColor="#011F3F";
    }, 150);
    reset();
  }
}

function reset(){
  level=0;
  started=false;
  userSeq=[];
  gameSeq=[];
}
