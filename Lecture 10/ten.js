let userScore=0;
let compScore=0;
const choices=document.querySelectorAll('.choice');
const msg=document.querySelector('#msg');
const user_score=document.querySelector('#user-score');
const comp_score=document.querySelector('#comp-score');


const genCompChoice=()=>{
   let  option=['rock','paper','scissors'];
   const randIdx=Math.floor(Math.random()*3);
   return option[randIdx];
}
const gameDraw=()=>{
    msg.innerText="Game was draw. Play again.";
    msg.style.backgroundColor="#081b31";
}
const playGame=(userChoice)=>{
    let compChoice=genCompChoice();
    if(userChoice===compChoice){
      gameDraw();
    }else{
        // let userWin=true;
        if(userChoice==='rock' && compChoice==='paper'){
            msg.innerText=`You lost. ${compChoice} beats your ${userChoice}`;
            msg.style.backgroundColor="red";
              compScore++;
            comp_score.innerText=compScore;
          
        }else if(userChoice==='rock' && compChoice==='scissors'){
           msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`;
           msg.style.backgroundColor="blue";
             userScore++;
            user_score.innerText=userScore;

        }else if(userChoice==='paper' && compChoice==="rock"){
           msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`
            msg.style.backgroundColor="blue";
              userScore++;
            user_score.innerText=userScore;

        }else if(userChoice==='paper' && compChoice==='scissors'){
            msg.innerText=`You lost. ${compChoice} beats your ${userChoice}`;
            msg.style.backgroundColor="red";
                 compScore++;
            comp_score.innerText=compScore;

        }else if(userChoice==='scissors' && compChoice==="rock"){
            msg.innerText=`You lost. ${compChoice} beats your ${userChoice}`;
            msg.style.backgroundColor="red";
                 compScore++;
            comp_score.innerText=compScore;

        }else{
            msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`
            msg.style.backgroundColor="blue";
              userScore++;
            user_score.innerText=userScore;
        }
    }
}
choices.forEach((choice)=>{
      choice.addEventListener('click',()=>{
        let userChoice=choice.getAttribute('id');        
        playGame(userChoice);
      });
});