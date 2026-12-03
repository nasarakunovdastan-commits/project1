const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "Спасибо! Ваша заявка успешно заполнена.";

  contactForm.reset();
});
