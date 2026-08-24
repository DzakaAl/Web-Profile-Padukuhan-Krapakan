// Data profil wilayah & informasi kontak padukuhan

export const profileData = {
  nama: "Krapakan",
  desa: "Caturharjo",
  kecamatan: "Pandak",
  kabupaten: "Bantul",
  provinsi: "Daerah Istimewa Yogyakarta",
  kodePos: "55761",
  ketinggian: "150 mdpl",
  deskripsi:
    "Padukuhan Krapakan adalah sebuah wilayah administratif yang terletak di Kelurahan Caturharjo, Kapanewon Pandak, Kabupaten Bantul, Daerah Istimewa Yogyakarta. Padukuhan ini memiliki karakteristik sebagai daerah pedesaan dengan mayoritas penduduk bermata pencaharian sebagai buruh tani. Wilayah ini dikenal dengan kehidupan masyarakat yang harmonis dan masih menjaga nilai-nilai tradisi Jawa.",
  jumlahPenduduk: "925 jiwa",
  jumlahKK: "250 KK",
  lakiLaki: "465 jiwa",
  perempuan: "460 jiwa",
  persentaseLakiLaki: "50.3",
  persentasePerempuan: "49.7",
  usia0_14: "185 jiwa",
  usia15_64: "650 jiwa",
  usia65_plus: "90 jiwa",
  rasioKetergantungan: "42.3%",
  mataPencaharian: [
    { jenis: "Buruh", jumlah: "190 orang", persentase: 30 },
    { jenis: "Petani", jumlah: "150 orang", persentase: 24 },
    { jenis: "Pedagang", jumlah: "95 orang", persentase: 15 },
    { jenis: "Lainnya", jumlah: "85 orang", persentase: 13 },
  ],
};

// Target angka untuk animasi count-up statistik (ProfileView)
export const statsTargets = {
  penduduk: 925,
  kk: 250,
  luasHa: 8.7,
  kepadatan: 106,
};
