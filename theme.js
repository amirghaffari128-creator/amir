(() => {
  const key = 'hossein-media-theme';
  let saved = null;
  try { saved = localStorage.getItem(key); } catch (_) {}
  const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved === 'light' || saved === 'dark' ? saved : (systemDark ? 'dark' : 'light');
  document.documentElement.dataset.theme = initial;
  const updateButton = () => {
    const button = document.querySelector('.theme-toggle');
    if (!button) return;
    const light = document.documentElement.dataset.theme === 'light';
    button.innerHTML = `<span class="theme-icon" aria-hidden="true">${light ? '☾' : '☼'}</span>`;
    button.setAttribute('aria-label', light ? 'فعال‌کردن پوسته تیره' : 'فعال‌کردن پوسته روشن');
    button.title = light ? 'پوسته تیره' : 'پوسته روشن';
  };
  document.addEventListener('DOMContentLoaded', () => {
    updateButton();
    document.querySelector('.theme-toggle')?.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem(key, next); } catch (_) {}
      updateButton();
    });
    const menu = document.querySelector('.menu-toggle');
    menu?.addEventListener('click', () => {
      const nav = document.querySelector('.main-nav');
      const open = nav?.classList.toggle('nav-open') ?? false;
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'بستن فهرست' : 'باز کردن فهرست');
    });
  });
})();
