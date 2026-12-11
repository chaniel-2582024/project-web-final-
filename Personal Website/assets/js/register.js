// Each rule returns an error message, or '' when the value is valid.
const RULES = [
  { id: 'firstName', label: 'Nama Awal', ph: 'Maks 40 kata', check: v => !v ? 'First name is required.' : v.length > 40 ? 'First name must be 40 characters or fewer.' : '' },
  { id: 'lastName', label: 'Nama Akhir', ph: 'Maks 40 kata', check: v => !v ? 'Last name is required.' : v.length > 40 ? 'Last name must be 40 characters or fewer.' : '' },
  { id: 'nim', label: 'NIM', ph: 'Maks 7 digit', check: v => !v ? 'NIM is required.' : !/^\d+$/.test(v) ? 'NIM must contain digits only.' : v.length > 7 ? 'NIM must be 7 digits or fewer.' : '' },
  { id: 'phone', label: 'Nomor Telepon', ph: 'Maks 15 digit', type: 'tel', check: v => !v ? 'Phone number is required.' : !/^\d+$/.test(v) ? 'Phone number must contain digits only.' : v.length > 15 ? 'Phone number must be 15 digits or fewer.' : '' },
  { id: 'email', label: 'Email', ph: 'name@unai.edu', span: true, check: v => !v ? 'Email is required.' : !/^[A-Za-z0-9.]+@unai\.edu$/.test(v) ? 'Use the format name@unai.edu (letters, numbers and periods before @).' : '' },
  { id: 'password', label: 'Kata Sandi', ph: 'Huruf dan Angka', type: 'Kata Sandi', span: true, check: v =>
      !v ? 'Password is required.' : v.length < 8 ? 'Password needs at least 8 characters.' : v.length > 16 ? 'Password can have at most 16 characters.' :
      !/^[A-Za-z0-9]+$/.test(v) ? 'No symbols or spaces allowed.' : !/[A-Z]/.test(v) ? 'Add at least one uppercase letter.' :
      !/[a-z]/.test(v) ? 'Add at least one lowercase letter.' : !/\d/.test(v) ? 'Add at least one number.' : '' }
];
const regForm = document.getElementById('regForm');
const regMsg = document.getElementById('regMsg');

RULES.forEach(r => {
  const f = makeField(r.id, r.label, r.type || 'text', r.ph);
  if (r.span) f.className = 'sm:col-span-2';
  f.querySelector('input').addEventListener('blur', () => markField(r.id, r.check(document.getElementById(r.id).value.trim())));
  document.getElementById('regFields').appendChild(f);
});

regForm.addEventListener('submit', e => {
  e.preventDefault();
  const bad = [];
  RULES.forEach(r => {
    const err = r.check(document.getElementById(r.id).value.trim());
    markField(r.id, err);
    if (err) bad.push(r.label);
  });
  if (bad.length) { regMsg.textContent = 'Please fix: ' + bad.join(', ') + '.'; return; }
  regMsg.textContent = '';
  alert("Registration Successful");
  regForm.reset();
});
