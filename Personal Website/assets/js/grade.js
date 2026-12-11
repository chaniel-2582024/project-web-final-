// Skala nilai UNAI: [nilai bulat minimum, huruf, poin]
const SCALE = [[96,'A',4],[90,'A-',3.67],[86,'B+',3.33],[80,'B',3],[76,'B-',2.67],[70,'C+',2.33],[65,'C',2],[60,'C-',1.67],[55,'D+',1.33],[50,'D',1],[0,'F',0]];
const FIELDS = [['studentName','Nama Siswa','text','mis. John Doe'],['studentNim','NIM','text','mis. 2582001'],
  ['s1','Nilai Tugas 1','number','0 - 100'],['s2','Nilai Tugas 2','number','0 - 100'],['s3','Nilai Tugas 3','number','0 - 100']];
const form = document.getElementById('gradeForm');
const msg = document.getElementById('gradeMsg');
const riwayat = [];

FIELDS.forEach(([id, label, type, ph]) => {
  const f = makeField(id, label, type, ph);
  if (type === 'number') { const i = f.querySelector('input'); i.min = 0; i.max = 100; i.step = 'any'; i.inputMode = 'decimal'; }
  document.getElementById('gradeFields').appendChild(f);
});

function convert(avg) {
  const rounded = Math.round(avg);
  const [, letter, point] = SCALE.find(row => rounded >= row[0]);
  return { letter, point };
}

function validate() {
  let ok = true;
  FIELDS.forEach(([id, label, type]) => {
    const v = document.getElementById(id).value.trim();
    let err = '';
    if (v === '') err = `${label} wajib diisi.`;
    else if (type === 'number' && (isNaN(Number(v)) || Number(v) < 0 || Number(v) > 100)) err = 'Masukkan angka antara 0 dan 100.';
    markField(id, err);
    if (err) ok = false;
  });
  return ok;
}

function showMessage(text, good) {
  msg.textContent = text;
  msg.className = 'mt-2 min-h-[1.5rem] text-sm font-semibold ' + (good ? 'text-green-700' : 'text-red-700');
}

function renderReport(r) {
  const box = document.getElementById('report');
  box.classList.remove('hidden');
  box.innerHTML = `<h2 class="text-2xl font-extrabold text-green-900">Laporan Nilai Siswa</h2>
    <p class="mt-3"><strong>Nama Siswa:</strong> <span id="rName"></span></p>
    <p><strong>NIM:</strong> <span id="rNim"></span></p>
    <div class="mt-5 grid grid-cols-3 gap-2 text-center">
      <div><p class="text-sm">Nilai Rata-rata</p><p class="text-2xl font-extrabold text-green-800">${r.avg.toFixed(2)}</p></div>
      <div><p class="text-sm">Nilai Huruf</p><p class="text-2xl font-extrabold text-green-800">${r.letter}</p></div>
      <div><p class="text-sm">Poin Nilai</p><p class="text-2xl font-extrabold text-green-800">${r.point.toFixed(2)}</p></div>
    </div>`;
  document.getElementById('rName').textContent = r.name;
  document.getElementById('rNim').textContent = r.nim;
}

function renderHistory() {
  const list = document.getElementById('history');
  list.innerHTML = '';
  riwayat.forEach((h, i) => {
    const li = document.createElement('li');
    li.className = 'flex flex-wrap justify-between gap-2 rounded-lg bg-chalk px-3 py-2';
    const who = document.createElement('span');
    who.textContent = `${i + 1}. ${h.name} (${h.nim})`;
    const res = document.createElement('span');
    res.className = 'font-semibold';
    res.textContent = `${h.avg.toFixed(2)} | ${h.letter} | ${h.point.toFixed(2)}`;
    li.append(who, res);
    list.appendChild(li);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validate()) { showMessage('Perhitungan gagal. Perbaiki kolom yang ditandai merah.', false); return; }
  const g = id => document.getElementById(id).value.trim();
  const avg = (Number(g('s1')) + Number(g('s2')) + Number(g('s3'))) / 3;
  const r = { name: g('studentName'), nim: g('studentNim'), avg, ...convert(avg) };
  riwayat.push(r);
  renderReport(r);
  renderHistory();
  showMessage('Perhitungan berhasil.', true);
});

document.getElementById('resetBtn').addEventListener('click', () => {
  form.reset();
  FIELDS.forEach(([id]) => markField(id, ''));
  document.getElementById('report').classList.add('hidden');
  showMessage('', true);
});