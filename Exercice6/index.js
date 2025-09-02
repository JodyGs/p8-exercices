function appendToDisplay(value) {
  const display = document.getElementById("display");
  display.value += value;
}

function clearDisplay() {
  const display = document.getElementById("display");
  display.value = "";
}

function calculateResult() {
  const display = document.getElementById("display");
  try {
    const result = eval(display.value);

    if (isNaN(result) || !isFinite(result)) {
      display.value = "Erreur";
    } else {
      display.value = result;
    }
  } catch (error) {
    display.value = "Erreur";
  }
}
