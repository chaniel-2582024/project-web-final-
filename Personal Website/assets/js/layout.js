// Shared header, footer and form-field helper used by every page.
const PAGES = [['index.html','Beranda'],['about.html','Tentang Saya'],['portfolio.html','Portofolio'],['grade.html','Manajemen Nilai'],['registration.html','Pendaftaran']];
const current = location.pathname.split('/').pop() || 'index.html';

function buildHeader() {
  document.getElementById('site-header').className = 'bg-white sticky top-0 z-10 shadow-sm border-b border-court/10';
  const links = PAGES.map(([href, label]) => {
    const active = (href === current) || (href === 'index.html' && current === '');
    const cls = active ? 'text-[#0B7A5E] font-semibold' : 'text-ink hover:text-[#0B7A5E]';
    return `<a href="${href}" class="block px-3 py-2 md:px-4 rounded-lg transition-colors ${cls}" ${active ? 'aria-current="page"' : ''}>${label}</a>`;
  }).join('');
  document.getElementById('site-header').innerHTML = `
    <div class="mx-auto max-w-5xl px-4 py-3 flex flex-wrap items-center justify-between">
      <a href="index.html" class="text-lg font-extrabold text-ink">Chaniel Siregar</a>
      <button id="menuBtn" aria-label="Toggle menu" aria-expanded="false" class="md:hidden text-ink text-2xl px-2 rounded-lg hover:bg-ink/10">&#9776;</button>
      <nav id="menu" aria-label="Main" class="hidden w-full md:w-auto md:flex flex-col md:flex-row md:gap-2 mt-2 md:mt-0 text-base">${links}</nav>
    </div>`;
  const btn = document.getElementById('menuBtn');
  btn.addEventListener('click', () => {
    const open = document.getElementById('menu').classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', open);
  });
}

function buildFooter() {
  document.getElementById('site-footer').innerHTML = `
    <p>&copy; 2026 Chaniel Siregar. Tugas Akhir Web Programming I, Universitas Advent Indonesia.</p>
    <p class="mt-1"><a class="underline hover:text-court" href="https://github.com/chaniel-2582024" target="_blank" rel="noopener">GitHub</a>
    &nbsp;|&nbsp; <a class="underline hover:text-court" href="mailto:2582024@unai.edu">2582024@unai.edu</a></p>`;
}

// Builds a labelled input + error line. Returns the wrapper element.
function makeField(id, label, type = 'text', placeholder = '') {
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <label for="${id}" class="block text-sm font-semibold mb-1">${label}</label>
    <input id="${id}" name="${id}" type="${type}" placeholder="${placeholder}" autocomplete="off"
      class="w-full rounded-xl border-2 border-court/20 bg-white px-3 py-2 transition-colors hover:border-court/50 focus:border-court focus:outline-none">
    <p id="err-${id}" class="text-sm text-red-700 mt-1 min-h-[1.25rem]" aria-live="polite"></p>`;
  return wrap;
}
function markField(id, message) {
  const input = document.getElementById(id);
  input.classList.toggle('border-red-600', !!message);
  input.classList.toggle('border-court/20', !message);
  input.setAttribute('aria-invalid', !!message);
  document.getElementById('err-' + id).textContent = message || '';
}

buildHeader();
buildFooter();
