// Load balance from localStorage or use default
let balance = Number(localStorage.getItem("bankBalance"));
if (isNaN(balance) || balance <= 0) {
  balance = 1000;
}

const balanceDisplay = document.getElementById("balance-display");
const amountInput = document.getElementById("amount");
const depositBtn = document.getElementById("deposit-btn");
const withdrawBtn = document.getElementById("withdraw-btn");
const errorMessage = document.getElementById("error-message");
const form = document.getElementById("banking-form");

// Update balance UI + save to localStorage
function updateBalance() {
  balanceDisplay.textContent = `Balance: $${balance.toFixed(2)}`;
  localStorage.setItem("bankBalance", balance);
}

// Show error with custom message
function showError(message = "Invalid amount!") {
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}

// Hide error
function hideError() {
  errorMessage.style.display = "none";
}

// Validate amount
function validateAmount(amount) {
  return !isNaN(amount) && amount > 0;
}

// Initial balance render
updateBalance();

// Deposit
depositBtn.addEventListener("click", () => {
  const amount = parseFloat(amountInput.value);

  if (!validateAmount(amount)) {
    showError();
    return;
  }

  balance += amount;
  updateBalance();
  hideError();
  amountInput.value = "";
});

// Withdraw
withdrawBtn.addEventListener("click", () => {
  const amount = parseFloat(amountInput.value);

  if (!validateAmount(amount)) {
    showError();
    return;
  }

  if (amount > balance) {
    showError("Insufficient funds!");
    return;
  }

  balance -= amount;
  updateBalance();
  hideError();
  amountInput.value = "";
});

// Hide error when input becomes valid
amountInput.addEventListener("input", () => {
  const amount = parseFloat(amountInput.value);
  if (validateAmount(amount)) {
    hideError();
  }
});

// Prevent form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();
});
