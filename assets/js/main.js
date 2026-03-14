(function () {
  const navLinks = document.querySelectorAll('.navbar .nav-link');
  const navbarCollapse = document.getElementById('mainNavbar');
  const scrollTopButton = document.querySelector('.scroll-top');
  const sections = document.querySelectorAll('main section[id]');
  const revealItems = document.querySelectorAll('.reveal-item');
  const mobileMenu = navbarCollapse ? new bootstrap.Collapse(navbarCollapse, { toggle: false }) : null;

  function closeMobileMenu() {
    if (window.innerWidth < 992 && mobileMenu) {
      mobileMenu.hide();
    }
  }

  function setActiveLink() {
    const scrollPosition = window.scrollY + 160;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const matchingLink = document.querySelector('.navbar .nav-link[href="#' + sectionId + '"]');

      if (!matchingLink) {
        return;
      }

      if (scrollPosition >= top && scrollPosition < bottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
        });
        matchingLink.classList.add('active');
      }
    });
  }

  function toggleScrollTopButton() {
    if (!scrollTopButton) {
      return;
    }

    if (window.scrollY > 420) {
      scrollTopButton.classList.add('show');
    } else {
      scrollTopButton.classList.remove('show');
    }
  }

  function revealOnScroll() {
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach(function (item) {
        item.classList.add('is-visible');
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMobileMenu();
    }
  });

  if (scrollTopButton) {
    scrollTopButton.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('scroll', function () {
    setActiveLink();
    toggleScrollTopButton();
  });

  window.addEventListener('load', function () {
    setActiveLink();
    toggleScrollTopButton();
    revealOnScroll();
  });
})();
