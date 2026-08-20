(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const storedTheme = localStorage.getItem('ecobyte-theme');
  if (storedTheme === 'dark') root.setAttribute('data-bs-theme', 'dark');

  function updateThemeButton() {
    const dark = root.getAttribute('data-bs-theme') === 'dark';
    themeToggle.textContent = dark ? '☀️ Tema' : '🌙 Tema';
    themeToggle.setAttribute('aria-pressed', String(dark));
  }
  updateThemeButton();

  themeToggle.addEventListener('click', () => {
    const dark = root.getAttribute('data-bs-theme') !== 'dark';
    root.setAttribute('data-bs-theme', dark ? 'dark' : 'light');
    localStorage.setItem('ecobyte-theme', dark ? 'dark' : 'light');
    updateThemeButton();
  });

  const navLinks = document.querySelectorAll('#menuPrincipal .nav-link');
  const menu = document.getElementById('menuPrincipal');
  navLinks.forEach(link => link.addEventListener('click', () => {
    if (window.innerWidth < 992) {
      const collapse = bootstrap.Collapse.getInstance(menu) || new bootstrap.Collapse(menu, {toggle:false});
      collapse.hide();
    }
  }));

  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      success.classList.add('d-none');
      return;
    }
    form.classList.remove('was-validated');
    form.reset();
    success.classList.remove('d-none');
    success.focus();
  });
})();
