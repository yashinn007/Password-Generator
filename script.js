const inputSlider = document.querySelector("#inputSlider");
const sliderValue = document.querySelector("#sliderValue");
const passBox = document.querySelector("#passBox");
const lowerCase = document.querySelector("#lowerCase");
const upperCase = document.querySelector("#upperCase");
const numbers = document.querySelector("#numbers");
const symbols = document.querySelector("#symbols");
const genBtn = document.querySelector("#genBtn");
let copyIcon = document.querySelector("#copyIcon");
let checkIcon = document.querySelector("#checkIcon");

// showing slider value
sliderValue.textContent = inputSlider.value;
inputSlider.addEventListener("input", ()=>{
    sliderValue.textContent = inputSlider.value;
});

genBtn.addEventListener("click", ()=>{
   passBox.value = randomPass();
   checkIcon.style.display = "none";
   copyIcon.style.display = "block";
});  



const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz"
const allNumbers = "0123456789";
const allSymbols = "~@#$%&*-+="
// generate random password
function randomPass(){
   let getPassword = "";
   let allChar = "";

   allChar += lowerCase.checked ? lowerChars : ""; 
   allChar += upperCase.checked ? upperChars : ""; 
   allChar += numbers.checked ? allNumbers : ""; 
   allChar += symbols.checked ? allSymbols : ""; 




    let i = 1;
    while(i <= inputSlider.value){
    getPassword += allChar.charAt(Math.floor(Math.random()* allChar.length));
    i++;
    }
   return getPassword;
};


// password copy
  copyIcon.addEventListener("click", ()=>{
  navigator.clipboard.writeText(passBox.value);


         copyIcon.style.display = "none";
         checkIcon.style.display = "block";

  });