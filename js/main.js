/**
 * Himanshu Yadav - Performance Marketing Portfolio
 * Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      const isOpen = navLinks.classList.contains('mobile-open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuToggle.innerHTML = isOpen ? '&#10005;' : '&#9776;';
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        navLinks.classList.remove('mobile-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '&#9776;';
      }
    });
  }

  // Active Link Highlighting
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll('.nav-link');

  navItems.forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    
    if ((currentPath.endsWith('/') || currentPath.endsWith('index.html')) && (href === 'index.html' || href === './' || href === '/')) {
      link.classList.add('active');
    } else if (href !== 'index.html' && currentPath.includes(href.replace('.html', ''))) {
      link.classList.add('active');
    }
  });

  // Case Studies Category Filtering (for case-studies.html)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const caseStudyCards = document.querySelectorAll('.case-study-card[data-category]');

  if (filterButtons.length > 0 && caseStudyCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        caseStudyCards.forEach((card) => {
          const cardCategories = card.getAttribute('data-category') || '';
          if (filter === 'all' || cardCategories.includes(filter)) {
            card.style.display = 'grid';
            card.style.opacity = '1';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Contact Form Feedback Helper
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      const action = contactForm.getAttribute('action');
      if (!action || action.includes('YOUR_FORMSPREE_ID')) {
        e.preventDefault();
        if (formSuccess) {
          formSuccess.style.display = 'block';
          formSuccess.innerHTML = '<div style="padding: 1.25rem; background: #ecfdf5; border: 1px solid #10b981; border-radius: 8px; color: #065f46; font-weight: 500;"><strong>Message Sent (Preview Mode)!</strong><br>Thank you for reaching out. To link live email delivery on GitHub Pages, add your free <a href="https://formspree.io" target="_blank" style="text-decoration: underline; color: #065f46;">formspree.io</a> ID to <code>contact.html</code>.</div>';
        }
        contactForm.reset();
      }
    });
  }
});
