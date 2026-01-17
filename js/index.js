let reduceBtn = document.querySelector("#reduce");
let increaseBtn = document.querySelector("#increase");
let charsDisplay = document.querySelector('#chars')
let copyBtn = document.querySelector('#copy');
let refreshBtn = document.querySelector('#refresh');
let passwordDisplay = document.querySelector('#password');
let chars_length = 16;
let capitalBox = document.querySelector('#capital');
let symbolsBox = document.querySelector('#symbols');
let digitsBox = document.querySelector('#digits');
let passStatusInfo = document.querySelector('#pass-status-info');
let passStatusEl = document.querySelector('#pass-status');

      let chars = 'abcdefghijklmnopqrstuvwxyz'
      let upper_chars = chars.toUpperCase();
      let symbols = '!@#$%^&*()_+{}[];:<>?,./|'
      let numbers = '0123456789'

      let point_of_safety = 0;

      const updatePasswordStatus = () => {  
         console.log(point_of_safety);
         if(point_of_safety <= 10){
            passStatusInfo.innerHTML = 'Weak';
           passStatusEl.style.color = 'orangered';
         } else if(point_of_safety <15){
            passStatusInfo.innerHTML = 'Medium';
           passStatusEl.style.color = 'orange';
         } else {
            passStatusInfo.innerHTML = 'Strong';
             passStatusEl.style.color = 'white';
         }
       }

function handleReduce() {
   if(chars_length == 0){
      return;
   }
   chars_length--;
   point_of_safety--;
   charsDisplay.innerHTML = chars_length;
}

function handleIncrease () {
    if(chars_length == 20){
      return;
   }
   chars_length++;
   point_of_safety++;
   charsDisplay.innerHTML = chars_length;
   
}

increaseBtn.onclick = () => {
   handleIncrease()
}


 reduceBtn.onclick = () => {
    handleReduce()
 }



const generatePassword = () => {

   let newPassword = '';
   let availableChars = chars;

   if(digitsBox.checked){
      availableChars += numbers;
      point_of_safety += 3;
   }

   if(symbolsBox.checked){
      availableChars += symbols;
      point_of_safety += 3;
   }
   
   if(capitalBox.checked){
      availableChars += upper_chars;
      point_of_safety += 3;
   }

  
   


point_of_safety = chars_length;
updatePasswordStatus();


   for(let i = 0; i < chars_length ; i++){
      let random = Math.floor(Math.random() * availableChars.length);
         newPassword += availableChars[random];
      }
      passwordDisplay.innerHTML = newPassword;

   }

const copytoClipboard = (password) => {
   navigator.clipboard.writeText(password);
   alert('Пароль скопирован в буфер обмена!');
  }

refreshBtn.onclick = () => {
     generatePassword();
 }

copyBtn.onclick = () => {
    copytoClipboard (passwordDisplay.innerHTML);
}








// innerHTML не только записывает информацию но и читает ее



   




// function jump(){

//     console.log('Рауль прыгнул!!')
//     console.log('Рауль поел!!')
//     console.log('Рауль поспал ')
// }


// jump(); 
// jump(); 
// jump(); 

// number
//  getNumber - CamelCase
//  number_length - snake_case
