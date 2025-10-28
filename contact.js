document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const subjectError = document.getElementById("subjectError");
  const messageError = document.getElementById("messageError");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let isValid = true;

    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      nameInput.classList.add("border-red-500");
      isValid = false;
    } else {
      nameError.classList.add("hidden");
      nameInput.classList.remove("border-red-500");
    }

    if (emailInput.value.trim() === "") {
      emailError.classList.remove("hidden");
      emailInput.classList.add("border-red-500");
      isValid = false;
    } else {
      emailError.classList.add("hidden");
      emailInput.classList.remove("border-red-500");
    }

    if (subjectInput.value.trim() === "") {
      subjectError.classList.remove("hidden");
      subjectInput.classList.add("border-red-500");
      isValid = false;
    } else {
      subjectError.classList.add("hidden");
      subjectInput.classList.remove("border-red-500");
    }

    if (messageInput.value.trim().length < 10) {
      messageError.classList.remove("hidden");
      messageInput.classList.add("border-red-500");
      isValid = false;
    } else {
      messageError.classList.add("hidden");
      messageInput.classList.remove("border-red-500");
    }

    if (isValid) {
      alert("Form submitted successfully!");
      contactForm.reset();
    }
  });

  const inputs = [nameInput, emailInput, subjectInput, messageInput];
  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      if (input.classList.contains("border-red-500")) {
        input.classList.remove("border-red-500");

        document.getElementById(`${input.id}Error`).classList.add("hidden");
      }
    });
  });
});
