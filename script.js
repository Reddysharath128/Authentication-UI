
const formTitle = document.getElementById("form-title");
const nameField = document.getElementById("name-field");
const toggleLink = document.getElementById("toggle-link");
const forgotText = document.getElementById("forgot-text");
const form = document.getElementById("auth-form");

let isLogin = true;

// Toggle Login / Signup
toggleLink.addEventListener("click", () => {
  isLogin = !isLogin;

  if (isLogin) {
    formTitle.textContent = "Login";
    toggleLink.textContent = "Sign Up";
    nameField.style.display = "none";
    forgotText.style.display = "block";
    document.querySelector(".toggle-text").childNodes[0].textContent =
      "Don't have an account? ";
    document.getElementById("submit-btn").textContent = "Login";
  } else {
    formTitle.textContent = "Sign Up";
    toggleLink.textContent = "Login";
    nameField.style.display = "block";
    forgotText.style.display = "none";
    document.querySelector(".toggle-text").childNodes[0].textContent =
      "Already have an account? ";
    document.getElementById("submit-btn").textContent = "Sign Up";
  }
});

// Fake submit handler
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please fill all required fields");
    return;
  }

  if (isLogin) {
    alert("Login successful (demo)");
  } else {
    const name = document.getElementById("name").value;
    if (!name) {
      alert("Please enter your name");
      return;
    }
    alert("Signup successful (demo)");
  }

  form.reset();
});