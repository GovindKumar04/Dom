const input = document.querySelectorAll("input");
const submitButton = document.querySelector("button");

submitButton.addEventListener("click", (e) => {
  e.preventDefault();
  const height = Number(input[0].value);
  const weight = Number(input[1].value);
  const bmi = Math.floor(weight / (height / 100) ** 2);
  console.log(bmi);
  const result = document.querySelector(".result");
  while (result.children.length !== 0) {
    result.removeChild(result.children[0]);
}
  const div = document.createElement("div");
  if (bmi < 18.5) {
    div.appendChild(
      document.createTextNode(`You bmi index is ${bmi} and you are underweight`)
    );
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    div.appendChild(
      document.createTextNode(`You bmi index is ${bmi} and you are normal`)
    );
  } else if (bmi >= 25 && bmi <= 29.9) {
    div.appendChild(
      document.createTextNode(`You bmi index is ${bmi} and you are overweight`)
    );
  } else {
    div.appendChild(
      document.createTextNode(`You bmi index is ${bmi} and you are obese`)
    );
  }

  result.appendChild(div);
  input[0].value = "";
  input[1].value = "";
});
