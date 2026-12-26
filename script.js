const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Website enquiry from " + data.get("name"));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
    "\n\nMessage:\n" + data.get("message")
  );
  // Replace this placeholder with your preferred business email.
  window.location.href = "mailto:YOUR_EMAIL@example.com?subject=" + subject + "&body=" + body;
  document.getElementById("formNote").textContent =
    "Your email application should open. Update YOUR_EMAIL@example.com in script.js with your business email.";
});
