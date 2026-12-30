// Mobile navigation toggle
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav__link");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}

// Active navigation link on scroll
const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {
  const scrollY = window.scrollY + 130;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav__link[href="#${id}"]`);

    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    }
  });
}

window.addEventListener("scroll", updateActiveNav);
updateActiveNav();

// Scroll-reveal animations
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// Contact form feedback
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("name");
    const senderName = nameInput ? nameInput.value.trim() : "there";

    formStatus.textContent = `Thanks, ${senderName}! Your message has been received.`;
    contactForm.reset();
  });
}

// Dynamic footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Scroll progress bar
const scrollProgress = document.getElementById("scroll-progress");
window.addEventListener("scroll", () => {
  if (!scrollProgress) return;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress.toFixed(1)}%`;
});

// Cursor glow on hero frame + 3D tilt on portraits
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const shardFrame = document.querySelector(".shard-frame");
const cursorGlow = document.getElementById("hero-cursor-glow");

if (shardFrame && cursorGlow && !prefersReducedMotion) {
  shardFrame.addEventListener("pointermove", (event) => {
    const rect = shardFrame.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    cursorGlow.style.setProperty("--gx", `${x.toFixed(1)}%`);
    cursorGlow.style.setProperty("--gy", `${y.toFixed(1)}%`);
  });
}

function attachTilt(el, baseRotateDeg = 0) {
  if (!el || prefersReducedMotion) return;
  el.style.transition = "transform 0.18s ease-out";

  el.addEventListener("pointermove", (event) => {
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    const rotateY = x * 12;
    const rotateX = -y * 12;
    el.style.transform = `perspective(900px) rotate(${baseRotateDeg}deg) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.02)`;
  });

  el.addEventListener("pointerleave", () => {
    el.style.transform = baseRotateDeg ? `rotate(${baseRotateDeg}deg)` : "";
  });
}

attachTilt(document.querySelector(".shard-portrait-wrap"), 0);
attachTilt(document.querySelector(".hanging-frame"), -8);
