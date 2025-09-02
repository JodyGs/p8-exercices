document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("myButton");

  const messagePara = document.createElement("p");
  document.body.appendChild(messagePara);

  button.addEventListener("click", () => {
    messagePara.textContent = "Bonjour, vous avez cliqué sur le bouton !";
  });
});
