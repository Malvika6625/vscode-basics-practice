// script.js - practicing JavaScript editing in VS Code
const button = document.getElementById("greetBtn");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.textContent = "Hello from VS Code! " + new Date().toLocaleTimeString();
});
