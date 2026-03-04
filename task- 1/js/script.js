const inputRed = document.querySelector("[value='red']");

const inputWhite = document.querySelector("[value='white']");

const inputGreen = document.querySelector("[value='green']");

const changeBackground = function (event) {
  console.log(event);

  const body = document.querySelector("body");
  const color = event.target.value;
  console.log(color);

  body.style.backgroundColor = color;
};

inputRed.addEventListener("change", changeBackground);
inputWhite.addEventListener("change", changeBackground);
inputGreen.addEventListener("change", changeBackground);
