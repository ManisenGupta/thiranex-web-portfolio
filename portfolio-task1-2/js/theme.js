(() => {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const saved = (() => { try { return localStorage.getItem('theme'); } catch { return null; } })();
  if (saved) root.dataset.theme = saved;
  const isDark = () => root.dataset.theme === 'dark' ||
    (!root.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
  const sync = () => btn && btn.setAttribute('aria-pressed', String(isDark()));
  sync();
  btn && btn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    sync();
  });
  const form = document.getElementById('contact-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const status = document.getElementById('form-status');
    if (!form.checkValidity()) { form.reportValidity(); status.textContent = 'Please fix the highlighted fields.'; return; }
    status.textContent = 'Thanks! Your message was received (demo form).';
    form.reset();
  });
})();
