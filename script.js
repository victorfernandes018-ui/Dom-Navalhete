// ===============================
// DOM Navalhete — JS Ultra Pro
// ===============================

// ===== Helper Functions =====

// animação fade-in suave
const fadeIn = (el, duration = 250) => {
  el.style.opacity = 0;
  el.style.transition = `opacity ${duration}ms ease`;
  requestAnimationFrame(() => el.style.opacity = 1);
};

// animação fade-out suave
const fadeOutAndRemove = (el, duration = 250) => {
  el.style.transition = `opacity ${duration}ms ease`;
  el.style.opacity = 0;
  setTimeout(() => el.remove(), duration);
};

// smooth scroll avançado
const smoothScroll = (target) => {
  document.querySelector(target)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};

// ===============================
// Mobile Menu
// ===============================
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open");

    // trava/destrava o scroll do body
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  });
}

// fecha o menu ao clicar em um link interno
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");

    if (href.length > 1) {
      e.preventDefault();
      smoothScroll(href);

      if (mainNav.classList.contains("open")) {
        mainNav.classList.remove("open");
        menuToggle.classList.remove("open");
        document.body.style.overflow = "auto";
      }
    }
  });
});

// ===============================
// Lightbox Premium
// ===============================
document.querySelectorAll(".gallery-item img").forEach(img => {
  img.style.cursor = "zoom-in";

  img.addEventListener("click", () => {
    const src = img.getAttribute("src");
    const alt = img.getAttribute("alt") || "";

    const overlay = document.createElement("div");
    overlay.className = "lightbox-overlay";

    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      cursor: zoom-out;
      backdrop-filter: blur(3px);
    `;

    const imgBox = document.createElement("div");
    imgBox.style.cssText = `
      max-width: 92vw;
      max-height: 92vh;
      transform: scale(0.95);
      transition: transform 0.3s ease;
    `;

    const bigImg = document.createElement("img");
    bigImg.src = src;
    bigImg.alt = alt;
    bigImg.style.cssText = `
      max-width: 100%;
      max-height: 100%;
      display: block;
      border-radius: 10px;
      box-shadow: 0 40px 100px rgba(0,0,0,0.8);
    `;

    imgBox.appendChild(bigImg);
    overlay.appendChild(imgBox);
    document.body.appendChild(overlay);

    // animação de entrada
    fadeIn(overlay, 200);
    requestAnimationFrame(() => imgBox.style.transform = "scale(1)");

    // fechar ao clicar
    overlay.addEventListener("click", () => fadeOutAndRemove(overlay, 200));
  });
});

// ===============================
// Efeito Parallax Suave (Equipe)
// ===============================
const teamHero = document.querySelector(".team-hero");

if (teamHero) {
  window.addEventListener("scroll", () => {
    const y = window.scrollY * 0.15;
    teamHero.style.backgroundPositionY = `-${y}px`;
  });

  // efeito de brilho acompanhando o mouse
  teamHero.addEventListener("mousemove", (e) => {
    const rect = teamHero.getBoundingClientRect();
    teamHero.style.setProperty("--shine-x", `${e.clientX - rect.left}px`);
    teamHero.style.setProperty("--shine-y", `${e.clientY - rect.top}px`);
  });
}

// ===============================
// Animations on Scroll
// ===============================
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.25 });

document.querySelectorAll(".team-hero, .team-card, .service-card")
  .forEach(el => observer.observe(el));
