/*let Allimg=document.querySelectorAll('.image-container img')
let userchoice;
let compchoice;
let userscore=0;
let compscore=0;
function compChoicefunc(){
    let arr=["rock","paper","scissor"];
    let indexarr=Math.floor(Math.random()*3)
    compchoice=arr[indexarr]
    return compchoice
}
function game(uchoice){
    compchoice=compChoicefunc();
    document.getElementById('displaypara').innerHTML=`User selected: ${uchoice} and Computer Selected ${compchoice}`
    if(compchoice===userchoice){
    btn.innerHTML="Game Draw";
    Round--;
    }
    else if(compchoice==='rock' && userchoice==='scissor'){
        btn.innerHTML="computer won";
        compscore++;
        compscore.innerHTML=compscore;
        Round--;
    }
    else if(compchoice==='scissor' && userchoice==='rock'){
        btn.innerHTML="User won";
        userscore++;
        userscore.innerHTML=userscore;;
        Round--;
    }
    else if(compchoice==='paper' && userchoice==='rock'){
        btn.innerHTML="comp won";
        compscore++;
        compscore.innerHTML=compscore;
        Round--;
    }
    else if(compchoice==='rock' && userchoice==='paper'){
        btn.innerHTML="User won";
        userscore++;
        userscore.innerHTML=userscore;
        Round--;
    }
    else if(compchoice==='scissor' && userchoice==='paper'){
        btn.innerHTML="Comp won";
        compscore++;
        compscore.innerHTML=compscore;
        Round--;
    }
    else if(compchoice==='paper' && userchoice==='scissor'){
        btn.innerHTML="user won";
        userscore++;
        userscore.innerHTML=userscore;
        Round--;
    }
    else{
        btn.innerHTML="Invalid";
    }
}
Allimg.forEach((i)=>{
    i.addEventListener('click',()=>{
        userchoice=i.id
        game(userchoice)
    })
})*/
let Allimg = document.querySelectorAll('.image-container img');
let userchoice;
let compchoice;
let userscore = 0;
let compscore = 0;

// ✅ get DOM elements for updating scores & result
let userScoreSpan = document.getElementById("userscore");   // span for user score
let compScoreSpan = document.getElementById("compscore");   // span for computer score
let btn = document.getElementById("btn");                   // result button

function compChoicefunc() {
    let arr = ["rock", "paper", "scissor"];
    let indexarr = Math.floor(Math.random() * 3);
    compchoice = arr[indexarr];
    return compchoice;
}

function game(uchoice) {
    compchoice = compChoicefunc();
    document.getElementById('displaypara').innerHTML =
        `User selected: ${uchoice} and Computer Selected: ${compchoice}`;

    if (compchoice === userchoice) {
        btn.innerHTML = "Game Draw";
    }
    else if (compchoice === 'rock' && userchoice === 'scissor') {
        btn.innerHTML = "Computer won";
        compscore++;  
        compScoreSpan.innerHTML = compscore;   // ✅ update computer score
    }
    else if (compchoice === 'scissor' && userchoice === 'rock') {
        btn.innerHTML = "User won";
        userscore++;  
        userScoreSpan.innerHTML = userscore;   // ✅ update user score
    }
    else if (compchoice === 'paper' && userchoice === 'rock') {
        btn.innerHTML = "Computer won";
        compscore++;
        compScoreSpan.innerHTML = compscore;   // ✅ update computer score
    }
    else if (compchoice === 'rock' && userchoice === 'paper') {
        btn.innerHTML = "User won";
        userscore++;
        userScoreSpan.innerHTML = userscore;   // ✅ update user score
    }
    else if (compchoice === 'scissor' && userchoice === 'paper') {
        btn.innerHTML = "Computer won";
        compscore++;
        compScoreSpan.innerHTML = compscore;   // ✅ update computer score
    }
    else if (compchoice === 'paper' && userchoice === 'scissor') {
        btn.innerHTML = "User won";
        userscore++;
        userScoreSpan.innerHTML = userscore;   // ✅ update user score
    }
    else {
        btn.innerHTML = "Invalid";
    }
}

// ✅ add event listeners
Allimg.forEach((i) => {
    i.addEventListener('click', () => {
        userchoice = i.id;
        game(userchoice);
    });
});
