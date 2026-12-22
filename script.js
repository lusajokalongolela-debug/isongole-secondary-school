const formUrl = "https://script.google.com/macros/s/AKfycbzFgfbcz-vXnJS7imt427XN6GSbVwVaA-nrHCl6Fj9d76AqHUB2vRcagdXmvOwe3oMW/exec";

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open");
  });
}

const inquiryForm = document.getElementById("inquiry-form");
const formStatus = document.getElementById("form-status");

if (inquiryForm) {
  inquiryForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitBtn = inquiryForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    if (formStatus) formStatus.textContent = "Inatuma...";

    const formData = new FormData(inquiryForm);
    const body = new URLSearchParams(formData);

    try {
      await fetch(formUrl, {
        method: "POST",
        mode: "no-cors",
        body
      });

      inquiryForm.reset();
      if (formStatus) {
        formStatus.textContent = "Asante! Ujumbe wako umepokelewa.";
      }
    } catch (err) {
      if (formStatus) {
        formStatus.textContent = "Imeshindwa kutuma. Jaribu tena.";
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}