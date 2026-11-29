# 🏘️ Website Profile Padukuhan Krapakan

**🌐 Live Website: [https://padukuhankrapakan.biz.id/](https://padukuhankrapakan.biz.id/)**

Website profil resmi Padukuhan Krapakan, Kelurahan Caturharjo, Kecamatan Pandak, Kabupaten Bantul, Daerah Istimewa Yogyakarta.

![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=flat&logo=vue.js&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.x-7952B3?style=flat&logo=bootstrap&logoColor=white)
![Font Awesome](https://img.shields.io/badge/Font%20Awesome-6.x-339AF0?style=flat&logo=fontawesome&logoColor=white)

## 📋 Tentang Proyek

Website ini merupakan platform digital untuk memperkenalkan Padukuhan Krapakan kepada masyarakat luas. Website ini menyediakan informasi lengkap tentang demografi, fasilitas, kegiatan masyarakat, dan kontak yang dapat diakses oleh seluruh warga dan pengunjung.

### 🎯 Tujuan
- Memperkenalkan Padukuhan Krapakan secara digital
- Menyediakan informasi terkini tentang kegiatan dan fasilitas
- Meningkatkan transparansi dan komunikasi dengan masyarakat
- Mempromosikan potensi dan keunggulan padukuhan

## ✨ Fitur Utama

### 🏠 **Halaman Beranda**
- Hero section dengan gambar dan deskripsi padukuhan
- Statistik demografi terkini
- Highlight kegiatan dan fasilitas utama

### 👥 **Profile Padukuhan**
- Sejarah dan latar belakang
- Data demografi lengkap (925 jiwa, 250 KK)
- Mata pencaharian penduduk
- Struktur organisasi

### 🏢 **Fasilitas & Layanan**
- Masjid Al-Ridho
- Pos Kesehatan
- Balai Dukuh
- Lapangan Olahraga
- Sistem ikon FontAwesome yang modern

### 📅 **Kegiatan Masyarakat**
- Jadwal kegiatan minggu ini (auto-update)
- Posyandu Balita (setiap tanggal 15)
- Yasinan (setiap malam Jumat)
- Perkumpulan Seluruh Krapakan (setiap 35 hari)
- Integrasi Layanan Primer (setiap tanggal 21)
- Kerja Bakti Masjid

### 🗺️ **Peta Dusun**
- Lokasi geografis padukuhan
- Batas wilayah dan landmark penting

### 📞 **Kontak**
- Informasi Kepala Dukuh: Bp. Wahyu Tri Cahyono
- Nomor telepon: 085875109561
- Email: kepala.dukuh@padukuhankrapakan.my.id
- Alamat lengkap

## 🛠️ Teknologi yang Digunakan

### Frontend Framework
- **Vue.js 3** - Progressive JavaScript framework
- **Vue Router** - Official router untuk Vue.js
- **Vue CLI** - Standard tooling untuk Vue.js development

### UI/UX Framework
- **Bootstrap 5** - CSS framework untuk responsive design
- **Font Awesome 6** - Icon library
- **CSS Custom Properties** - Modern CSS untuk theming

### Build Tools & Development
- **Webpack** - Module bundler
- **Babel** - JavaScript transpiler
- **ESLint** - Code quality dan formatting
- **Hot Module Replacement** - Development experience

### Deployment & Server Configuration
- **Apache .htaccess** - URL rewriting untuk SPA
- **IIS web.config** - Konfigurasi untuk Windows server
- **Netlify _redirects** - Deployment ke Netlify

## 🚀 Cara Menjalankan Proyek

### Prasyarat
- Node.js (versi 14.x atau lebih tinggi)
- npm atau yarn
- Git

### 1. Clone Repository
```bash
git clone https://github.com/DzakaAl/Web-Profile-Padukuhan-Krapakan.git
cd Web-Profile-Padukuhan-Krapakan
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Development Server
```bash
npm run serve
```
Website akan berjalan di `http://localhost:8080`

### 4. Build untuk Production
```bash
npm run build
```
File hasil build akan tersimpan di folder `dist/`

### 5. Lint dan Format Code
```bash
npm run lint
```

## 📁 Struktur Proyek

```
Web-Profile-Padukuhan-Krapakan/
├── public/                     # Static assets
│   ├── index.html             # HTML template
│   ├── .htaccess              # Apache configuration
│   ├── web.config             # IIS configuration
│   ├── _redirects             # Netlify configuration
│   └── *.png                  # Images dan assets
├── src/
│   ├── components/            # Vue components
│   │   ├── NavbarComponent.vue
│   │   └── FooterComponent.vue
│   ├── views/                 # Page components
│   │   ├── HomeView.vue
│   │   ├── ProfileView.vue
│   │   ├── FasilitasView.vue
│   │   ├── KegiatanView.vue
│   │   ├── PetaDusunView.vue
│   │   └── KontakView.vue
│   ├── router/               # Vue Router configuration
│   │   └── index.js
│   ├── services/             # API services
│   │   └── api.js
│   ├── assets/               # Stylesheets dan assets
│   │   └── style.css
│   ├── App.vue               # Root component
│   └── main.js               # Application entry point
├── package.json              # Dependencies dan scripts
├── vue.config.js             # Vue CLI configuration
├── .gitignore               # Git ignore rules
└── README.md                # Documentation (file ini)
```

## 🎨 Fitur Khusus

### 📱 **Responsive Design**
- Mobile-first approach
- Optimized untuk semua ukuran layar
- Touch-friendly navigation

### ⚡ **Performance Optimized**
- Lazy loading untuk rute
- Optimized bundle size
- Fast loading dengan code splitting

### 🔄 **Auto-Update Schedule**
- Jadwal kegiatan ter-update otomatis setiap hari
- Sistem perhitungan kegiatan berulang
- Real-time countdown untuk event khusus

### 🎯 **User Experience**
- Smooth page transitions
- Auto scroll to top saat pindah halaman
- Loading states dan error handling
- Toast notifications

## 🌐 Deployment

### Netlify (Recommended)
1. Connect repository ke Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. File `_redirects` sudah dikonfigurasi untuk SPA routing

### Apache Server
1. Upload folder `dist` ke web server
2. File `.htaccess` sudah dikonfigurasi untuk URL rewriting
3. Pastikan mod_rewrite enabled

### IIS Server
1. Upload folder `dist` ke IIS
2. File `web.config` sudah dikonfigurasi untuk URL rewriting

## 👥 Kontributor

- **DzakaAl** - Initial development dan maintenance
- **A  ** - 
- **Padukuhan Krapakan** - Content dan requirements

## 📞 Kontak & Support

Untuk pertanyaan, saran, atau pelaporan bug:

- **GitHub Issues**: [Issues Page](https://github.com/DzakaAl/Web-Profile-Padukuhan-Krapakan/issues)
- **Email**: dzakaal10@gmail.com
- **Padukuhan Contact**: kepala.dukuh@padukuhankrapakan.my.id

## 📄 Lisensi

Proyek ini dibuat untuk kepentingan publik Padukuhan Krapakan. Silakan gunakan dan modifikasi sesuai kebutuhan dengan tetap mencantumkan credit kepada pengembang.

## 🙏 Terima Kasih

Terima kasih kepada seluruh warga Padukuhan Krapakan yang telah memberikan dukungan dan masukan untuk pengembangan website ini.

---

**© 2025 Padukuhan Krapakan - Kelurahan Caturharjo, Pandak, Bantul, DIY**

*Website ini untuk kemajuan dan transparansi Padukuhan Krapakan*
