document.addEventListener('DOMContentLoaded', () => {
  // Configuration
  const CONFIG = {
    phone: "918570949945",
    message: "Hi PF Wala, I need help with my PF/EPF issue.",
    scrollThreshold: 50
  };

  // 1. Initialize WhatsApp Links
  const initWhatsApp = () => {
    const msg = encodeURIComponent(CONFIG.message);
    const waUrl = `https://wa.me/${CONFIG.phone}?text=${msg}`;

    document.querySelectorAll("[data-whatsapp]").forEach((el) => {
      el.href = waUrl;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    });
  };

  // 2. Mobile Menu Logic with Accessibility
  const initNavigation = () => {
    const menuButton = document.querySelector(".menu-btn");
    const links = document.querySelector(".links");

    if (menuButton && links) {
      menuButton.addEventListener("click", () => {
        const isOpen = links.classList.toggle("open");
        menuButton.setAttribute('aria-expanded', isOpen);
      });
    }
  };

  // 3. Header Scroll Effect (matches professional site behavior)
  const initScrollEffect = () => {
    const header = document.querySelector("header");
    if (header) {
      let ticking = false;
      window.addEventListener("scroll", () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            header.classList.toggle("scrolled", window.scrollY > CONFIG.scrollThreshold);
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }
  };

  // 4. Handle PF Report Lead
  const initReportLead = () => {
    const btn = document.getElementById('report-cta');
    const input = document.getElementById('mobile-input');
    
    if (btn && input) {
      btn.addEventListener('click', () => {
        const phone = input.value.trim();
        const msg = encodeURIComponent(`Hi PF Wala, I want to get a PF Health Report for my number: ${phone}`);
        window.open(`https://wa.me/${CONFIG.phone}?text=${msg}`, '_blank');
      });
    }
  };

  // 5. Active Link Highlighting
  const initActiveLinks = () => {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.links a').forEach(link => {
      const linkPath = link.getAttribute('href');
      if (linkPath === currentPath) {
        link.classList.add('active');
      }
    });
  };

  initWhatsApp();
  initNavigation();
  initScrollEffect();
  initReportLead();
  initActiveLinks();
});
