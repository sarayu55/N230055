// 1. Time-based greeting in the hero section
const greetingEl = document.getElementById("greeting");
const hour = new Date().getHours();
let timeGreeting;

if (hour < 12) {
  timeGreeting = "Good Morning";
} else if (hour < 17) {
  timeGreeting = "Good Afternoon";
} else {
  timeGreeting = "Good Evening";
}

if (greetingEl) {
  greetingEl.textContent = `${timeGreeting}, I am SARAYU`;
}

// 2. Footer year inserted automatically
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 3. Dark and light theme toggle button
const themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "Light" : "Dark";
  });
}

// 4. Skills generated from a JavaScript array using a loop
const skills = ["HTML", "CSS", "JavaScript", "Git & GitHub", "Python", "SQL"];
const skillsContainer = document.getElementById("skillsContainer");

if (skillsContainer) {
  for (let i = 0; i < skills.length; i++) {
    const card = document.createElement("div");
    card.className = "skill-card";
    card.textContent = skills[i];
    skillsContainer.appendChild(card);
  }
}

// 5. Contact form validation
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

if (contactForm && formMsg) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.msg.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {
      formMsg.style.color = "#dc2626";
      formMsg.textContent = "Please enter a name with at least 3 characters.";
      return;
    }

    if (!emailPattern.test(email)) {
      formMsg.style.color = "#dc2626";
      formMsg.textContent = "Please enter a valid email address.";
      return;
    }

    if (message.length < 10) {
      formMsg.style.color = "#dc2626";
      formMsg.textContent = "Message must be at least 10 characters long.";
      return;
    }

    formMsg.style.color = "#16a34a";
    formMsg.textContent = `Thank you, ${name}! Your message has been validated and is ready to send.`;
    contactForm.reset();
  });
}

// 6. Back to Top button appears only after scrolling 300px
const backToTopBtn = document.getElementById("backToTop");
if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });
}

// 7. Confirm before opening an external project link + once-on-load welcome alert
const projectLinks = document.querySelectorAll(".project-link");
projectLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const proceed = confirm("Do you want to open this project in a new tab?");
    if (!proceed) {
      e.preventDefault();
    }
  });
});

window.addEventListener("DOMContentLoaded", () => {
  alert("Welcome to my personal portfolio!");
});