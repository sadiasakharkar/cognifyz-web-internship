function calculate() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById("result").textContent =
      "Please enter valid numbers!";
    return;
  }

  const sum = n1 + n2;
  document.getElementById("result").textContent = `Result: ${sum}`;
}
