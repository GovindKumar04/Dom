const form = document.querySelector("form");
const refresh = document.querySelectorAll('button')[1];
let num = Math.floor(Math.random() * 50) + 1;
console.log(num);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = parseInt(document.querySelector("input").value);
  const instruction = document.querySelector(".instruction");
if(input==num){
    instruction.innerText = "hooorah";
    ref()
}
  else if (input < num) {
    instruction.innerText = "the guess is low";
  } else {
    instruction.innerText = "the guess is high";
  }
  document.querySelector('input').value = '';

});

function ref(){
    refresh.addEventListener('click',()=>{
    num = Math.floor(Math.random() * 50) + 1;
    console.log(num);
})
}

