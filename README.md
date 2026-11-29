# 🏡 Website Profil Padukuhan Krapakan

<p align="center">
  <img src="https://img.shields.io/badge/Vue.js-3.x-42B883?style=for-the-badge&logo=vue.js&logoColor=white" alt="Vue.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Font_Awesome-6.x-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white" alt="Font Awesome" />
</p>

<p align="center">
  <strong>Platform Informasi Digital Padukuhan Krapakan</strong>
  <br />
  Kelurahan Caturharjo, Kecamatan Pandak, Kabupaten Bantul, Daerah Istimewa Yogyakarta.
  <br /><br />
  🌐 <a href="https://padukuhankrapakan.biz.id/"><strong>Visit Live Website</strong></a>
</p>

---

## 📖 Overview

Website Profil Padukuhan Krapakan merupakan platform informasi digital yang dikembangkan untuk memperkenalkan potensi, identitas, dan kehidupan masyarakat Padukuhan Krapakan kepada publik.

Website ini menjadi pusat informasi mengenai profil wilayah, demografi penduduk, fasilitas umum, kegiatan masyarakat, serta informasi kontak perangkat padukuhan.

Dibangun dengan pendekatan modern, responsif, dan mudah digunakan untuk memberikan pengalaman akses informasi yang optimal melalui berbagai perangkat.

## ✨ Features

| Feature | Description |
|---|---|
| 🏠 Home | Landing page dengan informasi dan statistik singkat padukuhan. |
| 👥 Profile | Sejarah, demografi, mata pencaharian, dan struktur organisasi. |
| 🏢 Facilities | Informasi fasilitas umum dan layanan masyarakat. |
| 📅 Activities | Jadwal kegiatan rutin dan informasi aktivitas masyarakat. |
| 🗺️ Village Map | Peta geografis, batas wilayah, dan landmark penting. |
| 📞 Contact | Informasi kontak dan alamat perangkat padukuhan. |

### 🏠 Home
- Modern hero section dengan visual identitas padukuhan.
- Ringkasan statistik demografi.
- Highlight fasilitas dan kegiatan masyarakat.
- Navigasi intuitif menuju halaman informasi.

### 👥 Village Profile
- Sejarah dan latar belakang padukuhan.
- Data demografi: 925 jiwa dan 250 KK.
- Informasi mata pencaharian penduduk.
- Struktur organisasi pemerintahan padukuhan.

### 🏢 Facilities & Services
Informasi fasilitas umum yang tersedia:
- Masjid Al-Ridho.
- Pos Kesehatan.
- Balai Dukuh.
- Lapangan Olahraga.

### 📅 Community Activities
Sistem informasi jadwal kegiatan rutin masyarakat:
- Posyandu Balita — setiap tanggal 15.
- Yasinan — setiap malam Jumat.
- Perkumpulan Seluruh Krapakan — setiap 35 hari.
- Integrasi Layanan Primer — setiap tanggal 21.
- Kerja Bakti Masjid.

Dilengkapi perhitungan jadwal otomatis berdasarkan periode kegiatan.

### 🗺️ Village Map
- Informasi lokasi geografis padukuhan.
- Visualisasi batas wilayah.
- Penanda fasilitas dan landmark penting.

### 📞 Contact Information
Informasi kontak perangkat padukuhan untuk memudahkan komunikasi masyarakat.

## 🛠️ Tech Stack

### Frontend
- **[Vue.js 3](https://vuejs.org/)** — Progressive JavaScript Framework.
- **[Vue Router](https://router.vuejs.org/)** — Client-side routing.
- **[Tailwind CSS](https://tailwindcss.com/)** — Utility-first CSS framework.
- **[Font Awesome 6](https://fontawesome.com/)** — Icon library.

### Development Tools
- **Node.js & npm** — Package management and runtime.
- **Webpack** — Module bundling.
- **Babel** — JavaScript transpilation.
- **ESLint** — Code quality and consistency.

## 🚀 Getting Started

Ikuti langkah berikut untuk menjalankan proyek secara lokal.

### Prerequisites

Pastikan perangkat telah memiliki:
- Node.js (versi 14 atau lebih baru).
- npm atau Yarn.
- Git.

### 1. Clone Repository

```bash
git clone https://github.com/DzakaAl/Web-Profile-Padukuhan-Krapakan.git

cd Web-Profile-Padukuhan-Krapakan
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run serve
```

Aplikasi dapat diakses melalui:

```text
http://localhost:8080
```

### 4. Build for Production

```bash
npm run build
```

Hasil build production akan tersedia di direktori `dist/`.

### 5. Lint

```bash
npm run lint
```

## 📂 Project Structure

```text
Web-Profile-Padukuhan-Krapakan/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── assets/
│
├── src/
│   ├── assets/
│   │   └── styles/
│   ├── components/
│   │   ├── NavbarComponent.vue
│   │   └── FooterComponent.vue
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── ProfileView.vue
│   │   ├── FasilitasView.vue
│   │   ├── KegiatanView.vue
│   │   ├── PetaDusunView.vue
│   │   └── KontakView.vue
│   ├── router/
│   │   └── index.js
│   ├── services/
│   │   └── api.js
│   ├── App.vue
│   └── main.js
│
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vue.config.js
└── README.md
```

*Struktur di atas merupakan gambaran struktur proyek. Sesuaikan dengan file aktual di repository.*

## 🎨 Design & User Experience

Website dirancang dengan memperhatikan beberapa prinsip berikut:

- **Responsive Design** — Optimal untuk desktop, tablet, dan smartphone.
- **Utility-First Styling** — Menggunakan Tailwind CSS untuk pengelolaan styling yang konsisten.
- **Modern Interface** — Tampilan bersih, minimalis, dan mudah dipahami.
- **Smooth Navigation** — Navigasi antarhalaman menggunakan Vue Router.
- **Performance** — Mendukung lazy loading dan optimasi aset.
- **Accessibility** — Memperhatikan keterbacaan dan kemudahan interaksi.

## 🌐 Deployment

Website dapat di-deploy menggunakan GitHub Pages dengan custom domain.

### GitHub Pages

1. Hubungkan repository ke GitHub Pages.
2. Konfigurasikan build process untuk menghasilkan folder `dist/`.
3. Atur deployment menggunakan GitHub Actions.
4. Tambahkan custom domain melalui pengaturan **Settings → Pages**.
5. Konfigurasikan DNS domain agar mengarah ke GitHub Pages.
6. Aktifkan HTTPS setelah verifikasi DNS berhasil.

**Live Website:** https://padukuhankrapakan.biz.id/

> Catatan: Pastikan konfigurasi Vue Router, base URL, dan fallback SPA sudah disesuaikan dengan lingkungan deployment.

## 👥 Contributors

- **[DzakaAl](https://github.com/DzakaAl)** — Initial Development & Maintenance.
- **A** — Contributor.
- **Padukuhan Krapakan** — Content & Requirements.

## 📬 Contact & Support

Jika menemukan kendala, memiliki saran, atau ingin berkontribusi, silakan hubungi melalui:

- **GitHub:** [DzakaAl](https://github.com/DzakaAl)
- **Repository Issues:** [Report an Issue](https://github.com/DzakaAl/Web-Profile-Padukuhan-Krapakan/issues)
- **Email:** dzakaal10@gmail.com
- **Website:** https://padukuhankrapakan.biz.id/

## 📄 License

Proyek ini dikembangkan untuk mendukung digitalisasi informasi dan pelayanan masyarakat Padukuhan Krapakan.

Penggunaan dan modifikasi diperbolehkan untuk kepentingan publik dengan tetap mencantumkan atribusi kepada pengembang.

---

<p align="center">
  <strong>© 2025 Padukuhan Krapakan</strong>
  <br />
  <sub>Digital Information Platform · Caturharjo, Pandak, Bantul, Yogyakarta</sub>
  <br /><br />
  Made with ❤️ for Padukuhan Krapakan
</p>
