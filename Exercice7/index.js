function convertToBinary() {
  const decimalInput = document.getElementById("decimalInput").value;
  const binaryResult = document.getElementById("binaryResult");

  const number = parseInt(decimalInput, 10);

  if (isNaN(number)) {
    binaryResult.textContent = "Veuillez entrer un nombre valide.";
    return;
  }

   const binary = number.toString(2);

   binaryResult.textContent = `Représentation binaire : ${binary}`;
}
