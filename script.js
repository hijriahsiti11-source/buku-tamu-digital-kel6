const KEY = 'buku_tamu_kel6';
const form = document.getElementById('formTamu');
const daftar = document.getElementById('daftarTamu');
const jumlah = document.getElementById('jumlah');
const cari = document.getElementById('cari');

let data = JSON.parse(localStorage.getItem(KEY)) || [];

const esc = (s) => s.replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

function render() {
  const q = cari.value.trim().toLowerCase();
  const list = data.filter((d) =>
    [d.nama, d.email, d.pesan].some((v) => v.toLowerCase().includes(q))
  );

  jumlah.textContent = `${data.length} data`;

  if (!list.length) {
    daftar.innerHTML = '<p class="meta">Belum ada data buku tamu.</p>';
    return;
  }

  daftar.innerHTML = list.map((d) => `
    <div class="item">
      <div class="item-head">
        <strong>${esc(d.nama)}</strong>
        <span class="email">${esc(d.email)}</span>
      </div>
      <p class="pesan">${esc(d.pesan)}</p>
      <div class="meta">
        <span>${esc(d.waktu)}</span>
        <button class="hapus" onclick="hapus(${d.id})">Hapus</button>
      </div>
    </div>
  `).join('');
}

function hapus(id) {
  data = data.filter((d) => d.id !== id);
  localStorage.setItem(KEY, JSON.stringify(data));
  render();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nama = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const pesan = document.getElementById('pesan').value.trim();
  if (!nama || !email || !pesan) return;

  data.unshift({
    id: Date.now(),
    nama,
    email,
    pesan,
    waktu: new Date().toLocaleString('id-ID')
  });

  localStorage.setItem(KEY, JSON.stringify(data));
  form.reset();
  render();
});

cari.addEventListener('input', render);
render();