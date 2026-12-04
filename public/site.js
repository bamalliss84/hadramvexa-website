(() => {
  const root = document.documentElement;
  const menu = document.getElementById('toggle-menu');
  const nav = document.getElementById('primary-nav');
  const language = document.getElementById('toggle-language');
  const themeToggle = document.getElementById('toggle-theme');
  const toTop = document.getElementById('back-to-top');
  const form = document.getElementById('quote-form');
  const status = document.getElementById('form-status');
  let lang = readPreference('hv-lang', 'ar', ['ar', 'en']);
  let theme = readPreference('hv-theme', 'dark', ['dark', 'light']);
  function readPreference(key, fallback, allowed) {
    try { const v = localStorage.getItem(key); return allowed.includes(v) ? v : fallback; }
    catch { return fallback; }
  }
  function store(key, value) { try { localStorage.setItem(key, value); } catch {} }
  function applyLanguage() {
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar][data-en]').forEach(el => { el.textContent = el.dataset[lang]; });
    language.textContent = lang === 'ar' ? 'EN' : 'عربي';
    language.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    menu.setAttribute('aria-label', lang === 'ar' ? 'فتح القائمة' : 'Open menu');
    toTop.setAttribute('aria-label', lang === 'ar' ? 'العودة إلى الأعلى' : 'Back to top');
    document.title = lang === 'ar' ? 'HadramVexa | حضرم فيكسا لتقنية المعلومات' : 'HadramVexa | Software & Technology';
  }
  function applyTheme() {
    root.dataset.theme = theme;
    themeToggle.textContent = theme === 'dark' ? '☀' : '☾';
    themeToggle.setAttribute('aria-label', lang === 'ar' ? 'تبديل الوضع اللوني' : 'Toggle color theme');
  }
  language.addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; store('hv-lang', lang); applyLanguage(); applyTheme(); });
  themeToggle.addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; store('hv-theme', theme); applyTheme(); });
  menu.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(opened));
    menu.textContent = opened ? '✕' : '☰';
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = '☰'; } });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = '☰'; } });
  const sectionIds = ['home','products','services','solutions','about','contact'];
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) document.querySelectorAll('nav a').forEach(a => {
          const active = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('active', active);
          if (active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-15% 0px -60% 0px' });
    sectionIds.forEach(id => { const section = document.getElementById(id); if (section) obs.observe(section); });
  }
  const updateTop = () => toTop.classList.toggle('visible', window.scrollY > 500);
  window.addEventListener('scroll', updateTop, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = new FormData(form);
    const service = form.querySelector('select').selectedOptions[0].textContent;
    const message = [
      'HadramVexa - ' + (lang === 'ar' ? 'طلب عرض سعر' : 'Quote request'),
      (lang === 'ar' ? 'الاسم' : 'Name') + ': ' + data.get('name'),
      'Email: ' + data.get('email'),
      (lang === 'ar' ? 'الخدمة' : 'Service') + ': ' + service,
      (lang === 'ar' ? 'التفاصيل' : 'Details') + ': ' + data.get('details')
    ].join('\n');
    try {
      await navigator.clipboard.writeText(message);
      status.textContent = lang === 'ar' ? 'تم نسخ الطلب. يمكنك الآن لصقه في رسالة.' : 'Request copied. You can paste it into a message.';
    } catch {
      status.textContent = lang === 'ar' ? 'تعذر النسخ تلقائيًا. يرجى نسخ التفاصيل يدويًا.' : 'Automatic copy failed. Please copy your details manually.';
    }
  });
  const dialog = document.getElementById('info-dialog');
  document.querySelectorAll('[data-modal]').forEach(button => button.addEventListener('click', () => {
    const privacy = button.dataset.modal === 'privacy';
    document.getElementById('dialog-content').textContent = privacy
      ? (lang === 'ar' ? 'هذه نسخة تجريبية. لا يرسل النموذج البيانات إلى خادم. ستُنشر سياسة خصوصية رسمية قبل إطلاق الموقع والتطبيقات.' : 'This is a preview. The form does not send data to a server. A formal privacy policy will be published before launch.')
      : (lang === 'ar' ? 'لم تُفعّل خدمة حذف الحسابات بعد. ستُنشر إجراءات خاصة بكل تطبيق قبل إطلاقه.' : 'Account deletion is not yet active. App-specific instructions will be published before release.');
    dialog.showModal();
  }));
  document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  applyLanguage(); applyTheme(); updateTop();
})();