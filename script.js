const bagContainer = document.getElementById("bagContainer");
const bagLogo = document.getElementById("bagLogo");
const closeBtn = document.getElementById("closeBtn");
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const messageBox = document.getElementById("messageBox");
const toast = document.getElementById("toast");

function openBag() {
  bagContainer.classList.add("open");
  window.setTimeout(() => emailInput.focus(), 450);
}
function closeBag() {
  bagContainer.classList.remove("open");
  messageBox.className = "message-box";
  messageBox.textContent = "";
  loginForm.reset();
}
function showMessage(message, success = false) {
  messageBox.textContent = message;
  messageBox.className = `message-box show${success ? " success" : ""}`;
}
bagLogo.addEventListener("click", openBag);
closeBtn.addEventListener("click", closeBag);

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  if (!email || !password) {
    showMessage("Please enter your email address and password.");
    return;
  }
  if (!emailInput.checkValidity()) {
    showMessage("Please enter a valid email address.");
    emailInput.focus();
    return;
  }
  if (password.length < 4) {
    showMessage("Password must contain at least 4 characters.");
    passwordInput.focus();
    return;
  }
  showMessage("Login details accepted in demo mode.", true);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && bagContainer.classList.contains("open")) closeBag();
});
