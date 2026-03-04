const rangeInput = document.getElementById("font-size-control");
const text = document.getElementById("text");

rangeInput.addEventListener("change", (event) => {
  text.style.fontSize = `${rangeInput.value}px`;
});
