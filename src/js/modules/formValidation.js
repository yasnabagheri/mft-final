import $ from "jquery";
import { addUser } from "./usersApi.js";

function isValidUsername(username) {
  return username.trim().length >= 3;
}

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email.trim());
}

function isValidPassword(password) {
  const hasEnoughLength = password.length >= 6;
  const hasNumber = /[0-9]/.test(password);
  return hasEnoughLength && hasNumber;
}

function isPasswordMatch(password, confirmPassword) {
  return (
    password !== "" && confirmPassword !== "" && password === confirmPassword
  );
}

// Updating Validation State
function updateValidationState(element, isValid) {
  if (isValid) {
    element.css({
      "border-color": "#39FF14",
      "box-shadow":
        "0 0 0 2px rgba(57, 255, 20, 0.35), 0 0 15px rgba(57, 255, 20, 0.7)",
    });
  } else {
    element.css({
      "border-color": "#FF1744",
      "box-shadow":
        "0 0 0 2px rgba(255, 23, 68, 0.35), 0 0 15px rgba(255, 23, 68, 0.7)",
    });
  }
}

// Validating Form
function validateForm(event, data) {
  let isValid = true;

  if (!isValidUsername(data.username)) {
    $("#username-feedback")
      .text("Username must be at least 3 characters long.")
      .removeClass("hidden");
    isValid = false;
  } else {
    $("#username-feedback").text("").addClass("hidden");
  }

  if (!isValidEmail(data.email)) {
    $("#email-feedback")
      .text("Please enter a valid email address.")
      .removeClass("hidden");
    isValid = false;
  } else {
    $("#email-feedback").text("").addClass("hidden");
  }

  if (!isValidPassword(data.password)) {
    $("#password-feedback")
      .text(
        "Password must be at least 6 characters long and include at least one number.",
      )
      .removeClass("hidden");
    isValid = false;
  } else {
    $("#password-feedback").text("").addClass("hidden");
  }

  if (!isPasswordMatch(data.password, data.confirmPassword)) {
    $("#confirm-password-feedback")
      .text("Passwords do not match.")
      .removeClass("hidden");
    isValid = false;
  } else {
    $("#confirm-password-feedback").text("").addClass("hidden");
  }

  if (!isValid) event.preventDefault();

  return isValid;

  console.log(data);
  event.preventDefault();
}

// Enabling Validation Feedback
function enableValidationFeedback(formElement) {
  const usernameInput = formElement.find("#username");
  const emailInput = formElement.find("#email");
  const passwordInput = formElement.find("#password");
  const confirmPasswordInput = formElement.find("#confirm-password");

  usernameInput.blur(function () {
    const username = $(this).val();
    updateValidationState($(this), isValidUsername(username));
  });

  emailInput.blur(function () {
    const email = $(this).val();
    updateValidationState($(this), isValidEmail(email));
  });

  passwordInput.blur(function () {
    const password = $(this).val();
    updateValidationState($(this), isValidPassword(password));
  });

  confirmPasswordInput.blur(function () {
    const password = $("#password").val();
    const confirmPassword = $(this).val();

    updateValidationState($(this), isPasswordMatch(password, confirmPassword));
  });
}

enableValidationFeedback($("#signup-form"));

$("#signup-form").on("submit", function (event) {
  event.preventDefault();

  const username = $("#username").val();
  const email = $("#email").val();
  const password = $("#password").val();
  const confirmPassword = $("#confirm-password").val();

  const data = {
    username,
    email,
    password,
    confirmPassword,
  };

  const isValid = validateForm(event, data);

  if (isValid) {
    const userData = {
      username,
      email,
      password,
    };

    addUser(userData);
  }
});
