const projects = [
  { title: 'Situs Web  Pribadi', type: 'Individual', img: 'assets/images/proj-website.jpeg',
    desc: 'Website tengah semester saya dengan empat halaman yang menyesuaikan layar HP dan laptop.',
    tech: 'HTML, CSS, Vercel', role: 'Saya mendesain dan menulis semua halaman, lalu menyambungkan domain saya sendiri.',
    link: 'https://github.com/chaniel-2582024/web1-chanielsiregar' },
  { title: 'Situs Pribadi', type: 'Individual', img: 'assets/images/proj-grade.jpeg',
    desc: 'Kalkulator yang mengubah tiga nilai tugas menjadi rata-rata, nilai huruf, dan poin.',
    tech: 'HTML, CSS, JavaScript', role: 'Saya menulis validasi, konversi nilai, dan daftar riwayat.',
    link: 'grade.html' },
  { title: 'Praktikum Rekening Bank', type: 'Individual', img: 'assets/images/proj-bank.jpeg',
    desc: 'Bank mini berbasis konsol untuk setor dan tarik uang dengan class Rekening dan BankMini.',
    tech: 'Java, IntelliJ IDEA, GitHub', role: 'Saya merancang class dan menulis seluruh kodenya.',
    link: 'https://github.com/chaniel-2582024/pbo-2582024-praktikum-rekening-bank' },
];

const box = document.getElementById('projects');
projects.forEach(p => {
  const card = document.createElement('article');
  card.className = 'flex flex-col overflow-hidden rounded-2xl bg-white shadow transition-shadow hover:shadow-lg';
  const badge = p.type === 'Group' ? 'bg-shuttle text-ink' : 'bg-court text-white';
  card.innerHTML = `
    <img src="${p.img}" onerror="this.onerror=null;this.src='assets/images/placeholder.svg'" alt="Tangkapan layar ${p.title}" class="aspect-[4/3] w-full object-cover">
    <div class="flex flex-1 flex-col p-5">
      <span class="self-start rounded-full px-3 py-0.5 text-xs font-semibold ${badge}">Project ${p.type === 'Group' ? 'kelompok' : 'individu'}</span>
      <h2 class="mt-3 text-lg font-bold text-ink">${p.title}</h2>
      <p class="mt-2 text-sm leading-relaxed">${p.desc}</p>
      <p class="mt-3 text-sm"><strong>Teknologi:</strong> ${p.tech}</p>
      <p class="mt-1 text-sm"><strong>Kontribusi saya:</strong> ${p.role}</p>
      ${p.link ? `<a href="${p.link}" ${p.link.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} class="mt-4 text-sm font-semibold text-ink underline hover:text-ink">Lihat project</a>` : ''}
    </div>`;
  box.appendChild(card);
});
