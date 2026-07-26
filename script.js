document.addEventListener("DOMContentLoaded", function () {
    emailjs.init("GvsqvTahvG3A6_CT9");

  const contactForm = document.querySelector("#contact-form");
  const successAlert = document.querySelector("#success-alert");
  const submitBtn = document.querySelector("#submit-btn");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      submitBtn.disabled = true;
      submitBtn.innerText = "Sending...";

      emailjs.sendForm("service_ggfdj7c", "template_ui6xxhn", this)
        .then(function () {
          contactForm.classList.add("d-none");
          successAlert.classList.remove("d-none");
        }, function (error) {
          alert("Oops! Something went wrong. Please try again.");
          console.log("EmailJS Error:", error);
          submitBtn.disabled = false;
          submitBtn.innerText = "Send Message";
        });
    });
  }
});
