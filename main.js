/* ==========================================================================
   AD_EDGE Main Javascript Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ------------------------------------------------------------------------
  // 1. Mobile Menu Toggle
  // ------------------------------------------------------------------------
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      mainNav.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('active');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 2. Header Scroll Effect
  // ------------------------------------------------------------------------
  const header = document.getElementById('site-header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // ------------------------------------------------------------------------
  // 3. Stats Counter Animation
  // ------------------------------------------------------------------------
  const stats = document.querySelectorAll('.stat-number');
  
  const animateStats = () => {
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const countTo = target;
      let current = 0;
      const duration = 2000; // 2 seconds
      const stepTime = Math.abs(Math.floor(duration / countTo));
      
      const timer = setInterval(() => {
        current += 1;
        stat.textContent = current;
        if (current >= countTo) {
          stat.textContent = target; // Ensure exact final value
          clearInterval(timer);
        }
      }, stepTime);
    });
  };

  // Intersection Observer for triggering stats animation when visible
  const statsSection = document.querySelector('.hero-stats');
  if (statsSection && stats.length > 0) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
  }

  // ------------------------------------------------------------------------
  // 4. Growth Potential Calculator (REMOVED)
  // ------------------------------------------------------------------------

  // ------------------------------------------------------------------------
  // 5. Scroll-Active Navigation Links
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  
  const navObserverCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  const navObserverOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the middle portion
    threshold: 0
  };

  const navObserver = new IntersectionObserver(navObserverCallback, navObserverOptions);
  sections.forEach(section => navObserver.observe(section));

  // ------------------------------------------------------------------------
  // 6. Interactive Contact Form Submission
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('growth-contact-form');
  const formSuccess = document.getElementById('form-success');
  const submitBtn = document.getElementById('form-submit-btn');

  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Visual feedback: submitting...
      submitBtn.textContent = 'PROCESANDO ESTRATEGIA...';
      submitBtn.style.opacity = '0.7';
      submitBtn.disabled = true;

      // Simulate API network request
      setTimeout(() => {
        contactForm.classList.add('hidden');
        formSuccess.classList.add('active');
        
        // Scroll to the contact section top smoothly to focus on the success card
        document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
      }, 1500);
    });
  }

  // ------------------------------------------------------------------------
  // 7. Newsletter Toast Submission
  // ------------------------------------------------------------------------
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterSuccess = document.getElementById('newsletter-success');

  if (newsletterForm && newsletterSuccess) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Toast transition
      newsletterSuccess.style.display = 'block';
      newsletterForm.querySelector('input').value = '';
      
      setTimeout(() => {
        newsletterSuccess.style.display = 'none';
      }, 4000);
    });
  }

  // ------------------------------------------------------------------------
  // 8. Scroll-To-Top Button
  // ------------------------------------------------------------------------
  const scrollToTopBtn = document.getElementById('scroll-to-top');
  
  if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.pointerEvents = 'auto';
      } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.pointerEvents = 'none';
      }
    });
    
    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
