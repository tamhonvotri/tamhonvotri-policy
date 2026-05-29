document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Set Current Year in Footer ---
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // --- 2. Tab Navigation Logic ---
  const navItems = document.querySelectorAll('.nav-item');
  const tabContents = document.querySelectorAll('.tab-content');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetTabId = item.getAttribute('data-target');
      
      // Remove active class from all items and tabs
      navItems.forEach(nav => nav.classList.remove('active'));
      tabContents.forEach(content => {
        content.classList.remove('active');
      });

      // Add active class to clicked nav item
      item.classList.add('active');
      
      // Activate the content with animation delay
      const targetContent = document.getElementById(targetTabId);
      if (targetContent) {
        targetContent.classList.add('active');
        // Scroll content area back to top on mobile when changing tabs
        if (window.innerWidth <= 768) {
          targetContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    });
  });

  // --- 3. Language Selector Logic ---
  const langButtons = document.querySelectorAll('.language-toggle .toggle-btn');
  const body = document.body;

  // Retrieve saved language or default to 'en'
  const savedLang = localStorage.getItem('app-policy-lang') || 'en';
  setLanguage(savedLang);

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      setLanguage(selectedLang);
    });
  });

  function setLanguage(lang) {
    // Save selection
    localStorage.setItem('app-policy-lang', lang);

    // Update body class
    body.classList.remove('lang-en', 'lang-vi');
    body.classList.add(`lang-${lang}`);

    // Update active button state
    langButtons.forEach(btn => {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // --- 4. Dark / Light Theme Toggle ---
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  
  // Load saved theme or check system preference
  const savedTheme = localStorage.getItem('app-policy-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    setTheme(savedTheme);
  } else {
    setTheme(systemPrefersDark ? 'dark' : 'light');
  }

  themeToggleBtn.addEventListener('click', () => {
    const isDark = body.classList.contains('theme-dark');
    setTheme(isDark ? 'light' : 'dark');
  });

  function setTheme(theme) {
    localStorage.setItem('app-policy-theme', theme);
    if (theme === 'dark') {
      body.classList.remove('theme-light');
      body.classList.add('theme-dark');
    } else {
      body.classList.remove('theme-dark');
      body.classList.add('theme-light');
    }
  }

  // --- 5. App Selector (Future Expansion) ---
  const appSelector = document.getElementById('app-selector');
  if (appSelector) {
    appSelector.addEventListener('change', (e) => {
      console.log(`App context switched to: ${e.target.value}`);
      // If there are specific assets or configurations for different apps, 
      // you could dynamically load them here.
    });
  }
});
