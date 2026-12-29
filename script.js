const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const themeButton = document.getElementById("themeButton");
const typingText = document.getElementById("typingText");
const year = document.getElementById("year");

// Open and close the mobile navigation menu.
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// Close the mobile menu after choosing a section.
navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  }
});

// The default theme is red and black. The button switches to a light theme
// and remembers the choice in the browser.
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
  themeButton.textContent = "🌙";
} else {
  themeButton.textContent = "☀️";
}

themeButton.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeButton.textContent = isLight ? "🌙" : "☀️";
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
});

// Typing effect for the hero section.
const roles = ["DSA & Coding", "Web Development", "HTML, CSS & JavaScript", "Building Projects"];
let roleIndex = 0;
let letterIndex = roles[0].length;
let isDeleting = true;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    letterIndex -= 1;
  } else {
    letterIndex += 1;
  }

  typingText.textContent = currentRole.slice(0, letterIndex);

  let delay = isDeleting ? 45 : 85;

  if (!isDeleting && letterIndex === currentRole.length) {
    delay = 1400;
    isDeleting = true;
  } else if (isDeleting && letterIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 300;
  }

  setTimeout(typeRole, delay);
}

setTimeout(typeRole, 1600);

// Reveal each section smoothly when it enters the screen.
const revealSections = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealSections.forEach((section) => observer.observe(section));

// Show the current year in the footer.
year.textContent = new Date().getFullYear();
