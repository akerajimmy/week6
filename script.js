// 🎉 Part 1: Event Handling
document.getElementById("clickBtn").addEventListener("click", function() {
  document.getElementById("message").textContent = "Button clicked! 🚀";
});

// 🎮 Part 2: Interactive Elements
// Light/Dark Mode Toggle
const toggleBtn = document.getElementById("toggleMode");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Counter Game
let count = 0;
const counterDisplay = document.getElementById("counter");

document.getElementById("increase").addEventListener("click", () => {
  count++;
  counterDisplay.textContent = count;
});

document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  counterDisplay.textContent = count;
});

// 📋✅ Part 3: Form Validation
const form = document.getElementById("signupForm");
const feedback = document.getElementById("formFeedback");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // Stop form from submitting

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Validation checks
  if (name === "" || email === "" || password === "") {
    feedback.textContent = "⚠️ All fields are required!";
    feedback.style.color = "red";
    return;
  }

  // Email regex validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    feedback.textContent = "⚠️ Enter a valid email address!";
    feedback.style.color = "red";
    return;
  }

  if (password.length < 6) {
    feedback.textContent = "⚠️ Password must be at least 6 characters!";
    feedback.style.color = "red";
    return;
  }

  // Success
  feedback.textContent = "✅ Form submitted successfully!";
  feedback.style.color = "green";

  // (Optional) Clear form
  form.reset();
});
