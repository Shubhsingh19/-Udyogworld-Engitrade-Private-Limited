document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Auto-select machine in quote form when "Get Best Quote" is clicked
  const quoteButtons = document.querySelectorAll(".quote-trigger");
  const machineSelect = document.getElementById("machineSelect");
  const quoteSection = document.getElementById("quote-section");

  quoteButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedMachine = button.getAttribute("data-machine");
      if (machineSelect && selectedMachine) {
        machineSelect.value = selectedMachine;
      }
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Handle Quote Form Submission
  const quoteForm = document.getElementById("quoteForm");
  const formStatus = document.getElementById("formStatus");

  if (quoteForm && formStatus) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("buyerName").value.trim();
      const machine = machineSelect.value;

      formStatus.textContent = `Thank you, ${name}. Your inquiry for ${machine} has been recorded. Our team in Patna will contact you shortly.`;
      quoteForm.reset();
    });
  }
});