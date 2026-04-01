// ===== AUTH =====
const DEFAULT_USER = 'admin';
const DEFAULT_PASS_KEY = 'nawasena_pass';

function getPassword() {
  return localStorage.getItem(DEFAULT_PASS_KEY) || 'nawasena2026';
}

function handleLogin(e) {
  e.preventDefault();
  const user = document.getElementById('login-user').value.trim();
  const pass = document.getElementById('login-pass').value;
  const err = document.getElementById('login-error');

  if (user === DEFAULT_USER && pass === getPassword()) {
    sessionStorage.setItem('nawasena_auth', '1');
    document.getElementById('login-overlay').style.display = 'none';
    document.getElementById('admin-app').style.display = 'flex';
    loadFormValues();
  } else {
    err.style.display = 'block';
    setTimeout(() => err.style.display = 'none', 3000);
  }
}

function handleLogout() {
  sessionStorage.removeItem('nawasena_auth');
  document.getElementById('admin-app').style.display = 'none';
  document.getElementById('login-overlay').style.display = 'flex';
  document.getElementById('login-form').reset();
}

function changePassword() {
  const np = document.getElementById('f-newPass').value;
  const cp = document.getElementById('f-confirmPass').value;
  const msg = document.getElementById('pass-msg');
  if (!np || np.length < 6) {
    msg.textContent = '⚠ Password minimal 6 karakter.';
    msg.style.color = '#ff6b6b'; msg.style.display = 'block';
    return;
  }
  if (np !== cp) {
    msg.textContent = '⚠ Password tidak cocok.';
    msg.style.color = '#ff6b6b'; msg.style.display = 'block';
    return;
  }
  localStorage.setItem(DEFAULT_PASS_KEY, np);
  msg.textContent = '✓ Password berhasil diubah.';
  msg.style.color = '#52B788'; msg.style.display = 'block';
  document.getElementById('f-newPass').value = '';
  document.getElementById('f-confirmPass').value = '';
  setTimeout(() => msg.style.display = 'none', 3000);
}

// ===== TABS =====
function switchTab(tab, el) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  el.classList.add('active');
  return false;
}

// ===== DATA FIELDS MAP =====
const FIELDS = [
  ['heroTitle', 'f-heroTitle'],
  ['heroTagline', 'f-heroTagline'],
  ['heroSubtitle', 'f-heroSubtitle'],
  ['heroDesc', 'f-heroDesc'],
  ['aboutTitle', 'f-aboutTitle'],
  ['aboutDesc', 'f-aboutDesc'],
  ['footerText', 'f-footerText'],
  ['statBudaya', 'f-statBudaya'],
  ['statAr', 'f-statAr'],
  ['statPemain', 'f-statPemain'],
  ['statUsia', 'f-statUsia'],
  ['teamName', 'f-teamName'],
  ['teamSchool', 'f-teamSchool'],
  ['lombaTitle', 'f-lombaTitle'],
  ['lombaDesc', 'f-lombaDesc'],
  ['member1Name', 'f-member1Name'],
  ['member1Role', 'f-member1Role'],
  ['member2Name', 'f-member2Name'],
  ['member2Role', 'f-member2Role'],
  ['member3Name', 'f-member3Name'],
  ['member3Role', 'f-member3Role'],
  ['contactEmail', 'f-contactEmail'],
  ['contactWa', 'f-contactWa'],
  ['contactSchool', 'f-contactSchool'],
  ['contactIg', 'f-contactIg'],
  ['gallery1', 'f-gallery1'],
  ['gallery2', 'f-gallery2'],
  ['gallery3', 'f-gallery3'],
  ['gallery4', 'f-gallery4'],
  ['gallery5', 'f-gallery5'],
];

function loadFormValues() {
  const data = JSON.parse(localStorage.getItem('nawasena_data') || '{}');
  FIELDS.forEach(([key, id]) => {
    const el = document.getElementById(id);
    if (el && data[key] !== undefined && data[key] !== '') {
      el.value = data[key];
    }
  });
}

function saveAll() {
  const data = JSON.parse(localStorage.getItem('nawasena_data') || '{}');
  FIELDS.forEach(([key, id]) => {
    const el = document.getElementById(id);
    if (el) data[key] = el.value;
  });
  localStorage.setItem('nawasena_data', JSON.stringify(data));
  showToast();
}

function resetAll() {
  if (!confirm('Reset semua konten ke default? Perubahan akan hilang.')) return;
  localStorage.removeItem('nawasena_data');
  FIELDS.forEach(([, id]) => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  showToast('↺ Konten direset ke default!');
}

function showToast(msg) {
  const t = document.getElementById('save-toast');
  t.textContent = msg || '✓ Perubahan berhasil disimpan!';
  t.style.display = 'block';
  setTimeout(() => t.style.display = 'none', 2800);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('nawasena_auth') === '1') {
    document.getElementById('login-overlay').style.display = 'none';
    document.getElementById('admin-app').style.display = 'flex';
    loadFormValues();
  }
});
