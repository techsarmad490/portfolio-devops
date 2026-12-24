// Mobile navigation
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
}

menuButton.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
});

// Contact form: frontend validation only
const form = document.getElementById("contact-form");
const statusBox = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim();

    statusBox.hidden = false;

    if (name.length < 2 || message.length < 10) {
        statusBox.textContent = "Please enter a valid name and a message of at least 10 characters.";
        statusBox.classList.add("error");
        return;
    }

    statusBox.classList.remove("error");
    statusBox.textContent = "Your message is valid. This is a frontend demo, so no message was sent.";
});

// Display the current year automatically
document.getElementById("year").textContent = new Date().getFullYear();
