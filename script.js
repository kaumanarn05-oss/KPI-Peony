/* ==========================================================================
   1. MASTER DATA & STATE SIMULASI (10 ENTITAS SESUAI ERD PEONIA BEAUTY)
   ========================================================================== */
const USERS = [
  { id: 'ADM-001', nama: 'Admin Sistem', email: 'admin@peoniabeauty.id', password: '123', role: 'admin', jabatan: 'Administrator', avatar: 'AD', gajiPokok: 0, tunjangan: 0, bonusMaksimal: 0, joinDate: '01 Jan 2024' },
  { id: 'HR-001', nama: 'Keysha Adelia Shafira', email: 'keysha@peoniabeauty.id', password: '123', role: 'hr', jabatan: 'HR & People Partner', avatar: 'KA', gajiPokok: 7200000, tunjangan: 1000000, bonusMaksimal: 2000000, joinDate: '15 Mei 2023' },
  { id: 'MGR-001', nama: 'Aulia Rohmah', email: 'aulia@peoniabeauty.id', password: '123', role: 'atasan', jabatan: 'Store Manager', avatar: 'AR', gajiPokok: 7500000, tunjangan: 1200000, bonusMaksimal: 2500000, joinDate: '01 Okt 2022' },
  { id: 'EMP-001', nama: 'Rahayu Agustina', email: 'rahayu@peoniabeauty.id', password: '123', role: 'pegawai', jabatan: 'Senior Beauty Advisor', avatar: 'RA', gajiPokok: 4800000, tunjangan: 700000, bonusMaksimal: 1500000, joinDate: '12 Jan 2024' },
  { id: 'EMP-002', nama: 'Muhammad Fauzy Alfaruq', email: 'fauzy@peoniabeauty.id', password: '123', role: 'pegawai', jabatan: 'Beauty Advisor', avatar: 'MF', gajiPokok: 4200000, tunjangan: 500000, bonusMaksimal: 1200000, joinDate: '03 Mar 2025' },
  { id: 'EMP-003', nama: 'Devani', email: 'devani@peoniabeauty.id', password: '123', role: 'pegawai', jabatan: 'Junior Beauty Advisor', avatar: 'DV', gajiPokok: 3900000, tunjangan: 400000, bonusMaksimal: 1000000, joinDate: '18 Jun 2025' }
];

const INITIAL_PERIOD_DATA = {
  '2026-12': {
    targets: { 'EMP-001': 30000000, 'EMP-002': 30000000, 'EMP-003': 30000000 },
    salesLogs: [
      { id: 'SLS-101', empId: 'EMP-001', tanggal: '2026-12-03', nominal: 12500000, catatan: 'Paket Hampers Skincare Akhir Tahun', buktiNama: 'struk_rahayu_03des.jpg', buktiTipe: 'image/jpeg', buktiData: null },
      { id: 'SLS-102', empId: 'EMP-001', tanggal: '2026-12-08', nominal: 11200000, catatan: 'Promo 12.12 Peonia Glow Series', buktiNama: 'struk_rahayu_08des.jpg', buktiTipe: 'image/jpeg', buktiData: null },
      { id: 'SLS-103', empId: 'EMP-001', tanggal: '2026-12-13', nominal: 8300000, catatan: 'Penjualan Reguler & Member VIP', buktiNama: 'struk_rahayu_13des.jpg', buktiTipe: 'image/jpeg', buktiData: null },
      { id: 'SLS-104', empId: 'EMP-002', tanggal: '2026-12-02', nominal: 9000000, catatan: 'Penjualan Serum & Sunscreen', buktiNama: 'struk_fauzy_02des.jpg', buktiTipe: 'image/jpeg', buktiData: null },
      { id: 'SLS-105', empId: 'EMP-002', tanggal: '2026-12-09', nominal: 10500000, catatan: 'Event Pop-Up Mall Bandung', buktiNama: 'rekap_fauzy_09des.pdf', buktiTipe: 'application/pdf', buktiData: null },
      { id: 'SLS-106', empId: 'EMP-002', tanggal: '2026-12-13', nominal: 7500000, catatan: 'Penjualan Akhir Pekan', buktiNama: 'struk_fauzy_13des.jpg', buktiTipe: 'image/jpeg', buktiData: null },
      { id: 'SLS-107', empId: 'EMP-003', tanggal: '2026-12-04', nominal: 8200000, catatan: 'Penjualan Lip Velvet & Cushion', buktiNama: 'struk_devani_04des.jpg', buktiTipe: 'image/jpeg', buktiData: null },
      { id: 'SLS-108', empId: 'EMP-003', tanggal: '2026-12-11', nominal: 13800000, catatan: 'Promo 12.12 Bundling', buktiNama: 'struk_devani_11des.jpg', buktiTipe: 'image/jpeg', buktiData: null }
    ],
    attendance: {
      'EMP-001': { hadir: 22, izin: 0, sakit: 0, alpha: 0, terlambat: 0 },
      'EMP-002': { hadir: 20, izin: 1, sakit: 0, alpha: 0, terlambat: 1 },
      'EMP-003': { hadir: 19, izin: 1, sakit: 0, alpha: 1, terlambat: 2 }
    },
    feedbacks: {
      'EMP-001': { komunikasi: 5, inisiatif: 5, kolaborasi: 5, etika: 5, catatan: 'Sangat proaktif membantu tim saat rush hour 12.12 dan menjaga kerapian display.' },
      'EMP-002': { komunikasi: 5, inisiatif: 4, kolaborasi: 5, etika: 4, catatan: 'Komunikasi ramah dengan pelanggan dan cepat tanggap membantu area kasir.' },
      'EMP-003': { komunikasi: 4, inisiatif: 4, kolaborasi: 3, etika: 4, catatan: 'Perlu meningkatkan ketepatan waktu pergantian shift dan koordinasi stok.' }
    }
  },
  '2026-11': {
    targets: { 'EMP-001': 28000000, 'EMP-002': 28000000, 'EMP-003': 28000000 },
    salesLogs: [
      { id: 'SLS-01', empId: 'EMP-001', tanggal: '2026-11-28', nominal: 29500000, catatan: 'Rekap Penjualan November 2026' },
      { id: 'SLS-02', empId: 'EMP-002', tanggal: '2026-11-28', nominal: 26200000, catatan: 'Rekap Penjualan November 2026' },
      { id: 'SLS-03', empId: 'EMP-003', tanggal: '2026-11-28', nominal: 22400000, catatan: 'Rekap Penjualan November 2026' }
    ],
    attendance: {
      'EMP-001': { hadir: 22, izin: 0, sakit: 0, alpha: 0, terlambat: 0 },
      'EMP-002': { hadir: 21, izin: 1, sakit: 0, alpha: 0, terlambat: 0 },
      'EMP-003': { hadir: 20, izin: 1, sakit: 1, alpha: 0, terlambat: 1 }
    },
    feedbacks: {
      'EMP-001': { komunikasi: 5, inisiatif: 5, kolaborasi: 5, etika: 5, catatan: 'Performa terbaik bulan November.' },
      'EMP-002': { komunikasi: 5, inisiatif: 4, kolaborasi: 4, etika: 5, catatan: 'Stabil dan kooperatif.' },
      'EMP-003': { komunikasi: 4, inisiatif: 4, kolaborasi: 4, etika: 4, catatan: 'Cukup baik, tingkatkan upselling.' }
    }
  },
  '2026-10': {
    targets: { 'EMP-001': 28000000, 'EMP-002': 28000000, 'EMP-003': 28000000 },
    salesLogs: [
      { id: 'SLS-001', empId: 'EMP-001', tanggal: '2026-10-30', nominal: 28400000, catatan: 'Rekap Penjualan Oktober 2026' },
      { id: 'SLS-002', empId: 'EMP-002', tanggal: '2026-10-30', nominal: 25100000, catatan: 'Rekap Penjualan Oktober 2026' },
      { id: 'SLS-003', empId: 'EMP-003', tanggal: '2026-10-30', nominal: 21800000, catatan: 'Rekap Penjualan Oktober 2026' }
    ],
    attendance: {
      'EMP-001': { hadir: 22, izin: 0, sakit: 0, alpha: 0, terlambat: 0 },
      'EMP-002': { hadir: 21, izin: 0, sakit: 1, alpha: 0, terlambat: 1 },
      'EMP-003': { hadir: 20, izin: 2, sakit: 0, alpha: 0, terlambat: 1 }
    },
    feedbacks: {
      'EMP-001': { komunikasi: 5, inisiatif: 5, kolaborasi: 4, etika: 5, catatan: 'Konsisten melampaui target.' },
      'EMP-002': { komunikasi: 4, inisiatif: 4, kolaborasi: 5, etika: 4, catatan: 'Membantu training produk baru.' },
      'EMP-003': { komunikasi: 4, inisiatif: 3, kolaborasi: 4, etika: 4, catatan: 'Perlu lebih percaya diri menawarkan bundling.' }
    }
  }
};

// State Aplikasi
let currentUser = null;
let currentPeriod = '2026-12';
let currentTab = 'dashboard';
let periodData = JSON.parse(JSON.stringify(INITIAL_PERIOD_DATA));
let clockLogs = {};
let timeOffRequests = [
  { id: 'TO-001', empId: 'EMP-002', jenis: 'Izin', tanggal: '2026-12-10', durasi: 1, alasan: 'Keperluan keluarga mendadak', status: 'Disetujui' },
  { id: 'TO-002', empId: 'EMP-003', jenis: 'Cuti Tahunan', tanggal: '2026-12-18', durasi: 1, alasan: 'Acara wisuda adik di luar kota', status: 'Menunggu' }
];
let hrDecisions = {
  'EMP-001': { status: 'Bonus Penuh 100% + Kandidat Best BA', persenBonus: 100, catatan: 'Disahkan HR: Konsisten melampaui target & nihil pelanggaran.', disahkanOleh: 'Keysha Adelia Shafira (HR)' }
};
let storeAnnouncement = {
  judul: 'Memo Operasional Akhir Tahun & Batas Input Feedback KPI',
  isi: 'Seluruh Beauty Advisor wajib melakukan Live Clock-In maksimal 10 menit sebelum shift dan rutin menginput laporan penjualan harian. Cut-off perhitungan KPI otomatis dilakukan setiap tanggal 28 pukul 17.00 WIB.',
  updatedBy: 'Keysha Adelia Shafira (HR Admin)',
  updatedAt: '14 Des 2026'
};
let activeChart = null;

/* ==========================================================================
   2. MESIN KALKULASI KPI OTOMATIS (BOBOT 60% / 20% / 20%)
   ========================================================================== */
function calculateEmployeeKPI(empId, period = currentPeriod) {
  const pData = periodData[period];
  const target = pData.targets[empId] || 30000000;
  const totalPenjualan = pData.salesLogs
    .filter(s => s.empId === empId)
    .reduce((sum, item) => sum + Number(item.nominal), 0);

  const rawSalesPct = target > 0 ? (totalPenjualan / target) * 100 : 0;
  const kpi1 = Math.min(100, Number(rawSalesPct.toFixed(2)));

  const att = pData.attendance[empId] || { hadir: 22, izin: 0, sakit: 0, alpha: 0, terlambat: 0 };
  const rawKpi2 = 100 - (att.alpha * 10) - (att.terlambat * 2);
  const kpi2 = Math.max(0, Math.min(100, Number(rawKpi2.toFixed(2))));

  const empSalesLogs = pData.salesLogs.filter(s => s.empId === empId);
  const uniqueReportDays = new Set(empSalesLogs.map(s => s.tanggal)).size;
  const targetReportDays = Math.max(1, Number(att.hadir) || 1);
  const rawReportPct = (uniqueReportDays / targetReportDays) * 100;
  const kpi3 = Math.min(100, Number(rawReportPct.toFixed(2)));

  const totalSkor = Number(((kpi1 * 0.60) + (kpi2 * 0.20) + (kpi3 * 0.20)).toFixed(2));

  let predikat = 'Poor';
  let badgeClass = 'bg-rose-100 text-rose-700 border-rose-200';
  let defaultBonusPct = 0;

  if (totalSkor >= 90) {
    predikat = 'Excellent';
    badgeClass = 'bg-emerald-100 text-emerald-700 border-emerald-200';
    defaultBonusPct = 100;
  } else if (totalSkor >= 80) {
    predikat = 'Good';
    badgeClass = 'bg-blue-100 text-blue-700 border-blue-200';
    defaultBonusPct = 50;
  } else if (totalSkor >= 70) {
    predikat = 'Need Improvement';
    badgeClass = 'bg-amber-100 text-amber-700 border-amber-200';
    defaultBonusPct = 0;
  }

  const hrOverride = period === '2026-12' ? hrDecisions[empId] : null;
  const finalBonusPct = hrOverride ? Number(hrOverride.persenBonus) : defaultBonusPct;

  return {
    empId, target, totalPenjualan, rawSalesPct: Number(rawSalesPct.toFixed(1)),
    kpi1, kpi2, kpi3, uniqueReportDays, targetReportDays, rawReportPct: Number(rawReportPct.toFixed(1)),
    totalSkor, predikat, badgeClass,
    defaultBonusPct, finalBonusPct, hrOverride,
    att
  };
}

function formatRupiah(angka) {
  return 'Rp ' + Number(angka || 0).toLocaleString('id-ID');
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const styles = type === 'error'
    ? 'bg-rose-600 text-white border-rose-500'
    : 'bg-slate-900 text-white border-peonia-400';
  toast.className = `pointer-events-auto px-4 py-3 rounded-2xl shadow-xl border text-xs font-semibold flex items-center gap-2.5 transform transition-all duration-300 translate-y-0 ${styles}`;
  toast.innerHTML = `<i data-lucide="${type === 'error' ? 'alert-circle' : 'check-circle-2'}" class="w-4 h-4 text-peonia-300 shrink-0"></i><span>${message}</span>`;
  container.appendChild(toast);
  lucide.createIcons();
  setTimeout(() => {
    toast.classList.add('opacity-0', '-translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

/* ==========================================================================
   3. AUTENTIKASI & NAVIGASI PERAN (RBAC)
   ========================================================================== */
document.getElementById('login-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const identifier = document.getElementById('login-email').value.trim().toLowerCase();
  const pass = document.getElementById('login-password').value;
  const roleEl = document.getElementById('login-role');
  const role = roleEl ? roleEl.value : '';
  const err = document.getElementById('login-error');

  if (!role) {
    err.textContent = 'Silakan pilih peran (role) akun Anda terlebih dahulu.';
    err.classList.remove('hidden');
    return;
  }

  const user = USERS.find(
    u => (u.email.toLowerCase() === identifier || u.id.toLowerCase() === identifier)
      && u.password === pass
      && u.role === role
  );

  if (!user) {
    err.textContent = 'Username/email, kata sandi, atau peran (role) tidak sesuai. Silakan periksa kembali.';
    err.classList.remove('hidden');
    document.getElementById('login-password').value = '';
    return;
  }

  err.classList.add('hidden');
  loginAs(user);
  showToast(`Login berhasil sebagai ${user.nama} (${user.role.toUpperCase()})`);
});

// Akses cepat dinonaktifkan demi keamanan RBAC (setiap pengguna wajib login manual)
function quickLogin() {
  const err = document.getElementById('login-error');
  if (err) {
    err.textContent = 'Akses cepat dinonaktifkan. Silakan login menggunakan email dan kata sandi akun Anda (atau hubungi Admin).';
    err.classList.remove('hidden');
  }
  showToast('Akses cepat dinonaktifkan. Wajib login dengan akun masing-masing.', 'error');
}

// Perpindahan peran langsung dinonaktifkan (wajib logout lalu login ulang)
function switchDemoAccount() {
  showToast('Tidak dapat berpindah akun langsung. Silakan keluar (logout) terlebih dahulu.', 'error');
}

// Sembunyikan otomatis tombol akses cepat & dropdown ganti akun di index.html (jika masih ada)
function enforceStrictLoginUI() {
  // Sembunyikan dropdown role-quick-switch di header aplikasi
  const quickSwitch = document.getElementById('role-quick-switch');
  if (quickSwitch) {
    quickSwitch.disabled = true;
    quickSwitch.classList.add('hidden');
    if (quickSwitch.parentElement) {
      quickSwitch.parentElement.classList.add('hidden');
    }
  }

  // Sembunyikan tombol quickLogin pada halaman login
  document.querySelectorAll('[onclick*="quickLogin"]').forEach(btn => {
    btn.classList.add('hidden');
    if (btn.parentElement && btn.parentElement.querySelectorAll('[onclick*="quickLogin"]').length === btn.parentElement.children.length) {
      btn.parentElement.classList.add('hidden');
    }
  });
}

function loginAs(user) {
  currentUser = user;
  currentTab = 'dashboard';
  document.getElementById('login-error').classList.add('hidden');
  document.getElementById('login-view').classList.add('hidden');
  document.getElementById('app-view').classList.remove('hidden');

  document.getElementById('sidebar-avatar').textContent = user.avatar;
  document.getElementById('sidebar-name').textContent = user.nama;
  document.getElementById('sidebar-jabatan').textContent = user.jabatan;

  const badge = document.getElementById('sidebar-role-badge');
  if (user.role === 'pegawai') {
    badge.textContent = 'Pegawai (BA)';
    badge.className = 'inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-peonia-500 text-white';
  } else if (user.role === 'atasan') {
    badge.textContent = 'Atasan / Manager';
    badge.className = 'inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-600 text-white';
  } else if (user.role === 'admin') {
    badge.textContent = 'Administrator';
    badge.className = 'inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-white';
  } else {
    badge.textContent = 'HR Admin';
    badge.className = 'inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-600 text-white';
  }

  enforceStrictLoginUI();
  renderSidebar();
  renderAnnouncementBanner();
  renderWorkspace();
}

function logout() {
  currentUser = null;
  const emailInput = document.getElementById('login-email');
  const passInput = document.getElementById('login-password');
  const roleInput = document.getElementById('login-role');
  if (emailInput) emailInput.value = '';
  if (passInput) passInput.value = '';
  if (roleInput) roleInput.value = '';
  document.getElementById('app-view').classList.add('hidden');
  document.getElementById('login-view').classList.remove('hidden');
  enforceStrictLoginUI();
  lucide.createIcons();
}

function changePeriod(val) {
  currentPeriod = val;
  renderWorkspace();
  showToast(`Menampilkan data KPI periode ${val}`);
}

function getMenuByRole(role) {
  if (role === 'pegawai') {
    return [
      { id: 'dashboard', label: 'Dashboard Kinerja Saya', icon: 'layout-dashboard' },
      { id: 'penjualan', label: 'Input Penjualan Harian', icon: 'shopping-bag' },
      { id: 'absensi_cuti', label: 'Live Absensi & Cuti', icon: 'calendar-check' }
    ];
  }
  if (role === 'atasan') {
    return [
      { id: 'dashboard', label: 'Monitoring Tim Toko', icon: 'users' },
      { id: 'feedback', label: 'Audit Kepatuhan Laporan', icon: 'file-check-2' },
      { id: 'approval_cuti', label: 'Persetujuan Time Off', icon: 'clipboard-check' }
    ];
  }
  if (role === 'admin') {
    return [
      { id: 'dashboard', label: 'Executive HR & KPI', icon: 'bar-chart-3' },
      { id: 'manajemen_akun', label: 'Manajemen Akun', icon: 'shield-check' },
      { id: 'target_absensi', label: 'Target & Rekap Absensi', icon: 'sliders-horizontal' },
      { id: 'feedback', label: 'Audit Kepatuhan Laporan', icon: 'file-check-2' },
      { id: 'payroll_hr', label: 'Payroll & Bonus KPI', icon: 'banknote' },
      { id: 'laporan_hr', label: 'Cetak & Export Laporan', icon: 'printer' }
    ];
  }
  return [
    { id: 'dashboard', label: 'Executive HR & KPI', icon: 'bar-chart-3' },
    { id: 'target_absensi', label: 'Target & Rekap Absensi', icon: 'sliders-horizontal' },
    { id: 'payroll_hr', label: 'Payroll & Bonus KPI', icon: 'banknote' },
    { id: 'laporan_hr', label: 'Cetak & Export Laporan', icon: 'printer' }
  ];
}

function renderSidebar() {
  const nav = document.getElementById('sidebar-nav');
  const menus = getMenuByRole(currentUser.role);
  nav.innerHTML = menus.map(m => {
    const active = m.id === currentTab;
    return `
      <button onclick="switchTab('${m.id}')"
        class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
          active
            ? 'bg-gradient-to-r from-peonia-600 to-peonia-500 text-white shadow-md shadow-peonia-500/20'
            : 'text-slate-600 hover:bg-peonia-50 hover:text-peonia-700'
        }">
        <i data-lucide="${m.icon}" class="w-4 h-4 shrink-0"></i>
        <span>${m.label}</span>
      </button>
    `;
  }).join('');
  lucide.createIcons();
}

function switchTab(tabId) {
  if (!currentUser) return;
  const allowedTabs = getMenuByRole(currentUser.role).map(m => m.id);
  if (!allowedTabs.includes(tabId)) {
    showToast('Akses ditolak: Anda tidak memiliki izin untuk menu ini.', 'error');
    return;
  }
  currentTab = tabId;
  renderSidebar();
  renderWorkspace();
}

/* ==========================================================================
   4. PENGUMUMAN TOKO (INTERNAL MEMO)
   ========================================================================== */
function renderAnnouncementBanner() {
  const banner = document.getElementById('announcement-banner');
  const isHR = currentUser && (currentUser.role === 'hr' || currentUser.role === 'admin');
  banner.innerHTML = `
    <div class="max-w-7xl mx-auto rounded-2xl bg-gradient-to-r from-peonia-50 via-white to-rose-50 border border-peonia-200/80 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex items-start gap-3">
        <div class="w-8 h-8 rounded-xl bg-peonia-500 text-white flex items-center justify-center shrink-0 mt-0.5">
          <i data-lucide="megaphone" class="w-4 h-4"></i>
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-peonia-100 text-peonia-700">Pengumuman Toko</span>
            <span class="font-bold text-xs text-slate-900">${storeAnnouncement.judul}</span>
          </div>
          <p class="text-xs text-slate-600 mt-1 leading-relaxed">${storeAnnouncement.isi}</p>
        </div>
      </div>
      ${isHR ? `
        <button onclick="openAnnouncementModal()" class="shrink-0 px-3 py-1.5 rounded-xl bg-white border border-peonia-200 hover:bg-peonia-50 text-peonia-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
          <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
          <span>Ubah Pengumuman</span>
        </button>
      ` : ''}
    </div>
  `;
  lucide.createIcons();
}

function openAnnouncementModal() {
  document.getElementById('ann-title-input').value = storeAnnouncement.judul;
  document.getElementById('ann-body-input').value = storeAnnouncement.isi;
  const modal = document.getElementById('announcement-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeAnnouncementModal() {
  const modal = document.getElementById('announcement-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function saveAnnouncement(e) {
  e.preventDefault();
  storeAnnouncement.judul = document.getElementById('ann-title-input').value.trim();
  storeAnnouncement.isi = document.getElementById('ann-body-input').value.trim();
  storeAnnouncement.updatedBy = `${currentUser.nama} (${currentUser.role === 'admin' ? 'Admin' : 'HR Admin'})`;
  closeAnnouncementModal();
  renderAnnouncementBanner();
  showToast('Pengumuman toko berhasil diperbarui.');
}

/* ==========================================================================
   5. RENDER WORKSPACE PER PERAN & TAB
   ========================================================================== */
function renderWorkspace() {
  const ws = document.getElementById('workspace');
  const titleEl = document.getElementById('page-title');
  const menus = getMenuByRole(currentUser.role);
  const activeMenu = menus.find(m => m.id === currentTab);
  if (activeMenu) titleEl.textContent = activeMenu.label;

  if (currentUser.role === 'pegawai') {
    if (currentTab === 'dashboard') ws.innerHTML = renderPegawaiDashboard();
    else if (currentTab === 'penjualan') ws.innerHTML = renderPegawaiPenjualan();
    else if (currentTab === 'absensi_cuti') ws.innerHTML = renderPegawaiAbsensiCuti();
  } else if (currentUser.role === 'atasan') {
    if (currentTab === 'dashboard') ws.innerHTML = renderAtasanDashboard();
    else if (currentTab === 'feedback') ws.innerHTML = renderAtasanFeedback();
    else if (currentTab === 'approval_cuti') ws.innerHTML = renderAtasanApprovalCuti();
  } else {
    if (currentTab === 'dashboard') ws.innerHTML = renderHRDashboard();
    else if (currentTab === 'manajemen_akun') ws.innerHTML = renderAdminUsers();
    else if (currentTab === 'target_absensi') ws.innerHTML = renderHRTargetAbsensi();
    else if (currentTab === 'feedback') ws.innerHTML = renderAtasanFeedback();
    else if (currentTab === 'payroll_hr') ws.innerHTML = renderHRPayroll();
    else if (currentTab === 'laporan_hr') ws.innerHTML = renderHRLaporan();
  }

  lucide.createIcons();
  initChartsIfNeeded();
}

/* --- VIEW PEGAWAI (TANPA E-PAYSLIP & TANPA KUDOS) --- */
function renderPegawaiDashboard() {
  const res = calculateEmployeeKPI(currentUser.id);
  const clock = clockLogs[currentUser.id] || { in: null, out: null };

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-8 glass-card rounded-3xl p-6 md:p-7 flex flex-col justify-between">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-peonia-600">Skor Akhir KPI • Periode ${currentPeriod}</span>
            <div class="flex items-baseline gap-3 mt-1">
              <span class="text-4xl md:text-5xl font-extrabold text-slate-900">${res.totalSkor.toFixed(2)}</span>
              <span class="text-sm font-semibold text-slate-400">/ 100.00</span>
              <span class="px-3 py-1 rounded-full text-xs font-bold border ${res.badgeClass}">${res.predikat}</span>
            </div>
            <p class="text-xs text-slate-500 mt-2">
              Rumus: (KPI 1 × 60%) + (KPI 2 × 20%) + (KPI 3 × 20%) • Status: <strong class="text-peonia-700">${res.hrOverride ? res.hrOverride.status : 'Evaluasi Aktif'}</strong>
            </p>
          </div>
          <button onclick="openDetailDrawer('${currentUser.id}')" class="px-4 py-2 rounded-xl bg-peonia-50 hover:bg-peonia-100 text-peonia-700 text-xs font-bold border border-peonia-200 transition cursor-pointer">
            Lihat Rincian Perhitungan
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-peonia-100">
          <div class="p-4 rounded-2xl bg-peonia-50/60 border border-peonia-100">
            <div class="flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>KPI 1 • Penjualan</span>
              <span class="text-peonia-600 font-bold">60%</span>
            </div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${res.kpi1.toFixed(2)}</div>
            <div class="text-[11px] text-slate-500 mt-1">${formatRupiah(res.totalPenjualan)} / ${formatRupiah(res.target)}</div>
          </div>

          <div class="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
            <div class="flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>KPI 2 • Kedisiplinan</span>
              <span class="text-emerald-600 font-bold">20%</span>
            </div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${res.kpi2.toFixed(2)}</div>
            <div class="text-[11px] text-slate-500 mt-1">Alpha: ${res.att.alpha}x • Telat: ${res.att.terlambat}x</div>
          </div>

          <div class="p-4 rounded-2xl bg-violet-50/60 border border-violet-100">
            <div class="flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>KPI 3 • Kepatuhan Lapor</span>
              <span class="text-violet-600 font-bold">20%</span>
            </div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${res.kpi3.toFixed(2)}</div>
            <div class="text-[11px] text-slate-500 mt-1">${res.uniqueReportDays} / ${res.targetReportDays} hari hadir</div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-4 glass-card rounded-3xl p-6 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-peonia-600">Live Attendance</span>
            <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Store GPS Aktif
            </span>
          </div>
          <h3 class="text-lg font-bold text-slate-900 mt-2">Presensi Shift Toko</h3>
          <p class="text-xs text-slate-500 mt-0.5">Shift Pagi • 09:00 – 18:00 WIB</p>

          <div class="grid grid-cols-2 gap-3 my-5">
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <div class="text-[11px] text-slate-400">Clock-In</div>
              <div class="text-base font-extrabold text-slate-800 mt-0.5">${clock.in || '--:--'}</div>
            </div>
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <div class="text-[11px] text-slate-400">Clock-Out</div>
              <div class="text-base font-extrabold text-slate-800 mt-0.5">${clock.out || '--:--'}</div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <button onclick="handleClock('in')" ${clock.in ? 'disabled' : ''}
            class="py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${clock.in ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-peonia-600 hover:bg-peonia-700 text-white shadow-md shadow-peonia-500/20'}">
            Clock In Sekarang
          </button>
          <button onclick="handleClock('out')" ${!clock.in || clock.out ? 'disabled' : ''}
            class="py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${!clock.in || clock.out ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-800 hover:bg-slate-900 text-white'}">
            Clock Out
          </button>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 glass-card rounded-3xl p-6">
        <h3 class="font-bold text-slate-900 text-sm mb-4">Tren Skor KPI 3 Bulan Terakhir</h3>
        <div class="h-60"><canvas id="pegawaiTrendChart"></canvas></div>
      </div>
      <div class="lg:col-span-5 glass-card rounded-3xl p-6 flex flex-col justify-between">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-violet-600">Kalkulasi Otomatis • Bebas Bias</span>
          <h3 class="font-bold text-slate-900 text-base mt-1">Kepatuhan Input Laporan Harian (KPI 3)</h3>
          <div class="mt-4 p-4 rounded-2xl bg-violet-50/70 border border-violet-200/70 text-xs text-slate-700 leading-relaxed">
            Dihitung otomatis dari <strong>jumlah hari unik</strong> Anda menginput laporan penjualan harian dibandingkan total hari hadir pada periode <strong>${currentPeriod}</strong>.
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2.5 mt-4 text-xs">
          <div class="p-2.5 rounded-xl bg-slate-50 flex justify-between"><span>Hari Lapor:</span><strong>${res.uniqueReportDays} hari</strong></div>
          <div class="p-2.5 rounded-xl bg-slate-50 flex justify-between"><span>Hari Hadir:</span><strong>${res.targetReportDays} hari</strong></div>
          <div class="p-2.5 rounded-xl bg-slate-50 flex justify-between"><span>Persentase:</span><strong>${res.rawReportPct}%</strong></div>
          <div class="p-2.5 rounded-xl bg-slate-50 flex justify-between"><span>Skor KPI 3:</span><strong>${res.kpi3.toFixed(2)}</strong></div>
        </div>
      </div>
    </div>
  `;
}

function renderPegawaiPenjualan() {
  const logs = periodData[currentPeriod].salesLogs.filter(s => s.empId === currentUser.id);
  const res = calculateEmployeeKPI(currentUser.id);

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-5 glass-card rounded-3xl p-6">
        <h3 class="font-bold text-slate-900 text-base">Catat Penjualan Harian</h3>
        <p class="text-xs text-slate-500 mt-1">Setiap transaksi otomatis memperbarui skor KPI 1 Anda.</p>

        <form onsubmit="submitSalesLog(event)" class="mt-5 space-y-4">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Tanggal Transaksi</label>
            <input id="sales-date" type="date" value="2026-12-14" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-peonia-400" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Nominal Penjualan (Rp)</label>
            <input id="sales-nominal" type="number" min="10000" step="1000" placeholder="Contoh: 2500000" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-peonia-400" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Keterangan Produk / Promo</label>
            <input id="sales-note" type="text" placeholder="Contoh: Paket Skincare & Lip Velvet" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-peonia-400" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Upload Bukti (Foto Struk / PDF)</label>
            <input id="sales-proof" type="file" accept="image/*,.pdf" required
              class="w-full px-3 py-2 rounded-xl border border-dashed border-peonia-300 bg-peonia-50/40 text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-peonia-600 file:text-white hover:file:bg-peonia-700 cursor-pointer" />
            <p class="text-[11px] text-slate-400 mt-1">Wajib dilampirkan agar atasan dapat memverifikasi laporan Anda.</p>
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-peonia-600 hover:bg-peonia-700 text-white text-xs font-bold shadow-md shadow-peonia-500/20 cursor-pointer">
            Simpan &amp; Hitung Ulang KPI
          </button>
        </form>
      </div>

      <div class="lg:col-span-7 glass-card rounded-3xl p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 class="font-bold text-slate-900 text-base">Riwayat Penjualan (${currentPeriod})</h3>
            <p class="text-xs text-slate-500">Total: <strong>${formatRupiah(res.totalPenjualan)}</strong> dari Target <strong>${formatRupiah(res.target)}</strong> (${res.rawSalesPct}%)</p>
          </div>
          <span class="px-3 py-1 rounded-full bg-peonia-100 text-peonia-700 text-xs font-bold">Skor KPI 1: ${res.kpi1.toFixed(2)}</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-slate-100 text-slate-400 uppercase">
                <th class="py-3">Tanggal</th>
                <th class="py-3">Keterangan</th>
                <th class="py-3 text-right">Nominal</th>
                <th class="py-3 text-right">Bukti</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${logs.map(l => `
                <tr>
                  <td class="py-3 font-medium text-slate-600 whitespace-nowrap">${l.tanggal}</td>
                  <td class="py-3 text-slate-800">${l.catatan}</td>
                  <td class="py-3 text-right font-bold text-peonia-700 whitespace-nowrap">${formatRupiah(l.nominal)}</td>
                  <td class="py-3 text-right whitespace-nowrap">
                    ${l.buktiNama || l.buktiData
                      ? `<button onclick="openProofModal('${l.id}')" class="px-2.5 py-1 rounded-lg bg-peonia-50 hover:bg-peonia-100 text-peonia-700 border border-peonia-200 font-semibold inline-flex items-center gap-1 cursor-pointer"><i data-lucide="eye" class="w-3 h-3"></i><span>Lihat</span></button>`
                      : '<span class="text-slate-400 italic">-</span>'
                    }
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderPegawaiAbsensiCuti() {
  const myRequests = timeOffRequests.filter(r => r.empId === currentUser.id);
  const att = periodData[currentPeriod].attendance[currentUser.id];

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-5 glass-card rounded-3xl p-6">
        <h3 class="font-bold text-slate-900 text-base">Ajukan Cuti / Izin (Time Off)</h3>
        <p class="text-xs text-slate-500 mt-1">Pengajuan yang disetujui atasan tidak memotong skor kedisiplinan KPI 2.</p>

        <form onsubmit="submitTimeOff(event)" class="mt-5 space-y-4">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Jenis Pengajuan</label>
            <select id="to-jenis" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-peonia-400">
              <option value="Cuti Tahunan">Cuti Tahunan</option>
              <option value="Izin">Izin Keperluan Mendesak</option>
              <option value="Sakit">Sakit (Dengan Surat Dokter)</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Tanggal Mulai</label>
              <input id="to-date" type="date" value="2026-12-20" required class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Durasi (Hari)</label>
              <input id="to-days" type="number" min="1" max="5" value="1" required class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm outline-none" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Alasan Pengajuan</label>
            <textarea id="to-reason" rows="2" required placeholder="Tuliskan alasan singkat..." class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-peonia-400"></textarea>
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-peonia-600 hover:bg-peonia-700 text-white text-xs font-bold cursor-pointer">
            Kirim Pengajuan ke Store Manager
          </button>
        </form>
      </div>

      <div class="lg:col-span-7 space-y-6">
        <div class="glass-card rounded-3xl p-6">
          <h3 class="font-bold text-slate-900 text-sm mb-3">Rekap Kehadiran Periode ${currentPeriod}</h3>
          <div class="grid grid-cols-5 gap-2 text-center">
            <div class="p-3 rounded-2xl bg-emerald-50"><div class="text-lg font-extrabold text-emerald-700">${att.hadir}</div><div class="text-[11px] text-slate-500">Hadir</div></div>
            <div class="p-3 rounded-2xl bg-blue-50"><div class="text-lg font-extrabold text-blue-700">${att.izin}</div><div class="text-[11px] text-slate-500">Izin</div></div>
            <div class="p-3 rounded-2xl bg-violet-50"><div class="text-lg font-extrabold text-violet-700">${att.sakit}</div><div class="text-[11px] text-slate-500">Sakit</div></div>
            <div class="p-3 rounded-2xl bg-amber-50"><div class="text-lg font-extrabold text-amber-700">${att.terlambat}</div><div class="text-[11px] text-slate-500">Telat (-2)</div></div>
            <div class="p-3 rounded-2xl bg-rose-50"><div class="text-lg font-extrabold text-rose-700">${att.alpha}</div><div class="text-[11px] text-slate-500">Alpha (-10)</div></div>
          </div>
        </div>

        <div class="glass-card rounded-3xl p-6">
          <h3 class="font-bold text-slate-900 text-sm mb-3">Status Pengajuan Time Off Saya</h3>
          <div class="space-y-2.5">
            ${myRequests.length ? myRequests.map(r => `
              <div class="p-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3">
                <div>
                  <div class="font-bold text-xs text-slate-800">${r.jenis} • ${r.tanggal} (${r.durasi} hari)</div>
                  <div class="text-[11px] text-slate-500 mt-0.5">${r.alasan}</div>
                </div>
                <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${
                  r.status === 'Disetujui' ? 'bg-emerald-100 text-emerald-700' : r.status === 'Ditolak' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                }">${r.status}</span>
              </div>
            `).join('') : '<p class="text-xs text-slate-400">Belum ada riwayat pengajuan cuti/izin.</p>'}
          </div>
        </div>
      </div>
    </div>
  `;
}

/* --- VIEW ADMIN: MANAJEMEN AKUN --- */
function renderAdminUsers() {
  return `
    <div class="glass-card rounded-3xl p-6">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="font-bold text-slate-900 text-base">Manajemen Data Karyawan &amp; Hak Akses (RBAC)</h3>
          <p class="text-xs text-slate-500 mt-0.5">Admin dapat menambah, mengubah, atau menghapus data karyawan beserta akun login &amp; perannya.</p>
        </div>
        <div class="flex items-center gap-2.5">
          <span class="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">${USERS.length} Akun Aktif</span>
          <button onclick="openUserModal()" class="px-4 py-2 rounded-xl bg-peonia-600 hover:bg-peonia-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer">
            <i data-lucide="user-plus" class="w-4 h-4"></i>
            <span>Tambah Karyawan</span>
          </button>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="border-b border-slate-100 text-slate-400 uppercase">
              <th class="py-3">ID</th>
              <th class="py-3">Nama Lengkap</th>
              <th class="py-3">Username / Email</th>
              <th class="py-3">Jabatan</th>
              <th class="py-3">Peran (Role)</th>
              <th class="py-3">Bergabung</th>
              <th class="py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${USERS.map(u => `
              <tr>
                <td class="py-3.5 font-mono text-slate-500">${u.id}</td>
                <td class="py-3.5 font-bold text-slate-900">${u.nama}</td>
                <td class="py-3.5 text-slate-600">${u.email}</td>
                <td class="py-3.5 text-slate-700">${u.jabatan}</td>
                <td class="py-3.5">
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    u.role === 'admin' ? 'bg-slate-800 text-white' :
                    u.role === 'hr' ? 'bg-violet-600 text-white' :
                    u.role === 'atasan' ? 'bg-amber-600 text-white' : 'bg-peonia-500 text-white'
                  }">${u.role}</span>
                </td>
                <td class="py-3.5 text-slate-500">${u.joinDate}</td>
                <td class="py-3.5 text-right whitespace-nowrap space-x-1.5">
                  <button onclick="openUserModal('${u.id}')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer">Edit</button>
                  ${currentUser && currentUser.id === u.id
                    ? '<span class="text-[10px] text-slate-400 italic px-1">Aktif</span>'
                    : `<button onclick="deleteUser('${u.id}')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold cursor-pointer">Hapus</button>`
                  }
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function getInitials(name) {
  const parts = String(name || 'U').trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return parts[0].slice(0, 2).toUpperCase();
}

function openUserModal(empId = null) {
  const modal = document.getElementById('user-modal');
  const title = document.getElementById('user-modal-title');
  const origIdEl = document.getElementById('user-edit-original-id');
  const idInput = document.getElementById('user-id-input');
  const namaInput = document.getElementById('user-nama-input');
  const emailInput = document.getElementById('user-email-input');
  const passInput = document.getElementById('user-password-input');
  const jabatanInput = document.getElementById('user-jabatan-input');
  const roleInput = document.getElementById('user-role-input');
  const joinInput = document.getElementById('user-joindate-input');

  if (empId) {
    const u = USERS.find(item => item.id === empId);
    if (!u) return;
    title.textContent = `Edit Data Karyawan (${u.id})`;
    origIdEl.value = u.id;
    idInput.value = u.id;
    idInput.readOnly = true;
    idInput.classList.add('bg-slate-100');
    namaInput.value = u.nama;
    emailInput.value = u.email;
    passInput.value = u.password;
    jabatanInput.value = u.jabatan;
    roleInput.value = u.role;
    joinInput.value = u.joinDate;
  } else {
    title.textContent = 'Tambah Data Karyawan';
    origIdEl.value = '';
    idInput.value = '';
    idInput.readOnly = false;
    idInput.classList.remove('bg-slate-100');
    namaInput.value = '';
    emailInput.value = '';
    passInput.value = '123';
    jabatanInput.value = '';
    roleInput.value = 'pegawai';
    joinInput.value = '28 Des 2026';
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  lucide.createIcons();
}

function closeUserModal() {
  const modal = document.getElementById('user-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function saveUser(e) {
  e.preventDefault();
  const origId = document.getElementById('user-edit-original-id').value.trim();
  const id = document.getElementById('user-id-input').value.trim();
  const nama = document.getElementById('user-nama-input').value.trim();
  const email = document.getElementById('user-email-input').value.trim();
  const password = document.getElementById('user-password-input').value;
  const jabatan = document.getElementById('user-jabatan-input').value.trim();
  const role = document.getElementById('user-role-input').value;
  const joinDate = document.getElementById('user-joindate-input').value.trim();

  if (origId) {
    const idx = USERS.findIndex(u => u.id === origId);
    if (idx === -1) return;
    USERS[idx] = {
      ...USERS[idx],
      nama,
      email,
      password,
      jabatan,
      role,
      joinDate,
      avatar: getInitials(nama)
    };
    if (currentUser && currentUser.id === origId) {
      currentUser = USERS[idx];
      document.getElementById('sidebar-name').textContent = currentUser.nama;
      document.getElementById('sidebar-jabatan').textContent = currentUser.jabatan;
      document.getElementById('sidebar-avatar').textContent = currentUser.avatar;
    }
    showToast(`Data karyawan ${nama} berhasil diperbarui.`);
  } else {
    const duplicate = USERS.some(u => u.id.toLowerCase() === id.toLowerCase() || u.email.toLowerCase() === email.toLowerCase());
    if (duplicate) {
      showToast('ID karyawan atau username/email sudah digunakan!', 'error');
      return;
    }
    const newUser = {
      id,
      nama,
      email,
      password,
      role,
      jabatan,
      avatar: getInitials(nama),
      gajiPokok: role === 'pegawai' ? 4000000 : 0,
      tunjangan: role === 'pegawai' ? 500000 : 0,
      bonusMaksimal: role === 'pegawai' ? 1200000 : 0,
      joinDate
    };
    USERS.push(newUser);

    if (role === 'pegawai') {
      Object.keys(periodData).forEach(p => {
        if (periodData[p].targets[id] === undefined) periodData[p].targets[id] = 30000000;
        if (!periodData[p].attendance[id]) {
          periodData[p].attendance[id] = { hadir: 22, izin: 0, sakit: 0, alpha: 0, terlambat: 0 };
        }
      });
    }
    showToast(`Karyawan baru ${nama} (${role.toUpperCase()}) berhasil ditambahkan.`);
  }

  closeUserModal();
  renderWorkspace();
}

function deleteUser(empId) {
  const u = USERS.find(item => item.id === empId);
  if (!u) return;
  if (currentUser && currentUser.id === empId) {
    showToast('Tidak dapat menghapus akun yang sedang digunakan.', 'error');
    return;
  }
  const idx = USERS.findIndex(item => item.id === empId);
  if (idx !== -1) {
    USERS.splice(idx, 1);
    renderWorkspace();
    showToast(`Data karyawan ${u.nama} telah dihapus.`);
  }
}

/* --- VIEW ATASAN (STORE MANAGER: AULIA ROHMAH) --- */
function renderAtasanDashboard() {
  const pegawais = USERS.filter(u => u.role === 'pegawai');
  const rows = pegawais.map(p => ({ user: p, kpi: calculateEmployeeKPI(p.id) })).sort((a, b) => b.kpi.totalSkor - a.kpi.totalSkor);
  const avgTeam = (rows.reduce((s, r) => s + r.kpi.totalSkor, 0) / rows.length).toFixed(2);

  return `
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="glass-card rounded-2xl p-5">
        <div class="text-xs text-slate-500">Rata-rata KPI Tim Toko</div>
        <div class="text-3xl font-extrabold text-slate-900 mt-1">${avgTeam}</div>
      </div>
      <div class="glass-card rounded-2xl p-5">
        <div class="text-xs text-slate-500">Top Performer Bulan Ini</div>
        <div class="text-lg font-extrabold text-peonia-600 mt-1">${rows[0].user.nama} (${rows[0].kpi.totalSkor})</div>
      </div>
      <div class="glass-card rounded-2xl p-5">
        <div class="text-xs text-slate-500">Pengajuan Time Off Menunggu</div>
        <div class="text-3xl font-extrabold text-amber-600 mt-1">${timeOffRequests.filter(t => t.status === 'Menunggu').length}</div>
      </div>
    </div>

    <div class="glass-card rounded-3xl p-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-bold text-slate-900 text-base">Peringkat &amp; Rincian Kinerja Beauty Advisor</h3>
        <button onclick="switchTab('feedback')" class="px-3.5 py-2 rounded-xl bg-peonia-600 text-white text-xs font-bold cursor-pointer">Audit Kepatuhan Laporan</button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="border-b border-slate-100 text-slate-400 uppercase">
              <th class="py-3">Rank</th>
              <th class="py-3">Karyawan</th>
              <th class="py-3 text-right">KPI 1 (60%)</th>
              <th class="py-3 text-right">KPI 2 (20%)</th>
              <th class="py-3 text-right">KPI 3 (20%)</th>
              <th class="py-3 text-right">Skor Akhir</th>
              <th class="py-3">Predikat</th>
              <th class="py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${rows.map((r, idx) => `
              <tr>
                <td class="py-3.5 font-extrabold text-slate-400">#${idx + 1}</td>
                <td class="py-3.5 font-bold text-slate-900">${r.user.nama}</td>
                <td class="py-3.5 text-right">${r.kpi.kpi1.toFixed(2)}</td>
                <td class="py-3.5 text-right">${r.kpi.kpi2.toFixed(2)}</td>
                <td class="py-3.5 text-right">${r.kpi.kpi3.toFixed(2)}</td>
                <td class="py-3.5 text-right font-extrabold text-slate-900">${r.kpi.totalSkor.toFixed(2)}</td>
                <td class="py-3.5"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${r.kpi.badgeClass}">${r.kpi.predikat}</span></td>
                <td class="py-3.5 text-right">
                  <button onclick="openDetailDrawer('${r.user.id}')" class="text-peonia-600 font-bold hover:underline cursor-pointer">Detail</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAtasanFeedback() {
  const pegawais = USERS.filter(u => u.role === 'pegawai');
  const rows = pegawais.map(p => ({ user: p, kpi: calculateEmployeeKPI(p.id) }));

  return `
    <div class="glass-card rounded-3xl p-6">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 class="font-bold text-slate-900 text-base">Audit Kepatuhan Input Laporan Harian (KPI 3 — Bobot 20%)</h3>
          <p class="text-xs text-slate-500 mt-1">100% dihitung otomatis dari <strong>jumlah tanggal unik input penjualan</strong> dibagi <strong>jumlah hari hadir</strong> (tanpa penilaian subjektif). Rumus: <span class="font-mono">min(100, (Hari Lapor / Hari Hadir) × 100)</span>.</p>
        </div>
        <span class="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold">Periode ${currentPeriod}</span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="border-b border-slate-100 text-slate-400 uppercase">
              <th class="py-3">Karyawan</th>
              <th class="py-3 text-right">Hari Lapor (Unik)</th>
              <th class="py-3 text-right">Hari Hadir</th>
              <th class="py-3 text-right">Persentase</th>
              <th class="py-3 text-right">Skor KPI 3</th>
              <th class="py-3 text-right">Kontribusi (20%)</th>
              <th class="py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${rows.map(r => `
              <tr>
                <td class="py-3.5 font-bold text-slate-900">${r.user.nama}</td>
                <td class="py-3.5 text-right font-semibold text-slate-700">${r.kpi.uniqueReportDays} hari</td>
                <td class="py-3.5 text-right text-slate-600">${r.kpi.targetReportDays} hari</td>
                <td class="py-3.5 text-right text-slate-600">${r.kpi.rawReportPct}%</td>
                <td class="py-3.5 text-right font-extrabold text-violet-700">${r.kpi.kpi3.toFixed(2)}</td>
                <td class="py-3.5 text-right font-bold text-slate-900">${(r.kpi.kpi3 * 0.2).toFixed(2)} poin</td>
                <td class="py-3.5 text-right">
                  <button onclick="openDetailDrawer('${r.user.id}')" class="text-peonia-600 font-bold hover:underline cursor-pointer">Detail</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="glass-card rounded-3xl p-6">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 class="font-bold text-slate-900 text-base">Daftar Inputan &amp; Bukti Penjualan Harian (${currentPeriod})</h3>
          <p class="text-xs text-slate-500 mt-0.5">Klik <strong>Cek Bukti</strong> pada setiap baris untuk memverifikasi foto struk / PDF yang diunggah karyawan.</p>
        </div>
        <span class="px-3 py-1 rounded-full bg-peonia-100 text-peonia-700 text-xs font-bold">${periodData[currentPeriod].salesLogs.length} Laporan</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="border-b border-slate-100 text-slate-400 uppercase">
              <th class="py-3">Tanggal</th>
              <th class="py-3">Karyawan</th>
              <th class="py-3">Keterangan</th>
              <th class="py-3 text-right">Nominal</th>
              <th class="py-3 text-right">Bukti</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${periodData[currentPeriod].salesLogs.map(l => {
              const emp = USERS.find(u => u.id === l.empId);
              return `
                <tr>
                  <td class="py-3 text-slate-600 whitespace-nowrap">${l.tanggal}</td>
                  <td class="py-3 font-bold text-slate-900">${emp ? emp.nama : l.empId}</td>
                  <td class="py-3 text-slate-700">${l.catatan}</td>
                  <td class="py-3 text-right font-bold text-peonia-700 whitespace-nowrap">${formatRupiah(l.nominal)}</td>
                  <td class="py-3 text-right whitespace-nowrap">
                    ${l.buktiNama || l.buktiData
                      ? `<button onclick="openProofModal('${l.id}')" class="px-3 py-1 rounded-lg bg-peonia-600 hover:bg-peonia-700 text-white font-semibold inline-flex items-center gap-1 cursor-pointer"><i data-lucide="file-check-2" class="w-3 h-3"></i><span>Cek Bukti</span></button>`
                      : '<span class="text-slate-400 italic">Tidak ada</span>'
                    }
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAtasanApprovalCuti() {
  return `
    <div class="glass-card rounded-3xl p-6">
      <h3 class="font-bold text-slate-900 text-base mb-4">Daftar Pengajuan Time Off (Cuti / Izin / Sakit)</h3>
      <div class="space-y-3">
        ${timeOffRequests.map(r => {
          const emp = USERS.find(u => u.id === r.empId);
          return `
            <div class="p-4 rounded-2xl border border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div class="font-bold text-sm text-slate-900">${emp ? emp.nama : r.empId} — <span class="text-peonia-600">${r.jenis}</span></div>
                <div class="text-xs text-slate-600 mt-0.5">Tanggal: <strong>${r.tanggal}</strong> (${r.durasi} hari) • Alasan: "${r.alasan}"</div>
              </div>
              <div class="flex items-center gap-2">
                ${r.status === 'Menunggu' ? `
                  <button onclick="decideTimeOff('${r.id}', 'Disetujui')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">Setujui</button>
                  <button onclick="decideTimeOff('${r.id}', 'Ditolak')" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer">Tolak</button>
                ` : `<span class="px-3 py-1 rounded-full text-xs font-bold ${r.status === 'Disetujui' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">${r.status}</span>`}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

/* --- VIEW HR ADMIN (KEYSHA ADELIA SHAFIRA) & ADMIN --- */
function renderHRDashboard() {
  const pegawais = USERS.filter(u => u.role === 'pegawai');
  const results = pegawais.map(p => ({ user: p, kpi: calculateEmployeeKPI(p.id) }));

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 glass-card rounded-3xl p-6">
        <h3 class="font-bold text-slate-900 text-sm mb-4">Perbandingan Komponen KPI Seluruh Karyawan</h3>
        <div class="h-64"><canvas id="hrComparisonChart"></canvas></div>
      </div>
      <div class="lg:col-span-5 glass-card rounded-3xl p-6 flex flex-col justify-between">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-violet-600">Ringkasan Keputusan HR</span>
          <h3 class="font-bold text-slate-900 text-base mt-1">Status Pengesahan Bonus &amp; Pembinaan</h3>
          <p class="text-xs text-slate-500 mt-1">Klik tombol <strong>Audit &amp; Sahkan</strong> pada tabel di bawah untuk menetapkan keputusan resmi HR.</p>
        </div>
        <div class="space-y-2.5 my-4">
          ${results.map(r => `
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
              <div>
                <div class="font-bold text-slate-800">${r.user.nama}</div>
                <div class="text-[11px] text-slate-500">${r.kpi.hrOverride ? r.kpi.hrOverride.status : 'Menunggu Pengesahan HR'}</div>
              </div>
              <span class="px-2.5 py-0.5 rounded-full font-bold border ${r.kpi.badgeClass}">${r.kpi.totalSkor}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="glass-card rounded-3xl p-6">
      <h3 class="font-bold text-slate-900 text-base mb-4">Rekapitulasi KPI &amp; Tindak Lanjut HR (${currentPeriod})</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="border-b border-slate-100 text-slate-400 uppercase">
              <th class="py-3">Karyawan</th>
              <th class="py-3 text-right">KPI 1</th>
              <th class="py-3 text-right">KPI 2</th>
              <th class="py-3 text-right">KPI 3</th>
              <th class="py-3 text-right">Skor Akhir</th>
              <th class="py-3">Predikat</th>
              <th class="py-3">Keputusan HR</th>
              <th class="py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${results.map(r => `
              <tr>
                <td class="py-3.5 font-bold text-slate-900">${r.user.nama}</td>
                <td class="py-3.5 text-right">${r.kpi.kpi1.toFixed(2)}</td>
                <td class="py-3.5 text-right">${r.kpi.kpi2.toFixed(2)}</td>
                <td class="py-3.5 text-right">${r.kpi.kpi3.toFixed(2)}</td>
                <td class="py-3.5 text-right font-extrabold text-slate-900">${r.kpi.totalSkor.toFixed(2)}</td>
                <td class="py-3.5"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${r.kpi.badgeClass}">${r.kpi.predikat}</span></td>
                <td class="py-3.5 text-slate-600">${r.kpi.hrOverride ? r.kpi.hrOverride.status : '<span class="text-slate-400 italic">Default Otomatis</span>'}</td>
                <td class="py-3.5 text-right">
                  <button onclick="openDetailDrawer('${r.user.id}')" class="px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold cursor-pointer">Audit &amp; Sahkan</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderHRTargetAbsensi() {
  const pegawais = USERS.filter(u => u.role === 'pegawai');
  return `
    <div class="glass-card rounded-3xl p-6">
      <h3 class="font-bold text-slate-900 text-base mb-1">Kelola Target Penjualan &amp; Rekap Kedisiplinan (${currentPeriod})</h3>
      <p class="text-xs text-slate-500 mb-5">Perubahan langsung menghitung ulang KPI 1 dan KPI 2 seluruh karyawan.</p>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="border-b border-slate-100 text-slate-400 uppercase">
              <th class="py-3">Karyawan</th>
              <th class="py-3">Target Bulanan (Rp)</th>
              <th class="py-3">Alpha (-10/hari)</th>
              <th class="py-3">Terlambat (-2/kali)</th>
              <th class="py-3 text-right">Simpan</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${pegawais.map(p => {
              const target = periodData[currentPeriod].targets[p.id];
              const att = periodData[currentPeriod].attendance[p.id];
              return `
                <tr>
                  <td class="py-3 font-bold text-slate-900">${p.nama}</td>
                  <td class="py-3"><input id="hr-target-${p.id}" type="number" step="500000" value="${target}" class="px-3 py-1.5 rounded-lg border border-slate-200 w-40" /></td>
                  <td class="py-3"><input id="hr-alpha-${p.id}" type="number" min="0" value="${att.alpha}" class="px-3 py-1.5 rounded-lg border border-slate-200 w-20" /></td>
                  <td class="py-3"><input id="hr-telat-${p.id}" type="number" min="0" value="${att.terlambat}" class="px-3 py-1.5 rounded-lg border border-slate-200 w-20" /></td>
                  <td class="py-3 text-right">
                    <button onclick="saveHRTargetAtt('${p.id}')" class="px-3.5 py-1.5 rounded-xl bg-peonia-600 text-white font-bold cursor-pointer">Update</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderHRPayroll() {
  const pegawais = USERS.filter(u => u.role === 'pegawai');
  return `
    <div class="glass-card rounded-3xl p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="font-bold text-slate-900 text-base">Rekapitulasi Payroll &amp; Bonus Performa KPI (${currentPeriod})</h3>
          <p class="text-xs text-slate-500">Nominal bonus otomatis mengikuti predikat KPI atau keputusan pengesahan HR.</p>
        </div>
        <button onclick="window.print()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer no-print">Cetak Rekap Payroll</button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="border-b border-slate-100 text-slate-400 uppercase">
              <th class="py-3">Karyawan</th>
              <th class="py-3 text-right">Skor KPI</th>
              <th class="py-3 text-right">Gaji + Tunjangan</th>
              <th class="py-3 text-right">% Bonus</th>
              <th class="py-3 text-right">Nominal Bonus</th>
              <th class="py-3 text-right">Total Transfer</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${pegawais.map(p => {
              const res = calculateEmployeeKPI(p.id);
              const base = p.gajiPokok + p.tunjangan;
              const bonus = (p.bonusMaksimal * res.finalBonusPct) / 100;
              return `
                <tr>
                  <td class="py-3.5 font-bold text-slate-900">${p.nama}</td>
                  <td class="py-3.5 text-right font-bold">${res.totalSkor.toFixed(2)} (${res.predikat})</td>
                  <td class="py-3.5 text-right">${formatRupiah(base)}</td>
                  <td class="py-3.5 text-right font-bold text-peonia-600">${res.finalBonusPct}%</td>
                  <td class="py-3.5 text-right font-bold text-emerald-600">${formatRupiah(bonus)}</td>
                  <td class="py-3.5 text-right font-extrabold text-slate-900">${formatRupiah(base + bonus)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderHRLaporan() {
  return renderHRPayroll();
}

/* ==========================================================================
   6. INTERAKSI AKSI, DRAWER & GRAFIK CHART.JS
   ========================================================================== */
function handleClock(type) {
  const now = new Date();
  const jam = now.toTimeString().slice(0, 5);
  if (!clockLogs[currentUser.id]) clockLogs[currentUser.id] = { in: null, out: null };
  clockLogs[currentUser.id][type] = jam;
  renderWorkspace();
  showToast(`Berhasil Clock-${type.toUpperCase()} pada pukul ${jam} WIB`);
}

function submitSalesLog(e) {
  e.preventDefault();
  const tanggal = document.getElementById('sales-date').value;
  const nominal = Number(document.getElementById('sales-nominal').value);
  const catatan = document.getElementById('sales-note').value.trim();
  const fileInput = document.getElementById('sales-proof');
  const file = fileInput && fileInput.files ? fileInput.files[0] : null;

  if (!file) {
    showToast('Mohon lampirkan bukti foto struk atau file PDF terlebih dahulu.', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {
    periodData[currentPeriod].salesLogs.unshift({
      id: 'SLS-' + Date.now(),
      empId: currentUser.id,
      tanggal,
      nominal,
      catatan,
      buktiNama: file.name,
      buktiTipe: file.type || 'application/octet-stream',
      buktiData: reader.result
    });
    renderWorkspace();
    showToast('Penjualan & bukti berhasil disimpan. Skor KPI 1 & KPI 3 diperbarui!');
  };
  reader.onerror = function () {
    showToast('Gagal membaca file bukti. Silakan coba lagi.', 'error');
  };
  reader.readAsDataURL(file);
}

function openProofModal(logId) {
  const log = periodData[currentPeriod].salesLogs.find(s => s.id === logId);
  if (!log) return;
  const emp = USERS.find(u => u.id === log.empId);
  const modal = document.getElementById('proof-modal');
  const titleEl = document.getElementById('proof-modal-title');
  const subEl = document.getElementById('proof-modal-subtitle');
  const bodyEl = document.getElementById('proof-modal-body');

  titleEl.textContent = `Bukti Penjualan — ${emp ? emp.nama : log.empId}`;
  subEl.textContent = `${log.tanggal} • ${formatRupiah(log.nominal)} • ${log.catatan}`;

  if (log.buktiData && log.buktiTipe && log.buktiTipe.startsWith('image/')) {
    bodyEl.innerHTML = `
      <img src="${log.buktiData}" alt="${log.buktiNama || 'Bukti Penjualan'}" class="max-h-[55vh] rounded-2xl border border-slate-200 object-contain shadow-sm" />
      <p class="text-[11px] text-slate-500 mt-3 font-medium">File: ${log.buktiNama || 'lampiran'}</p>
    `;
  } else if (log.buktiData && log.buktiTipe === 'application/pdf') {
    bodyEl.innerHTML = `
      <iframe src="${log.buktiData}" class="w-full h-[55vh] rounded-2xl border border-slate-200"></iframe>
      <a href="${log.buktiData}" download="${log.buktiNama || 'bukti.pdf'}" class="mt-3 px-4 py-2 rounded-xl bg-peonia-50 text-peonia-700 text-xs font-bold border border-peonia-200 hover:bg-peonia-100">Unduh ${log.buktiNama || 'bukti.pdf'}</a>
    `;
  } else {
    bodyEl.innerHTML = `
      <div class="w-full p-6 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center">
        <div class="w-12 h-12 rounded-2xl bg-peonia-100 text-peonia-600 flex items-center justify-center mx-auto mb-3">
          <i data-lucide="file-text" class="w-6 h-6"></i>
        </div>
        <div class="text-sm font-bold text-slate-800">${log.buktiNama || 'Bukti Simulasi'}</div>
        <p class="text-xs text-slate-500 mt-1">Ini adalah data simulasi bawaan. Untuk melihat pratinjau asli, unggah foto struk atau PDF lewat menu <strong>Input Penjualan Harian</strong>.</p>
      </div>
    `;
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  lucide.createIcons();
}

function closeProofModal() {
  const modal = document.getElementById('proof-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function submitTimeOff(e) {
  e.preventDefault();
  timeOffRequests.unshift({
    id: 'TO-' + Date.now(),
    empId: currentUser.id,
    jenis: document.getElementById('to-jenis').value,
    tanggal: document.getElementById('to-date').value,
    durasi: Number(document.getElementById('to-days').value),
    alasan: document.getElementById('to-reason').value.trim(),
    status: 'Menunggu'
  });
  renderWorkspace();
  showToast('Pengajuan Time Off terkirim ke Store Manager.');
}

function decideTimeOff(id, status) {
  const item = timeOffRequests.find(t => t.id === id);
  if (item) {
    item.status = status;
    renderWorkspace();
    showToast(`Pengajuan ${item.jenis} telah ${status.toLowerCase()}.`);
  }
}

function saveHRTargetAtt(empId) {
  periodData[currentPeriod].targets[empId] = Number(document.getElementById(`hr-target-${empId}`).value);
  periodData[currentPeriod].attendance[empId].alpha = Number(document.getElementById(`hr-alpha-${empId}`).value);
  periodData[currentPeriod].attendance[empId].terlambat = Number(document.getElementById(`hr-telat-${empId}`).value);
  showToast('Target & data kedisiplinan diperbarui.');
}

/* --- SLIDE-OVER DETAIL DRAWER & KEPUTUSAN RESMI HR --- */
function openDetailDrawer(empId) {
  const emp = USERS.find(u => u.id === empId);
  const res = calculateEmployeeKPI(empId);
  const isHR = currentUser.role === 'hr' || currentUser.role === 'admin';

  document.getElementById('drawer-title').textContent = `${emp.nama} (${emp.id})`;
  document.getElementById('drawer-body').innerHTML = `
    <div class="p-4 rounded-2xl bg-peonia-50/70 border border-peonia-100 flex items-center justify-between">
      <div>
        <div class="text-xs text-slate-500">Total Skor KPI (${currentPeriod})</div>
        <div class="text-3xl font-extrabold text-slate-900 mt-0.5">${res.totalSkor.toFixed(2)}</div>
      </div>
      <span class="px-3 py-1 rounded-full text-xs font-bold border ${res.badgeClass}">${res.predikat}</span>
    </div>

    <div class="space-y-2.5 text-xs">
      <div class="p-3.5 rounded-2xl border border-slate-100">
        <div class="font-bold text-slate-800">1. KPI Penjualan (Bobot 60%) = ${res.kpi1.toFixed(2)}</div>
        <div class="text-slate-500 mt-1">Realisasi ${formatRupiah(res.totalPenjualan)} dari target ${formatRupiah(res.target)} (Cap maks 100). Kontribusi: <strong>${(res.kpi1 * 0.6).toFixed(2)} poin</strong>.</div>
      </div>
      <div class="p-3.5 rounded-2xl border border-slate-100">
        <div class="font-bold text-slate-800">2. KPI Kedisiplinan (Bobot 20%) = ${res.kpi2.toFixed(2)}</div>
        <div class="text-slate-500 mt-1">100 - (${res.att.alpha} Alpha × 10) - (${res.att.terlambat} Telat × 2). Kontribusi: <strong>${(res.kpi2 * 0.2).toFixed(2)} poin</strong>.</div>
      </div>
      <div class="p-3.5 rounded-2xl border border-slate-100">
        <div class="font-bold text-slate-800">3. KPI Kepatuhan Laporan Harian (Bobot 20%) = ${res.kpi3.toFixed(2)}</div>
        <div class="text-slate-500 mt-1">(${res.uniqueReportDays} hari lapor / ${res.targetReportDays} hari hadir) × 100 (Cap maks 100). Kontribusi: <strong>${(res.kpi3 * 0.2).toFixed(2)} poin</strong>.</div>
      </div>
    </div>

    ${isHR ? `
      <form onsubmit="saveHRDecision(event, '${empId}')" class="p-4 rounded-2xl bg-violet-50/70 border border-violet-200 space-y-3">
        <div class="text-xs font-bold uppercase tracking-wider text-violet-700">Pengesahan Resmi Keputusan HR</div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Status Tindak Lanjut HR</label>
          <select id="hr-dec-status" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs">
            <option value="Bonus Penuh 100% + Kandidat Best BA">Bonus Penuh 100% + Kandidat Best BA</option>
            <option value="Bonus Standar 50% (Good Performance)">Bonus Standar 50% (Good Performance)</option>
            <option value="Tanpa Bonus + Coaching 1-on-1">Tanpa Bonus + Coaching 1-on-1</option>
            <option value="Pembinaan & Surat Peringatan 1 (SP1)">Pembinaan & Surat Peringatan 1 (SP1)</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Persentase Pencairan Bonus (%)</label>
          <input id="hr-dec-pct" type="number" min="0" max="150" value="${res.finalBonusPct}" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Catatan Resmi HR</label>
          <textarea id="hr-dec-note" rows="2" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs">${res.hrOverride ? res.hrOverride.catatan : ''}</textarea>
        </div>
        <button type="submit" class="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold cursor-pointer">
          Sahkan Keputusan HR
        </button>
      </form>
    ` : ''}
  `;

  document.getElementById('detail-drawer-backdrop').classList.remove('hidden');
  document.getElementById('detail-drawer').classList.remove('translate-x-full');
  lucide.createIcons();
}

function closeDetailDrawer() {
  document.getElementById('detail-drawer-backdrop').classList.add('hidden');
  document.getElementById('detail-drawer').classList.add('translate-x-full');
}

function saveHRDecision(e, empId) {
  e.preventDefault();
  hrDecisions[empId] = {
    status: document.getElementById('hr-dec-status').value,
    persenBonus: Number(document.getElementById('hr-dec-pct').value),
    catatan: document.getElementById('hr-dec-note').value.trim(),
    disahkanOleh: `${currentUser.nama} (${currentUser.role === 'admin' ? 'Admin' : 'HR'})`
  };
  closeDetailDrawer();
  renderWorkspace();
  showToast('Keputusan resmi HR berhasil disahkan!');
}

function initChartsIfNeeded() {
  if (activeChart) {
    activeChart.destroy();
    activeChart = null;
  }

  const trendCanvas = document.getElementById('pegawaiTrendChart');
  if (trendCanvas) {
    const periods = ['2026-10', '2026-11', '2026-12'];
    const scores = periods.map(p => calculateEmployeeKPI(currentUser.id, p).totalSkor);
    activeChart = new Chart(trendCanvas, {
      type: 'line',
      data: {
        labels: ['Oktober 2026', 'November 2026', 'Desember 2026'],
        datasets: [{
          label: 'Skor Akhir KPI',
          data: scores,
          borderColor: '#E11D63',
          backgroundColor: 'rgba(244, 63, 126, 0.15)',
          fill: true,
          tension: 0.35
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 50, max: 100 } } }
    });
  }

  const hrCanvas = document.getElementById('hrComparisonChart');
  if (hrCanvas) {
    const pegawais = USERS.filter(u => u.role === 'pegawai');
    const dataKPI = pegawais.map(p => calculateEmployeeKPI(p.id));
    activeChart = new Chart(hrCanvas, {
      type: 'bar',
      data: {
        labels: pegawais.map(p => p.nama.split(' ')[0]),
        datasets: [
          { label: 'KPI 1 (Penjualan)', data: dataKPI.map(d => d.kpi1), backgroundColor: '#F43F7E' },
          { label: 'KPI 2 (Disiplin)', data: dataKPI.map(d => d.kpi2), backgroundColor: '#10B981' },
          { label: 'KPI 3 (Kepatuhan Lapor)', data: dataKPI.map(d => d.kpi3), backgroundColor: '#8B5CF6' }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100 } } }
    });
  }
}

enforceStrictLoginUI();
lucide.createIcons();