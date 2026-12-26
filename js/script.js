// Contact form validation and setup guidance.
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const status = document.getElementById("formStatus");
    status.textContent = "Your details are valid. To enable message delivery, connect a Formspree endpoint in the form action attribute.";
    status.classList.add("form-note-highlight");
  });
});
