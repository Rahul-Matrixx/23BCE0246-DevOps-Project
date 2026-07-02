/* ==========================================================================
   ABC Technologies — Corporate Website
   js/script.js
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  initNavbarScroll();
  initMobileMenu();
  initActiveNavLink();
  initSmoothScroll();
  initBackToTop();
  initScrollReveal();
  initCounterAnimation();
  initContactForm();
  initGalleryFilters();
});

/* ---------- Navbar background on scroll ---------- */
function initNavbarScroll() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  function toggleScrolled() {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
  toggleScrolled();
  window.addEventListener("scroll", toggleScrolled);
}

/* ---------- Responsive mobile menu ---------- */
function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });
}

/* ---------- Highlight active nav link based on current page ---------- */
function initActiveNavLink() {
  const links = document.querySelectorAll(".nav-links a");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  links.forEach(function (link) {
    const linkPage = link.getAttribute("href");
    link.classList.remove("active");
    if (linkPage === currentPage) {
      link.classList.add("active");
    }
  });
}

/* ---------- Smooth scroll for in-page anchor links ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  });
}

/* ---------- Back to top button ---------- */
function initBackToTop() {
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 500) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  });

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Scroll-triggered reveal animations ---------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach(function (el) {
    observer.observe(el);
  });
}

/* ---------- Animated counters for stats section ---------- */
function initCounterAnimation() {
  const counters = document.querySelectorAll(".num[data-count]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach(function (counter) {
    observer.observe(counter);
  });

  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1600;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(step);
  }
}

/* ---------- Contact form validation ---------- */
function initContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const successMsg = document.querySelector(".form-success");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;

    const name = form.querySelector("#name");
    const email = form.querySelector("#email");
    const phone = form.querySelector("#phone");
    const subject = form.querySelector("#subject");
    const message = form.querySelector("#message");

    isValid = validateField(name, function (v) { return v.trim().length >= 2; }, "Please enter your full name.") && isValid;
    isValid = validateField(email, function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, "Please enter a valid email address.") && isValid;
    isValid = validateField(phone, function (v) { return /^[0-9+\-\s()]{7,15}$/.test(v); }, "Please enter a valid phone number.") && isValid;
    isValid = validateField(subject, function (v) { return v.trim().length >= 3; }, "Please enter a subject.") && isValid;
    isValid = validateField(message, function (v) { return v.trim().length >= 10; }, "Message should be at least 10 characters.") && isValid;

    if (isValid) {
      successMsg.classList.add("show");
      form.reset();
      setTimeout(function () {
        successMsg.classList.remove("show");
      }, 5000);
    } else {
      successMsg.classList.remove("show");
    }
  });

  function validateField(input, testFn, message) {
    if (!input) return true;
    const fieldWrap = input.closest(".field");
    const errorEl = fieldWrap ? fieldWrap.querySelector(".error-msg") : null;
    const valid = testFn(input.value || "");

    if (fieldWrap) {
      fieldWrap.classList.toggle("invalid", !valid);
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
    return valid;
  }

  form.querySelectorAll("input, textarea").forEach(function (input) {
    input.addEventListener("input", function () {
      const fieldWrap = input.closest(".field");
      if (fieldWrap) fieldWrap.classList.remove("invalid");
    });
  });
}

/* ---------- Gallery category filter ---------- */
function initGalleryFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".gallery-item");
  if (!buttons.length || !items.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      items.forEach(function (item) {
        const category = item.getAttribute("data-category");
        const show = filter === "all" || filter === category;
        item.style.display = show ? "" : "none";
      });
    });
  });
}