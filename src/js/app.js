// Підключення функціоналу "Чортоги Фрілансера"
import {
  addTouchAttr,
  addLoadedAttr,
  isMobile,
  FLS,
} from "@js/common/functions.js";
// >-------------------------
const contactPopup = document.querySelector('[data-fls-popup="contact"]');
if (contactPopup) {
  const form = contactPopup.querySelector(".contacts");
  document.addEventListener("afterPopupClose", (e) => {
    if (e.detail.popup.targetOpen.element !== contactPopup) return;
    form.classList.remove("contacts--submitted");
    form.reset();
  });
  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    const submitButton = this.querySelector('[type="submit"]');
    const name = this.querySelector('[name="name"]').value.trim();
    const messenger = this.querySelector('[name="messenger"]').value.trim();
    const contact = this.querySelector('[name="contact"]').value.trim();
    const website = this.querySelector('[name="website"]').value.trim();
    if (!name || !messenger || !contact) {
      alert("Please fill in all fields");
      return;
    }
    if (name.length < 2) {
      alert("Please enter a valid name");
      return;
    }
    if (contact.length < 3) {
      alert("Please enter a valid contact");
      return;
    }
    submitButton.disabled = true;
    try {
      const response = await fetch("/.netlify/functions/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          messenger,
          contact,
          website,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.message || "Server error");
      }
      this.reset();
      this.classList.add("contacts--submitted");
    } catch (error) {
      console.error(error);
      alert("Failed to send. Please try again later.");
    } finally {
      submitButton.disabled = false;
    }
  });
}