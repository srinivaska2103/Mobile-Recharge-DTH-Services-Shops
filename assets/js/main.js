// NexRecharge Global Main Script

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initDirection();
  initStickyHeader();
  initMobileMenu();
  initScrollReveal();
  initAnimatedCounters();
  initRippleEffect();
  initScrollToTop();
  initFloatingActionButtons();
  initFormValidations();
  initActiveNav();
});

/* ==========================================================================
   Active Navigation Link Highlighter
   ========================================================================== */
function initActiveNav() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('nav a');
  
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath) {
      link.classList.remove('text-slate-600', 'dark:text-slate-300');
      link.classList.add('text-primary-600', 'dark:text-primary-400');
    }
  });
}

/* ==========================================================================
   Theme Handler (Dark/Light Mode)
   ========================================================================== */
function initTheme() {
  const themeToggleBtns = document.querySelectorAll(".theme-toggle-btn");
  const currentTheme = localStorage.getItem("theme") || "light";

  if (currentTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  // Update icons state inside toggles
  updateThemeToggleIcons(currentTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const isDark = document.documentElement.classList.toggle("dark");
      const newTheme = isDark ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      updateThemeToggleIcons(newTheme);
    });
  });
}

function updateThemeToggleIcons(theme) {
  const themeToggleIcons = document.querySelectorAll(".theme-toggle-icon");
  themeToggleIcons.forEach(icon => {
    if (theme === "dark") {
      // Show sun icon (to switch to light mode)
      icon.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"/></svg>`;
    } else {
      // Show moon icon (to switch to dark mode)
      icon.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>`;
    }
  });
}

/* ==========================================================================
   Direction Handler (LTR/RTL)
   ========================================================================== */
function initDirection() {
  const dirToggleBtns = document.querySelectorAll(".dir-toggle-btn");
  const currentDir = localStorage.getItem("dir") || "ltr";

  document.documentElement.setAttribute("dir", currentDir);
  updateDirButtonTexts(currentDir);

  dirToggleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const isRtl = document.documentElement.getAttribute("dir") === "rtl";
      const newDir = isRtl ? "ltr" : "rtl";
      document.documentElement.setAttribute("dir", newDir);
      localStorage.setItem("dir", newDir);
      updateDirButtonTexts(newDir);
    });
  });
}

function updateDirButtonTexts(dir) {
  const dirToggleTexts = document.querySelectorAll(".dir-toggle-text");
  dirToggleTexts.forEach(txt => {
    txt.textContent = dir === "rtl" ? "LTR" : "RTL";
  });
}

/* ==========================================================================
   Sticky Header with Glassmorphism and scroll shadow
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector("header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("shadow-lg", "backdrop-blur-md", "bg-white/80", "dark:bg-[#0b0f19]/85");
      header.classList.remove("bg-transparent");
    } else {
      header.classList.remove("shadow-lg", "backdrop-blur-md", "bg-white/80", "dark:bg-[#0b0f19]/85");
      header.classList.add("bg-transparent");
    }
  });
}

/* ==========================================================================
   Responsive Mobile Menu Drawer
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const closeBtn = document.getElementById("mobile-menu-close");
  const mobileMenu = document.getElementById("mobile-menu");
  const backdrop = document.getElementById("mobile-menu-backdrop");

  if (!menuBtn || !mobileMenu) return;

  const openMenu = () => {
    mobileMenu.classList.remove("translate-x-full");
    if (backdrop) backdrop.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  };

  const closeMenu = () => {
    mobileMenu.classList.add("translate-x-full");
    if (backdrop) backdrop.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  };

  menuBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (backdrop) backdrop.addEventListener("click", closeMenu);

  // Close menu on link click
  const navLinks = mobileMenu.querySelectorAll("a");
  navLinks.forEach(link => link.addEventListener("click", closeMenu));
}

/* ==========================================================================
   Scroll Reveal Animations (Intersection Observer)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    ".reveal-fade, .reveal-scale, .reveal-slide-left, .reveal-slide-right"
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target); // Reveal only once
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  revealElements.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   Animated Counters
   ========================================================================== */
function initAnimatedCounters() {
  const counters = document.querySelectorAll(".stat-counter");
  if (counters.length === 0) return;

  const countUp = (element) => {
    const target = parseInt(element.getAttribute("data-target"), 10);
    const speed = 200; // lower number = faster
    const increment = target / speed;
    let current = 0;

    const updateCount = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current).toLocaleString();
        setTimeout(updateCount, 1);
      } else {
        element.textContent = target.toLocaleString() + (element.getAttribute("data-suffix") || "");
      }
    };
    updateCount();
  };

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(counter => counterObserver.observe(counter));
}

/* ==========================================================================
   Ripple Click Effect
   ========================================================================== */
function initRippleEffect() {
  const rippleBtns = document.querySelectorAll(".ripple-btn");
  rippleBtns.forEach(btn => {
    btn.addEventListener("click", function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const ripple = document.createElement("span");
      ripple.className = "absolute bg-white/30 rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2 animate-[ping_0.6s_ease-out]";
      ripple.style.width = ripple.style.height = Math.max(rect.width, rect.height) * 2 + "px";
      ripple.style.left = x + "px";
      ripple.style.top = y + "px";
      
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* ==========================================================================
   Scroll To Top Floating Button
   ========================================================================== */
function initScrollToTop() {
  // Inject scroll-to-top button if it doesn't exist
  let scrollBtn = document.getElementById("scroll-to-top");
  if (!scrollBtn) {
    scrollBtn = document.createElement("button");
    scrollBtn.id = "scroll-to-top";
    scrollBtn.className = "fixed bottom-24 right-6 z-40 bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-full shadow-lg border border-white/20 transition-all duration-300 transform translate-y-20 opacity-0 ripple-btn";
    scrollBtn.innerHTML = `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>`;
    document.body.appendChild(scrollBtn);
  }

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollBtn.classList.remove("translate-y-20", "opacity-0");
      scrollBtn.classList.add("translate-y-0", "opacity-100");
    } else {
      scrollBtn.classList.add("translate-y-20", "opacity-0");
      scrollBtn.classList.remove("translate-y-0", "opacity-100");
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* ==========================================================================
   Floating Action Buttons (WhatsApp & Call)
   ========================================================================== */
function initFloatingActionButtons() {
  // Do not show on minimal auth pages
  const path = window.location.pathname.toLowerCase();
  if (path.includes("login.html") || path.includes("signup.html")) {
    return;
  }

  // WhatsApp Button (bottom right)
  let waBtn = document.getElementById("floating-whatsapp");
  if (!waBtn) {
    waBtn = document.createElement("a");
    waBtn.id = "floating-whatsapp";
    waBtn.href = "https://wa.me/919999999999?text=Hi%20NexRecharge,%20I%20have%20a%20recharge%20query."
    waBtn.target = "_blank";
    waBtn.className = "fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-float flex items-center justify-center";
    waBtn.setAttribute("aria-label", "Chat on WhatsApp");
    waBtn.innerHTML = `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.852.002-2.63-1.023-5.101-2.887-6.968a9.782 9.782 0 0 0-6.963-2.864c-5.433 0-9.85 4.417-9.855 9.848-.002 1.74.47 3.442 1.365 4.935l-.993 3.622 3.71-.973zm11.758-7.24c-.307-.154-1.817-.897-2.098-.999-.282-.102-.487-.154-.691.154-.204.307-.79.999-.969 1.205-.179.205-.358.23-.665.077-.307-.154-1.298-.479-2.472-1.528-.913-.815-1.53-1.822-1.709-2.13-.179-.307-.019-.473.135-.626.139-.138.307-.359.461-.538.154-.179.204-.307.307-.512.102-.205.051-.384-.026-.538-.077-.154-.691-1.666-.947-2.28-.249-.597-.502-.516-.691-.526-.179-.01-.384-.012-.59-.012-.205 0-.538.077-.82.384-.282.307-1.077 1.051-1.077 2.564 0 1.513 1.102 2.974 1.256 3.179.154.205 2.169 3.313 5.253 4.643.734.316 1.307.505 1.753.647.738.234 1.411.201 1.943.122.593-.088 1.817-.743 2.073-1.46.256-.718.256-1.333.179-1.46-.077-.128-.282-.205-.59-.359z"/></svg>`;
    document.body.appendChild(waBtn);
  }

  // Call Button (bottom left)
  let callBtn = document.getElementById("floating-call");
  if (!callBtn) {
    callBtn = document.createElement("a");
    callBtn.id = "floating-call";
    callBtn.href = "tel:+919999999999";
    callBtn.className = "fixed bottom-6 left-6 z-40 bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-float flex items-center justify-center";
    callBtn.setAttribute("aria-label", "Call support");
    callBtn.innerHTML = `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`;
    document.body.appendChild(callBtn);
  }
}

/* ==========================================================================
   Form Valdation Rules and Feedback
   ========================================================================== */
function initFormValidations() {
  const forms = document.querySelectorAll("form");
  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      let isValid = true;
      const inputs = form.querySelectorAll("input[required], select[required], textarea[required]");

      inputs.forEach(input => {
        // Clear previous error
        clearFieldError(input);

        // Simple validations
        if (!input.value.trim()) {
          showFieldError(input, "This field is required");
          isValid = false;
        } else if (input.type === "email" && !validateEmail(input.value)) {
          showFieldError(input, "Please enter a valid email address");
          isValid = false;
        } else if (input.type === "tel" && !validatePhone(input.value)) {
          showFieldError(input, "Please enter a valid 10-digit mobile number");
          isValid = false;
        } else if (input.id === "password" && input.value.length < 6) {
          showFieldError(input, "Password must be at least 6 characters");
          isValid = false;
        } else if (input.id === "confirm-password") {
          const pass = form.querySelector("#password");
          if (pass && input.value !== pass.value) {
            showFieldError(input, "Passwords do not match");
            isValid = false;
          }
        }
      });

      if (!isValid) {
        e.preventDefault();
      } else {
        // Mock successful form submission behavior for frontend preview
        // Show success alert, reset form (unless standard page redirects happen)
        if (form.id === "contact-form" || form.id === "booking-form") {
          e.preventDefault();
          showFormSuccessNotification(form);
        }
      }
    });
  });
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

function validatePhone(phone) {
  const re = /^[6-9]\d{9}$/;
  return re.test(String(phone).trim());
}

function showFieldError(input, message) {
  input.classList.add("border-red-500", "focus:ring-red-500");
  let errDiv = input.parentElement.querySelector(".field-error");
  if (!errDiv) {
    errDiv = document.createElement("p");
    errDiv.className = "field-error text-xs text-red-500 mt-1 text-start";
    input.parentElement.appendChild(errDiv);
  }
  errDiv.textContent = message;
}

function clearFieldError(input) {
  input.classList.remove("border-red-500", "focus:ring-red-500");
  const errDiv = input.parentElement.querySelector(".field-error");
  if (errDiv) {
    errDiv.remove();
  }
}

function showFormSuccessNotification(form) {
  const originalSubmit = form.querySelector("button[type='submit']");
  if (!originalSubmit) return;

  const btnText = originalSubmit.innerHTML;
  originalSubmit.disabled = true;
  originalSubmit.classList.add("bg-emerald-500", "hover:bg-emerald-500");
  originalSubmit.innerHTML = `<svg class="w-5 h-5 me-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> Submitted Successfully!`;

  setTimeout(() => {
    form.reset();
    originalSubmit.disabled = false;
    originalSubmit.classList.remove("bg-emerald-500", "hover:bg-emerald-500");
    originalSubmit.innerHTML = btnText;
  }, 3000);
}

// Password Visiblity Toggle Utility
window.togglePasswordVisibility = function(inputId, iconId) {
  const passwordInput = document.getElementById(inputId);
  const eyeIcon = document.getElementById(iconId);
  if (!passwordInput || !eyeIcon) return;

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    eyeIcon.innerHTML = `<svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/></svg>`;
  } else {
    passwordInput.type = "password";
    eyeIcon.innerHTML = `<svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>`;
  }
}
