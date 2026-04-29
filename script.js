/* ===========================
   Smooth Scrolling
   =========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    // Close mobile menu if open
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');

    const navHeight = document.getElementById('navbar').offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});

/* ===========================
   Navbar: Scroll Shadow + Active Link
   =========================== */
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('.section');
const navLinkEls = document.querySelectorAll('.nav-link');

function updateNavbar() {
  // Add shadow when scrolled
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Highlight active section link
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - navbar.offsetHeight - 20;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinkEls.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateNavbar);
updateNavbar(); // run once on load

/* ===========================
   Mobile Menu Toggle
   =========================== */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('open');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
  }
});

/* ===========================
   Contact Form Validation
   =========================== */
const contactForm   = document.getElementById('contactForm');
const nameInput     = document.getElementById('name');
const emailInput    = document.getElementById('email');
const messageInput  = document.getElementById('message');
const nameError     = document.getElementById('nameError');
const emailError    = document.getElementById('emailError');
const messageError  = document.getElementById('messageError');
const formSuccess   = document.getElementById('formSuccess');

function isValidEmail(email) {
  // Standard email regex
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function showError(input, errorEl, message) {
  input.classList.add('invalid');
  errorEl.textContent = message;
}

function clearError(input, errorEl) {
  input.classList.remove('invalid');
  errorEl.textContent = '';
}

// Live validation: clear error as user types
nameInput.addEventListener('input', () => clearError(nameInput, nameError));
emailInput.addEventListener('input', () => clearError(emailInput, emailError));
messageInput.addEventListener('input', () => clearError(messageInput, messageError));

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  let isValid = true;
  formSuccess.classList.remove('visible');

  const nameVal    = nameInput.value.trim();
  const emailVal   = emailInput.value.trim();
  const messageVal = messageInput.value.trim();

  // Validate name
  if (!nameVal) {
    showError(nameInput, nameError, 'Please enter your name.');
    isValid = false;
  } else if (nameVal.length < 2) {
    showError(nameInput, nameError, 'Name must be at least 2 characters.');
    isValid = false;
  } else {
    clearError(nameInput, nameError);
  }

  // Validate email
  if (!emailVal) {
    showError(emailInput, emailError, 'Please enter your email address.');
    isValid = false;
  } else if (!isValidEmail(emailVal)) {
    showError(emailInput, emailError, 'Please enter a valid email address.');
    isValid = false;
  } else {
    clearError(emailInput, emailError);
  }

  // Validate message
  if (!messageVal) {
    showError(messageInput, messageError, 'Please enter a message.');
    isValid = false;
  } else if (messageVal.length < 10) {
    showError(messageInput, messageError, 'Message must be at least 10 characters.');
    isValid = false;
  } else {
    clearError(messageInput, messageError);
  }

  // If all valid, simulate submission
  if (isValid) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      contactForm.reset();
      formSuccess.classList.add('visible');
      submitBtn.textContent = 'Send Message';
      submitBtn.disabled = false;

      // Hide success message after 4 seconds
      setTimeout(() => formSuccess.classList.remove('visible'), 4000);
    }, 1000);
  }
});
