// Data kegiatan masyarakat & jadwal rutin Padukuhan Krapakan

export const kegiatanList = [
  {
    nama: "Posyandu Balita",
    jadwal: "Setiap tanggal 15, 08:30 WIB",
    deskripsi:
      "Pelayanan kesehatan terpadu untuk balita dan ibu hamil yang diselenggarakan setiap bulan untuk memantau tumbuh kembang anak dan kesehatan keluarga.",
  },
  {
    nama: "Integrasi Layanan Primer",
    jadwal: "Setiap tanggal 21, 08:30 WIB",
    deskripsi:
      "Layanan kesehatan terpadu yang mengintegrasikan berbagai pelayanan primer untuk meningkatkan derajat kesehatan masyarakat secara menyeluruh.",
  },
  {
    nama: "Yasinan",
    jadwal: "Setiap malam jumat, 18:20 WIB",
    deskripsi:
      "Kegiatan pembacaan surat Yasin bersama-sama yang dilaksanakan setiap malam Jumat untuk meningkatkan keimanan dan mempererat silaturahmi umat.",
  },
  {
    nama: "Perkumpulan Seluruh Krapakan",
    jadwal: "Setiap 35 hari sekali",
    deskripsi:
      "Pertemuan rutin seluruh warga Krapakan untuk membahas berbagai hal terkait kemajuan dan kesejahteraan padukuhan serta koordinasi kegiatan bersama.",
  },
  {
    nama: "Kerja Bakti Masjid Ar-Ridho",
    jadwal: "Setiap jumat, 05:30 WIB",
    deskripsi:
      "Kegiatan gotong royong membersihkan masjid dan lingkungan sekitar untuk menjaga kebersihan dan kenyamanan tempat ibadah bersama.",
  },
];

// Template kegiatan rutin yang bisa dijadwalkan
export const recurringActivities = {
  monday: [
    // Tidak ada kegiatan rutin khusus hari Senin
  ],
  tuesday: [
    {
      activity: "Posyandu Balita",
      time: "08:30",
      location: "Pos Kesehatan",
      frequency: "monthly", // setiap bulan tanggal 15
      targetDate: 15,
    },
  ],
  wednesday: [
    // Tidak ada kegiatan rutin khusus hari Rabu
  ],
  thursday: [
    // Tidak ada kegiatan rutin khusus hari Kamis
  ],
  friday: [
    {
      activity: "Yasinan",
      time: "18:20",
      location: "Masjid Al-Ridho",
      frequency: "weekly",
    },
    {
      activity: "Kerja Bakti Masjid",
      time: "05:30",
      location: "Masjid Al-Ridho",
      frequency: "weekly",
    },
  ],
  saturday: [
    // Tidak ada kegiatan rutin khusus hari Sabtu
  ],
  sunday: [
    {
      activity: "Integrasi Layanan Primer",
      time: "08:30",
      location: "Balai Dukuh",
      frequency: "monthly", // setiap bulan tanggal 21
      targetDate: 21,
    },
  ],
  // Kegiatan khusus dengan perhitungan 35 hari
  special: [
    {
      activity: "Perkumpulan Seluruh Krapakan",
      time: "19:00",
      location: "Balai Dukuh",
      frequency: "every35days",
      lastDate: "2025-08-26", // Jangkar siklus 35 hari
    },
  ],
};

export const participationSteps = [
  {
    title: "Hubungi Pengurus",
    desc: "Hubungi pengurus RT/RW atau kepala dukuh untuk mendaftar dalam kegiatan yang diinginkan.",
  },
  {
    title: "Daftar Kegiatan",
    desc: "Daftarkan diri untuk kegiatan yang ingin diikuti.",
  },
  {
    title: "Ikuti Kegiatan",
    desc: "Hadiri kegiatan sesuai jadwal yang telah ditentukan.",
  },
];
