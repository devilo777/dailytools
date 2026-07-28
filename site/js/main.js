(function () {
  var menuBtn = document.getElementById('mobile-menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
  }

  var themeBtn = document.getElementById('theme-toggle');
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('dth-theme'); } catch (e) {}
  if (savedTheme === 'light') {
    document.body.classList.add('theme-light');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      document.body.classList.toggle('theme-light');
      try {
        localStorage.setItem('dth-theme', document.body.classList.contains('theme-light') ? 'light' : 'dark');
      } catch (e) {}
    });
  }
})();
