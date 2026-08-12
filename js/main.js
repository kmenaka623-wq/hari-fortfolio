import { generateResumeHTML } from './resume-data.js';
import { initTubeExplorer, initSOPTabSwitcher } from './lab-graphics.js';

function initApp() {
  initThemeToggle();
  initStickyHeader();
  initMobileMenu();
  initScrollSpy();
  initSmoothScroll();
  initResumeModal();
  initContactForm();
  initTubeExplorer();
  initSOPTabSwitcher();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

/* Theme Toggle (Light / Dark) */
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggleBtn');
  const htmlEl = document.documentElement;
  
  // Check stored theme or system preference
  const savedTheme = localStorage.getItem('harisri_portfolio_theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
  htmlEl.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', newTheme);
      localStorage.setItem('harisri_portfolio_theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const themeBtn = document.getElementById('themeToggleBtn');
  if (!themeBtn) return;
  if (theme === 'dark') {
    themeBtn.innerHTML = '<i class="ph-sun-bold" style="font-size: 1.25rem;"></i>';
    themeBtn.setAttribute('title', 'Switch to Light Mode');
  } else {
    themeBtn.innerHTML = '<i class="ph-moon-bold" style="font-size: 1.25rem;"></i>';
    themeBtn.setAttribute('title', 'Switch to Dark Mode');
  }
}

/* Sticky Header on Scroll */
function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* Mobile Hamburger Menu */
function initMobileMenu() {
  const mobileBtn = document.getElementById('mobileToggleBtn');
  const navMenu = document.getElementById('navMenu');
  
  if (!mobileBtn || !navMenu) return;

  mobileBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const isOpened = navMenu.classList.contains('active');
    mobileBtn.innerHTML = isOpened ? '<i class="ph-x-bold"></i>' : '<i class="ph-list-bold"></i>';
  });

  // Close drawer on link click
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      mobileBtn.innerHTML = '<i class="ph-list-bold"></i>';
    });
  });
}

/* ScrollSpy Active Link */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* Resume Modal & Print Controller */
function initResumeModal() {
  const modalOverlay = document.getElementById('resumeModalOverlay');
  const modalBody = document.getElementById('resumeModalBody');
  const openBtns = document.querySelectorAll('.trigger-resume-modal');
  const closeBtn = document.getElementById('closeResumeModalBtn');
  const printBtn = document.getElementById('printResumeBtn');

  if (!modalOverlay || !modalBody) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modalBody.innerHTML = generateResumeHTML();
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* Contact Form Feedback Toast */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  const feedbackBox = document.getElementById('formFeedbackToast');

  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simple validation check
    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    // Simulate successful form dispatch
    showToast('Thank you! Your message has been sent to K. Harisri.', 'success');
    contactForm.reset();
  });
}

function showToast(message, type) {
  let toast = document.getElementById('formFeedbackToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'formFeedbackToast';
    toast.style.cssText = `
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      z-index: 3000;
      padding: 1rem 1.5rem;
      border-radius: 12px;
      font-weight: 600;
      font-size: 0.95rem;
      color: white;
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 0.75rem;
    `;
    document.body.appendChild(toast);
  }

  if (type === 'success') {
    toast.style.background = '#059669';
    toast.innerHTML = `<i class="ph-check-circle-fill" style="font-size: 1.3rem;"></i> ${message}`;
  } else {
    toast.style.background = '#DC2626';
    toast.innerHTML = `<i class="ph-warning-circle-fill" style="font-size: 1.3rem;"></i> ${message}`;
  }

  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
  }, 4000);
}

/* Offset-Aware Smooth Scroll for Internal Anchor Links */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#' || href.length <= 1) return;
      
      const targetElement = document.querySelector(href);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 70;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
