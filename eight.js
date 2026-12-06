// let btn1=document.querySelector("#btn1");
// btn1.onclick=(event)=>{
//     console.log(event);
//     console.log(event.type);
//     console.log(event.target);
//     console.log(event.clientX, event.clientY);
//     console.log("Button was clicked");
//     let a=25;
//     a++;
//     console.log(a); //26
// }
// let div=document.querySelector("div");
// div.onmouseover=()=>{
// console.log("Your are inside div");
// }

// btn3=document.querySelector('#btn3');
// btn3.addEventListener("click",function(){
//     console.log('button was clicked 1');
// });

// btn3.addEventListener("click",()=>{
//     console.log('button was clicked 2');
// })

//  let handler=()=>{
//     console.log('button was clicked 3');
// }

// btn3.addEventListener('click',handler);

// btn3.removeEventListener('click',handler);
// let input = document.querySelector("#name");

// input.addEventListener("keydown", function(event) {
//     console.log("Key pressed:", event.key);
// });
//    input.addEventListener("input", function(event) {
//     console.log(event.target.value);
// });

// let city = document.querySelector("#city");

// city.addEventListener("change", function(event) {
//     console.log(event.target.value);
// });
let input = document.querySelector("#name");
input.addEventListener("focus", function() {
    input.style.backgroundColor = "lightblue";
    console.log("Input is focused");
});

input.addEventListener("blur", function() {
    input.style.backgroundColor = "lightgreen";
    console.log("Input lost focus");
});

// // Practie Question
// let modeBtn=document.querySelector('#mode');
// let currentMode="light";

// modeBtn.addEventListener('click',()=>{
//     if(currentMode==="light"){
//         currentMode="dark";
//         document.querySelector("body").style.backgroundColor='black';

//     }else{
//         currentMode="light";
//         document.querySelector("body").style.backgroundColor='white';
//     }
//     console.log(currentMode);
// })