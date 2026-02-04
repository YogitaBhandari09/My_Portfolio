// ===== Helpers =====
const $ = (id) => document.getElementById(id);

// Elements
const themeToggle = $("themeToggle");
const menuBtn = $("menuBtn");
const navLinks = $("navLinks");
const year = document.querySelector("#year");
const toast = $("toast");
const contactForm = $("contactForm");
const scrollBar = $("scrollBar");
const cursorGlow = $("cursorGlow");

// Typing
const typingText = $("typingText");


// ===== Year =====
year.textContent = new Date().getFullYear();

// ===== Theme =====
function setTheme(mode) {
  if (mode === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "Dark";
    themeToggle.setAttribute("aria-pressed", "true");
  } else {
    document.body.classList.remove("light");
    themeToggle.textContent = "Light";
    themeToggle.setAttribute("aria-pressed", "false");
  }
  localStorage.setItem("theme", mode);
}

setTheme(localStorage.getItem("theme") || "dark");

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light");
  setTheme(isLight ? "dark" : "light");
});

// ===== Menu =====
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ===== Reveal =====
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));

// ===== Active link =====
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) current = section.getAttribute("id");
  });

  navItems.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) a.classList.add("active");
  });
});

// ===== Scroll progress =====
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  scrollBar.style.width = `${progress}%`;
});

// ===== Cursor Glow =====
window.addEventListener("mousemove", (e) => {
  cursorGlow.style.opacity = "1";
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

window.addEventListener("mouseout", () => {
  cursorGlow.style.opacity = "0";
});

// ===== Toast =====
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

// ===== Contact =====
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = $("name").value.trim();
  const email = $("email").value.trim();
  const message = $("message").value.trim();

  if (!name || !email || !message) {
    showToast("Please fill all fields.");
    return;
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    showToast("Enter a valid email.");
    return;
  }

  contactForm.reset();
  showToast("Message sent successfully.");
});

// ===== Typing =====
const typingLines = [
  "ML student focused on fundamentals",
  "MNNIT Allahabad | 4th semester",
  "Building clean demos and evaluations",
];

let lineIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const currentLine = typingLines[lineIndex];

  if (!isDeleting) {
    typingText.textContent = currentLine.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentLine.length) {
      isDeleting = true;
      setTimeout(typeLoop, 900);
      return;
    }
  } else {
    typingText.textContent = currentLine.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      lineIndex = (lineIndex + 1) % typingLines.length;
    }
  }

  setTimeout(typeLoop, isDeleting ? 45 : 70);
}

typeLoop();

// ===== Magnetic Buttons =====
const magneticElements = document.querySelectorAll(".magnetic");

magneticElements.forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    el.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px) translateY(-2px)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "translate(0px, 0px)";
  });
});

// ===== 3D cards (CSS-driven) =====
