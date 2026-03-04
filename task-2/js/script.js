const input = document.getElementById("name-input");
const span = document.getElementById("name-output");

input.addEventListener("change", (event) => {
  if (input.value === "") {
    return (span.textContent = "незнайомець");
  }
  span.textContent = input.value;
});

//? 2

const validationInput = document.getElementById("validation-input");

console.log(validationInput);

validationInput.addEventListener("blur", (event) => {
  const nededLength = validationInput.dataset.length;
  const value = validationInput.value;

  if (value.length < nededLength) {
    console.log("invalid");

    validationInput.classList.remove("valud");
    validationInput.classList.add("invalid");
  }
  if (value.length >= nededLength) {
    console.log("valid");

    validationInput.classList.remove("invalid");
    validationInput.classList.add("valid");
  }
});
