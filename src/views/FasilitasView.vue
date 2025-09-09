<template>
  <div class="main-content">
    <!-- Modern Header -->
    <div style="background: var(--primary-color)" class="text-white">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-12 text-center text-white py-5">
            <div class="fade-in">
              <h1 class="display-4 fw-bold mb-3">Fasilitas Umum</h1>
              <p class="lead">
                Jelajahi berbagai fasilitas umum yang tersedia di Padukuhan
                Krapakan untuk melayani kebutuhan masyarakat dengan
                sebaik-baiknya.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container py-5">
      <!-- Loading State -->
      <div v-if="loading" class="text-center py-5">
        <div
          class="spinner-border"
          style="color: var(--primary-color)"
          role="status"
        >
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3">Memuat data...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="alert alert-danger modern-card">
        <i class="fas fa-exclamation-triangle me-2"></i>
        {{ error }}
      </div>

      <!-- Fasilitas Content -->
      <div v-else-if="fasilitas" class="row">
        <!-- Main Content Area -->
        <div class="col-lg-8">
          <!-- Deskripsi Umum -->
          <div class="row g-4">
            <div class="col-12 mb-4">
              <div class="service-card-modern">
                <div class="service-content">
                  <h4 class="service-title">Fasilitas Umum Padukuhan</h4>
                  <p class="service-description">
                    Padukuhan Krapakan menyediakan berbagai fasilitas umum yang
                    dapat diakses oleh seluruh warga untuk mendukung aktivitas
                    sehari-hari, kegiatan sosial, dan pelayanan publik.
                  </p>
                  <div class="service-features">
                    <span class="feature-tag">
                      <i class="fas fa-building me-1"></i
                      >{{ fasilitas.length }} Fasilitas
                    </span>
                    <span class="feature-tag">
                      <i class="fas fa-users me-1"></i>Akses Publik
                    </span>
                    <span class="feature-tag">
                      <i class="fas fa-check-circle me-1"></i>Operasional
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Fasilitas Cards -->
            <div
              v-for="(item, index) in fasilitas"
              :key="index"
              class="col-lg-6 mb-4"
            >
              <div class="service-card-modern">
                <div class="service-icon-wrapper">
                  <div class="service-icon facility-icon">
                    <i :class="getFacilityIcon(item.nama)"></i>
                  </div>
                  <div class="service-glow"></div>
                </div>
                <div class="service-content">
                  <h4 class="service-title">{{ item.nama }}</h4>
                  <p class="service-description">{{ item.fungsi }}</p>
                  <div class="service-features">
                    <span class="feature-tag">
                      <i class="fas fa-map-marker-alt me-1"></i
                      >{{ item.alamat }}
                    </span>
                    <span class="feature-tag">
                      <i class="fas fa-clock me-1"></i
                      >{{ item.jam || "Selalu Tersedia" }}
                    </span>
                    <span class="feature-tag">
                      <i class="fas fa-tag me-1"></i
                      >{{ getFacilityCategory(item.nama) }}
                    </span>
                  </div>
                  <button @click="showDetail(item)" class="service-btn">
                    <span>Lihat Detail</span>
                    <i class="fas fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar with Facility Info -->
        <div class="col-lg-4">
          <div class="sidebar-sticky">
            <!-- Kategori Fasilitas -->
            <div class="service-card-modern mb-4">
              <div class="service-content">
                <h4 class="service-title">Kategori Fasilitas</h4>
                <p class="service-description mb-3">
                  Pengelompokan fasilitas berdasarkan fungsi dan pelayanan
                </p>

                <div class="category-list">
                  <div class="category-item">
                    <div class="category-icon">
                      <i class="fas fa-mosque"></i>
                    </div>
                    <div class="category-details">
                      <span class="category-name">Keagamaan</span>
                      <span class="category-count">{{
                        getCountByCategory("Keagamaan")
                      }}</span>
                    </div>
                  </div>
                  <div class="category-item">
                    <div class="category-icon">
                      <i class="fas fa-users"></i>
                    </div>
                    <div class="category-details">
                      <span class="category-name">Sosial</span>
                      <span class="category-count">{{
                        getCountByCategory("Sosial")
                      }}</span>
                    </div>
                  </div>
                  <div class="category-item">
                    <div class="category-icon">
                      <i class="fas fa-shield-alt"></i>
                    </div>
                    <div class="category-details">
                      <span class="category-name">Keamanan</span>
                      <span class="category-count">{{
                        getCountByCategory("Keamanan")
                      }}</span>
                    </div>
                  </div>
                  <div class="category-item">
                    <div class="category-icon">
                      <i class="fas fa-heartbeat"></i>
                    </div>
                    <div class="category-details">
                      <span class="category-name">Kesehatan</span>
                      <span class="category-count">{{
                        getCountByCategory("Kesehatan")
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Informasi Akses -->
            <div class="service-card-modern">
              <div class="service-content">
                <h5 class="service-title">Informasi Akses</h5>
                <div class="access-info-list mt-3">
                  <div class="access-info-item">
                    <div class="access-icon">
                      <i class="fas fa-clock"></i>
                    </div>
                    <div class="access-details">
                      <div class="access-title">Jam Operasional</div>
                      <div class="access-desc">Bervariasi per fasilitas</div>
                    </div>
                  </div>
                  <div class="access-info-item">
                    <div class="access-icon">
                      <i class="fas fa-hand-holding-heart"></i>
                    </div>
                    <div class="access-details">
                      <div class="access-title">Gratis</div>
                      <div class="access-desc">Tidak dikenakan biaya</div>
                    </div>
                  </div>
                  <div class="access-info-item">
                    <div class="access-icon">
                      <i class="fas fa-universal-access"></i>
                    </div>
                    <div class="access-details">
                      <div class="access-title">Terbuka</div>
                      <div class="access-desc">Untuk semua warga</div>
                    </div>
                  </div>
                </div>

                <div class="mt-3 pt-3 border-top">
                  <router-link
                    to="/kontak"
                    class="btn btn-primary btn-sm w-100"
                  >
                    <i class="fas fa-phone me-1"></i>Hubungi untuk Info
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Detail Fasilitas -->
    <div class="modal fade" id="detailModal" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content modern-modal-clean">
          <div class="modal-header">
            <h5 class="modal-title">
              <i :class="getFacilityIcon(selectedFasilitas?.nama)"></i>
              {{ selectedFasilitas?.nama }}
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
          <div class="modal-body">
            <div v-if="selectedFasilitas">
              <div class="row">
                <div class="col-md-6 mb-3">
                  <h6 class="fw-bold" style="color: var(--primary-color)">
                    Alamat
                  </h6>
                  <p class="mb-0">
                    <i class="fas fa-map-marker-alt me-1"></i>
                    {{ selectedFasilitas.alamat }}
                  </p>
                </div>
                <div class="col-md-6 mb-3">
                  <h6 class="fw-bold" style="color: var(--primary-color)">
                    Kategori
                  </h6>
                  <p class="mb-0">
                    <i class="fas fa-tag me-1"></i>
                    {{ getFacilityCategory(selectedFasilitas.nama) }}
                  </p>
                </div>
              </div>
              <div class="mb-3">
                <h6 class="fw-bold" style="color: var(--primary-color)">
                  Fungsi
                </h6>
                <p>{{ selectedFasilitas.fungsi }}</p>
              </div>
              <div class="mb-3">
                <h6 class="fw-bold" style="color: var(--primary-color)">
                  Status
                </h6>
                <p>
                  <span class="badge bg-success">
                    <i class="fas fa-check-circle me-1"></i>Operasional
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Modal } from "bootstrap";

export default {
  name: "FasilitasView",
  data() {
    return {
      fasilitas: null,
      loading: true,
      error: null,
      selectedFasilitas: null,
    };
  },
  mounted() {
    // Gunakan data statis langsung tanpa API
    this.fasilitas = [
      {
        nama: "Balai Dukuh Krapakan",
        alamat: "Jl. Krapakan Tengah No. 15",
        fungsi:
          "Gedung serbaguna untuk rapat, pertemuan warga, acara sosial, dan kegiatan kemasyarakatan di Dukuh Krapakan.",
        jam: "08:00 - 21:00 WIB",
      },
      {
        nama: "Tanah Wakaf",
        alamat: "Jl. Krapakan Utara No. 8",
        fungsi:
          "Area tanah wakaf yang digunakan untuk kepentingan umum dan kegiatan sosial keagamaan masyarakat.",
        jam: "Selalu Tersedia",
      },
      {
        nama: "Masjid Al Ridlo",
        alamat: "Jl. Krapakan Utara No. 12",
        fungsi:
          "Tempat ibadah untuk kegiatan sholat berjamaah, pengajian, dan acara keagamaan Islam lainnya.",
        jam: "05:00 - 21:30 WIB",
      },
      {
        nama: "Masjid Nurul Hadi",
        alamat: "Jl. Krapakan Selatan No. 18",
        fungsi:
          "Tempat ibadah untuk kegiatan sholat berjamaah, pengajian, dan acara keagamaan Islam bagi warga sekitar.",
        jam: "05:00 - 21:30 WIB",
      },
      {
        nama: "Lapangan Voli Dukuh Krapakan",
        alamat: "Jl. Krapakan Timur No. 5",
        fungsi:
          "Area lapangan olahraga untuk permainan voli dan kegiatan olahraga masyarakat Dukuh Krapakan.",
        jam: "06:00 - 18:00 WIB",
      },
      {
        nama: "Lapangan Voli Dukuh Dampulan",
        alamat: "Jl. Dampulan Selatan No. 25",
        fungsi:
          "Area lapangan olahraga untuk permainan voli dan kegiatan olahraga masyarakat Dukuh Dampulan.",
        jam: "06:00 - 18:00 WIB",
      },
    ];
    this.loading = false;
    this.error = null;
  },
  methods: {
    getFacilityIcon(nama) {
      if (!nama) return "fas fa-building";

      const namaLower = nama.toLowerCase();
      if (namaLower.includes("musholla") || namaLower.includes("masjid")) {
        return "fas fa-mosque";
      } else if (namaLower.includes("balai") || namaLower.includes("desa")) {
        return "fas fa-landmark";
      } else if (namaLower.includes("pos") || namaLower.includes("kamling")) {
        return "fas fa-shield-alt";
      } else if (namaLower.includes("lapangan")) {
        return "fas fa-futbol";
      } else if (
        namaLower.includes("posyandu") ||
        namaLower.includes("kesehatan")
      ) {
        return "fas fa-heartbeat";
      } else if (
        namaLower.includes("sekolah") ||
        namaLower.includes("pendidikan")
      ) {
        return "fas fa-graduation-cap";
      }
      return "fas fa-building";
    },
    getFacilityIcon(nama) {
      if (!nama) return "fas fa-building";

      const namaLower = nama.toLowerCase();

      // Mapping ikon berdasarkan nama fasilitas
      if (namaLower.includes("masjid")) {
        return "fas fa-mosque";
      } else if (namaLower.includes("balai") || namaLower.includes("dukuh")) {
        return "fas fa-landmark";
      } else if (namaLower.includes("pos") || namaLower.includes("ronda")) {
        return "fas fa-shield-alt";
      } else if (namaLower.includes("lapangan")) {
        return "fas fa-running";
      } else if (namaLower.includes("posyandu")) {
        return "fas fa-clinic-medical";
      } else if (namaLower.includes("tanah wakaf")) {
        return "fas fa-seedling";
      } else if (
        namaLower.includes("sekolah") ||
        namaLower.includes("pendidikan")
      ) {
        return "fas fa-school";
      } else if (namaLower.includes("kantor")) {
        return "fas fa-building";
      } else if (namaLower.includes("pasar")) {
        return "fas fa-store";
      } else if (
        namaLower.includes("jalan") ||
        namaLower.includes("jembatan")
      ) {
        return "fas fa-road";
      }

      return "fas fa-building"; // Default icon
    },
    getFacilityCategory(nama) {
      if (!nama) return "Umum";

      const namaLower = nama.toLowerCase();
      if (namaLower.includes("masjid")) {
        return "Keagamaan";
      } else if (
        namaLower.includes("posyandu") ||
        namaLower.includes("kesehatan")
      ) {
        return "Kesehatan";
      } else if (
        namaLower.includes("sekolah") ||
        namaLower.includes("pendidikan")
      ) {
        return "Pendidikan";
      } else if (
        namaLower.includes("balai") ||
        namaLower.includes("lapangan") ||
        namaLower.includes("tanah wakaf")
      ) {
        return "Sosial";
      } else if (namaLower.includes("pos") || namaLower.includes("ronda")) {
        return "Keamanan";
      }
      return "Umum";
    },
    getIconClass(index) {
      const classes = ["profile", "activity", "facility", "primary"];
      return classes[index % classes.length];
    },
    getCountByCategory(category) {
      if (!this.fasilitas) return 0;
      return this.fasilitas.filter(
        (item) => this.getFacilityCategory(item.nama) === category
      ).length;
    },
    showDetail(fasilitas) {
      this.selectedFasilitas = fasilitas;
      const modal = new Modal(document.getElementById("detailModal"));
      modal.show();
    },
  },
};
</script>

<style scoped>
.sidebar-sticky {
  position: sticky;
  top: 20px;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.category-item {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 3px solid var(--primary-color);
  transition: all 0.3s ease;
}

.category-item:hover {
  background: #e9ecef;
  transform: translateX(5px);
}

.category-icon {
  width: 35px;
  height: 35px;
  background: var(--primary-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-right: 0.75rem;
  font-size: 0.9rem;
}

.category-details {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.category-name {
  font-weight: 500;
  color: #212529;
  font-size: 0.9rem;
}

.category-count {
  font-weight: 600;
  color: var(--primary-color);
  background: rgba(var(--primary-color-rgb), 0.1);
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.8rem;
}

.access-info-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.access-info-item {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.access-icon {
  width: 35px;
  height: 35px;
  background: var(--success-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-right: 0.75rem;
  font-size: 0.9rem;
}

.access-details {
  flex: 1;
}

.access-title {
  font-weight: 600;
  color: #212529;
  font-size: 0.9rem;
  line-height: 1;
}

.access-desc {
  font-size: 0.8rem;
  color: #6c757d;
  margin-top: 2px;
}

/* Facility Icon Styling */
.facility-icon {
  background: var(--primary-color) !important;
  color: white !important;
  width: 80px;
  height: 80px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin: 0 auto 1.5rem;
  box-shadow: 0 8px 25px rgba(46, 139, 87, 0.3);
  transition: all 0.3s ease;
}

.service-card-modern:hover .facility-icon {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 12px 35px rgba(46, 139, 87, 0.4);
}

.service-icon-wrapper {
  text-align: center;
  margin-bottom: 1rem;
}

.service-glow {
  display: none;
}

@media (max-width: 991.98px) {
  .sidebar-sticky {
    position: static;
    margin-top: 2rem;
  }

  .facility-icon {
    width: 70px;
    height: 70px;
    font-size: 1.8rem;
  }
}
</style>
