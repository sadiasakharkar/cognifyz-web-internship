const button = document.getElementById("colorButton");
const colors = ["#00b894", "#e17055", "#0984e3", "#6c5ce7", "#fd79a8"];
let current = 0;

button.addEventListener("click", () => {
  current = (current + 1) % colors.length;
  button.style.backgroundColor = colors[current];
});
