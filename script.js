/**
 * Funngro Redesign Scripts
 * Designed by Antigravity
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation & Scroll Effects ---
  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Change navbar appearance on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Toggle mobile navigation overlay
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      navToggle.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // Close mobile nav when clicking links
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // --- Scroll to Top Button ---
  const scrollTopBtn = document.querySelector('.scroll-top-btn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- Accessible FAQ Accordion ---
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const isExpanded = question.getAttribute('aria-expanded') === 'true';
      const answer = question.nextElementSibling;

      // Close other FAQs
      faqQuestions.forEach(otherQuestion => {
        if (otherQuestion !== question) {
          otherQuestion.setAttribute('aria-expanded', 'false');
          otherQuestion.nextElementSibling.style.maxHeight = null;
        }
      });

      // Toggle current FAQ
      if (isExpanded) {
        question.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null;
      } else {
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });

    // Support accessibility keyboard triggers (Enter/Space handled by native button element)
  });

  // --- Scroll Animations (Intersection Observer) ---
  const reveals = document.querySelectorAll('.scroll-reveal');
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animate once
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(reveal => revealObserver.observe(reveal));

  // --- Modals and Form Validation ---
  const openModalBtns = document.querySelectorAll('[data-open-modal]');
  const closeModalBtns = document.querySelectorAll('[data-close-modal]');
  const modals = document.querySelectorAll('.modal-overlay');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-open-modal');
      const targetModal = document.getElementById(targetId);
      if (targetModal) {
        targetModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        
        // Trap focus inside modal
        const focusable = targetModal.querySelectorAll('button, [href], input, select, textarea');
        if (focusable.length) {
          setTimeout(() => focusable[0].focus(), 100);
        }
      }
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modals.forEach(modal => modal.classList.remove('open'));
      document.body.style.overflow = '';
    });
  });

  // Close modals when clicking outside
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  // Form Validation
  const validatedForms = document.querySelectorAll('[data-validate]');
  validatedForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      let isFormValid = true;
      const inputs = form.querySelectorAll('.form-input[required]');

      inputs.forEach(input => {
        if (!input.value.trim()) {
          input.classList.add('invalid');
          isFormValid = false;
        } else if (input.type === 'email' && !validateEmail(input.value)) {
          input.classList.add('invalid');
          isFormValid = false;
        } else if (input.id === 'phone' && !validatePhone(input.value)) {
          input.classList.add('invalid');
          isFormValid = false;
        } else {
          input.classList.remove('invalid');
        }
      });

      if (!isFormValid) {
        e.preventDefault();
      } else {
        e.preventDefault(); // Stop actual submit for demo purposes
        const successMsg = document.createElement('p');
        successMsg.style.color = 'var(--color-secondary-hover)';
        successMsg.style.fontWeight = 'bold';
        successMsg.style.marginTop = '1rem';
        successMsg.textContent = 'Thank you! Your request has been submitted successfully.';
        
        // Disable inputs & button
        form.querySelectorAll('.form-input, .btn').forEach(el => el.disabled = true);
        form.appendChild(successMsg);

        // Close after 2.5 seconds
        setTimeout(() => {
          modals.forEach(m => m.classList.remove('open'));
          document.body.style.overflow = '';
          // Reset form
          setTimeout(() => {
            form.reset();
            form.querySelectorAll('.form-input, .btn').forEach(el => el.disabled = false);
            successMsg.remove();
          }, 300);
        }, 2500);
      }
    });

    // Clear invalid class on input change
    form.querySelectorAll('.form-input').forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('invalid');
      });
    });
  });

  function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  }

  function validatePhone(phone) {
    // Basic validation for 10-digit number
    const re = /^[0-9]{10}$/;
    return re.test(String(phone));
  }
});
