const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const formUrl = "https://script.google.com/macros/s/AKfycbyJbM1_HCltg86fK_oEGqVU0JrQfSc1ANxW_rakMq-7jpfWfOZsZzzYrR_fNZps3ocS/exec";

// Open or close the mobile menu
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the mobile menu after clicking a link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Handle inquiry form submission to Google Sheets
const inquiryForm = document.querySelector("#inquiry-form") || document.querySelector("form");
const statusEl = document.querySelector("#form-status");

if (inquiryForm) {
  inquiryForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const body = new URLSearchParams(new FormData(inquiryForm));

    if (statusEl) statusEl.textContent = "Inatuma ujumbe...";

    try {
      await fetch(formUrl, {
        method: "POST",
        mode: "no-cors",
        body
      });

      if (statusEl) statusEl.textContent = "Asante! Ujumbe wako umepokelewa.";
      inquiryForm.reset();
    } catch (error) {
      if (statusEl) statusEl.textContent = "Imeshindikana kutuma. Jaribu tena.";
    }
  });
}