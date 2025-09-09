<template>
  <div class="main-content">
    <!-- Modern Header -->
    <div style="background: var(--primary-color)" class="text-white">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-12 text-center text-white py-5">
            <div class="fade-in">
              <h1 class="display-4 fw-bold mb-3">
                Profile Lengkap Padukuhan Krapakan
              </h1>
              <p class="lead">
                Jelajahi profil lengkap Padukuhan Krapakan, mencakup deskripsi
                wilayah, data demografis, persebaran penduduk berdasarkan jenis
                kelamin, mata pencaharian, dan statistik penting lainnya.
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

      <!-- Profile Content -->
      <div v-else-if="profile" class="row">
        <!-- Main Content Area -->
        <div class="col-lg-8">
          <!-- Deskripsi Wilayah -->
          <div class="row g-4">
            <div class="col-12 mb-4">
              <div class="service-card-modern">
                <div class="service-content">
                  <h4 class="service-title">
                    <i class="fas fa-map-marked-alt me-2"></i>Deskripsi Wilayah
                  </h4>
                  <p class="service-description">{{ profile.deskripsi }}</p>
                </div>
              </div>
            </div>

            <!-- Statistik Utama -->
            <div class="col-12 mb-4">
              <div class="row g-3">
                <div class="col-md-3">
                  <div class="stat-card">
                    <div class="stat-icon">
                      <i class="fas fa-users"></i>
                    </div>
                    <div class="stat-content">
                      <h3 class="stat-number">{{ profile.jumlahPenduduk }}</h3>
                      <p class="stat-label">Total Penduduk</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="stat-card">
                    <div class="stat-icon">
                      <i class="fas fa-home"></i>
                    </div>
                    <div class="stat-content">
                      <h3 class="stat-number">{{ profile.jumlahKK }}</h3>
                      <p class="stat-label">Kepala Keluarga</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="stat-card">
                    <div class="stat-icon">
                      <i class="fas fa-expand-arrows-alt"></i>
                    </div>
                    <div class="stat-content">
                      <h3 class="stat-number">{{ profile.luas }}</h3>
                      <p class="stat-label">Luas Wilayah</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="stat-card">
                    <div class="stat-icon">
                      <i class="fas fa-chart-bar"></i>
                    </div>
                    <div class="stat-content">
                      <h3 class="stat-number">{{ profile.kepadatan }}</h3>
                      <p class="stat-label">Kepadatan</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Data Demografis -->
            <div class="col-lg-6 mb-4">
              <div class="service-card-modern">
                <div class="service-content">
                  <h4 class="service-title">
                    <i class="fas fa-chart-pie me-2"></i>Data Demografis
                  </h4>
                  <p class="service-description mb-3">
                    Distribusi penduduk berdasarkan jenis kelamin dan usia
                  </p>

                  <!-- Gender Distribution -->
                  <div class="demo-section mb-4">
                    <h6 class="demo-title">Berdasarkan Jenis Kelamin</h6>
                    <div class="gender-stats">
                      <div class="gender-item">
                        <div class="gender-icon male">
                          <i class="fas fa-male"></i>
                        </div>
                        <div class="gender-info">
                          <span class="gender-number">{{
                            profile.lakiLaki
                          }}</span>
                          <span class="gender-label">Laki-laki</span>
                          <span class="gender-percent"
                            >({{ profile.persentaseLakiLaki }}%)</span
                          >
                        </div>
                      </div>
                      <div class="gender-item">
                        <div class="gender-icon female">
                          <i class="fas fa-female"></i>
                        </div>
                        <div class="gender-info">
                          <span class="gender-number">{{
                            profile.perempuan
                          }}</span>
                          <span class="gender-label">Perempuan</span>
                          <span class="gender-percent"
                            >({{ profile.persentasePerempuan }}%)</span
                          >
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Age Distribution -->
                  <div class="demo-section">
                    <h6 class="demo-title">Berdasarkan Kelompok Usia</h6>
                    <div class="age-stats">
                      <div class="age-item">
                        <span class="age-range">0-14 tahun</span>
                        <span class="age-number">{{ profile.usia0_14 }}</span>
                      </div>
                      <div class="age-item">
                        <span class="age-range">15-64 tahun</span>
                        <span class="age-number">{{ profile.usia15_64 }}</span>
                      </div>
                      <div class="age-item">
                        <span class="age-range">65+ tahun</span>
                        <span class="age-number">{{
                          profile.usia65_plus
                        }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Mata Pencaharian -->
            <div class="col-lg-6 mb-4">
              <div class="service-card-modern">
                <div class="service-content">
                  <h4 class="service-title">
                    <i class="fas fa-briefcase me-2"></i>Mata Pencaharian
                  </h4>
                  <p class="service-description mb-3">
                    Distribusi mata pencaharian penduduk Krapakan
                  </p>

                  <div class="occupation-list">
                    <div
                      v-for="(occupation, index) in profile.mataPencaharian"
                      :key="index"
                      class="occupation-item"
                    >
                      <div
                        class="occupation-icon"
                        :class="occupation.colorClass"
                      >
                        <i :class="occupation.icon"></i>
                      </div>
                      <div class="occupation-info">
                        <div class="occupation-header">
                          <span class="occupation-name">{{
                            occupation.jenis
                          }}</span>
                          <span class="occupation-percent"
                            >{{ occupation.persentase }}%</span
                          >
                        </div>
                        <div class="occupation-count">
                          {{ occupation.jumlah }}
                        </div>
                        <div class="occupation-bar">
                          <div
                            class="occupation-progress"
                            :style="{ width: occupation.persentase + '%' }"
                            :class="occupation.colorClass"
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar with Profile Info -->
        <div class="col-lg-4">
          <div class="sidebar-sticky">
            <!-- Informasi Administrasi -->
            <div class="service-card-modern mb-4">
              <div class="service-content">
                <h4 class="service-title">Informasi Administrasi</h4>
                <p class="service-description mb-3">
                  Data administrasi wilayah Padukuhan Krapakan
                </p>

                <div class="admin-info-list">
                  <div class="admin-info-item">
                    <span class="info-label">Nama Padukuhan</span>
                    <span class="info-value">{{ profile.nama }}</span>
                  </div>
                  <div class="admin-info-item">
                    <span class="info-label">Kelurahan</span>
                    <span class="info-value">{{ profile.desa }}</span>
                  </div>
                  <div class="admin-info-item">
                    <span class="info-label">Kapanewon</span>
                    <span class="info-value">{{ profile.kecamatan }}</span>
                  </div>
                  <div class="admin-info-item">
                    <span class="info-label">Kabupaten</span>
                    <span class="info-value">{{ profile.kabupaten }}</span>
                  </div>
                  <div class="admin-info-item">
                    <span class="info-label">Provinsi</span>
                    <span class="info-value">{{ profile.provinsi }}</span>
                  </div>
                  <div class="admin-info-item">
                    <span class="info-label">Kode Pos</span>
                    <span class="info-value">{{ profile.kodePos }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Statistik Wilayah -->
            <div class="service-card-modern">
              <div class="service-content">
                <h5 class="service-title">Informasi Geografis</h5>
                <div class="stats-list mt-3">
                  <div class="stat-item-profile">
                    <div class="stat-icon">
                      <i class="fas fa-mountain"></i>
                    </div>
                    <div class="stat-details">
                      <div class="stat-number">{{ profile.ketinggian }}</div>
                      <div class="stat-label">Ketinggian</div>
                    </div>
                  </div>
                  <div class="stat-item-profile">
                    <div class="stat-icon">
                      <i class="fas fa-chart-line"></i>
                    </div>
                    <div class="stat-details">
                      <div class="stat-number">
                        {{ profile.rasioKetergantungan }}
                      </div>
                      <div class="stat-label">Rasio Ketergantungan</div>
                    </div>
                  </div>
                </div>

                <!-- Batas Wilayah -->
                <div class="mt-4">
                  <h6 class="mb-3">Batas Wilayah</h6>
                  <div class="border-info">
                    <div class="border-item">
                      <i class="fas fa-arrow-up me-2"></i>
                      <span class="border-direction">Utara:</span>
                      <span class="border-location">{{
                        profile.batasUtara
                      }}</span>
                    </div>
                    <div class="border-item">
                      <i class="fas fa-arrow-down me-2"></i>
                      <span class="border-direction">Selatan:</span>
                      <span class="border-location">{{
                        profile.batasSelatan
                      }}</span>
                    </div>
                    <div class="border-item">
                      <i class="fas fa-arrow-right me-2"></i>
                      <span class="border-direction">Timur:</span>
                      <span class="border-location">{{
                        profile.batasTimur
                      }}</span>
                    </div>
                    <div class="border-item">
                      <i class="fas fa-arrow-left me-2"></i>
                      <span class="border-direction">Barat:</span>
                      <span class="border-location">{{
                        profile.batasBarat
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Detail Demografis -->
    <div class="modal fade" id="demographicModal" tabindex="-1">
      <div class="modal-dialog modal-xl">
        <div class="modal-content modern-modal-clean">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-users"></i>Detail Data Demografis Padukuhan
              Krapakan
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
          <div class="modal-body">
            <div v-if="profile" class="demographic-content">
              <!-- Summary Stats -->
              <div class="clean-stats-grid mb-4">
                <div class="clean-stat-item">
                  <div class="clean-stat-icon">
                    <i class="fas fa-users"></i>
                  </div>
                  <div class="clean-stat-number">
                    {{ profile.jumlahPenduduk }}
                  </div>
                  <div class="clean-stat-label">Total Penduduk</div>
                </div>
                <div class="clean-stat-item">
                  <div class="clean-stat-icon">
                    <i class="fas fa-home"></i>
                  </div>
                  <div class="clean-stat-number">{{ profile.jumlahKK }}</div>
                  <div class="clean-stat-label">Kepala Keluarga</div>
                </div>
              </div>

              <!-- Gender Distribution -->
              <div class="row mb-4">
                <div class="col-md-6">
                  <div class="demographic-card gender-card">
                    <div class="card-header">
                      <h6>
                        <i class="fas fa-venus-mars me-2"></i>Distribusi Jenis
                        Kelamin
                      </h6>
                    </div>
                    <div class="card-body">
                      <div class="gender-item male">
                        <div class="gender-icon">
                          <i class="fas fa-mars"></i>
                        </div>
                        <div class="gender-details">
                          <div class="gender-label">Laki-laki</div>
                          <div class="gender-stats">
                            <span class="count">{{ profile.lakiLaki }}</span>
                            <span class="percentage"
                              >({{ profile.persentaseLakiLaki }}%)</span
                            >
                          </div>
                        </div>
                        <div class="gender-bar">
                          <div class="progress">
                            <div
                              class="progress-bar bg-info"
                              :style="{
                                width: profile.persentaseLakiLaki + '%',
                              }"
                            ></div>
                          </div>
                        </div>
                      </div>
                      <div class="gender-item female">
                        <div class="gender-icon">
                          <i class="fas fa-venus"></i>
                        </div>
                        <div class="gender-details">
                          <div class="gender-label">Perempuan</div>
                          <div class="gender-stats">
                            <span class="count">{{ profile.perempuan }}</span>
                            <span class="percentage"
                              >({{ profile.persentasePerempuan }}%)</span
                            >
                          </div>
                        </div>
                        <div class="gender-bar">
                          <div class="progress">
                            <div
                              class="progress-bar bg-danger"
                              :style="{
                                width: profile.persentasePerempuan + '%',
                              }"
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Age Distribution -->
                <div class="col-md-6">
                  <div class="demographic-card age-card">
                    <div class="card-header">
                      <h6>
                        <i class="fas fa-birthday-cake me-2"></i>Distribusi
                        Kelompok Usia
                      </h6>
                    </div>
                    <div class="card-body">
                      <div class="age-item children">
                        <div class="age-icon">
                          <i class="fas fa-child"></i>
                        </div>
                        <div class="age-details">
                          <div class="age-label">Anak-anak (0-14 Tahun)</div>
                          <div class="age-count">
                            {{ profile.usia0_14 }} jiwa
                          </div>
                        </div>
                      </div>
                      <div class="age-item adult">
                        <div class="age-icon">
                          <i class="fas fa-user-tie"></i>
                        </div>
                        <div class="age-details">
                          <div class="age-label">Dewasa (15-64 Tahun)</div>
                          <div class="age-count">
                            {{ profile.usia15_64 }} jiwa
                          </div>
                        </div>
                      </div>
                      <div class="age-item elderly">
                        <div class="age-icon">
                          <i class="fas fa-user-alt"></i>
                        </div>
                        <div class="age-details">
                          <div class="age-label">Lansia (65+ Tahun)</div>
                          <div class="age-count">
                            {{ profile.usia65_plus }} jiwa
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Additional Info -->
              <div class="row">
                <div class="col-12">
                  <div class="demographic-card info-card">
                    <div class="card-header">
                      <h6>
                        <i class="fas fa-chart-line me-2"></i>Informasi Tambahan
                      </h6>
                    </div>
                    <div class="card-body">
                      <div class="info-grid">
                        <div class="info-item">
                          <div class="info-icon density">
                            <i class="fas fa-compress-arrows-alt"></i>
                          </div>
                          <div class="info-content">
                            <span class="info-label">Kepadatan Penduduk</span>
                            <span class="info-value">{{
                              profile.kepadatan
                            }}</span>
                          </div>
                        </div>
                        <div class="info-item">
                          <div class="info-icon ratio">
                            <i class="fas fa-balance-scale"></i>
                          </div>
                          <div class="info-content">
                            <span class="info-label">Rasio Ketergantungan</span>
                            <span class="info-value">{{
                              profile.rasioKetergantungan
                            }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer modern-footer">
            <button
              type="button"
              class="btn btn-modern-secondary"
              data-bs-dismiss="modal"
            >
              <i class="fas fa-times me-2"></i>Tutup
            </button>
            <button type="button" class="btn btn-modern-primary">
              <i class="fas fa-download me-2"></i>Unduh Data
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Detail Mata Pencaharian -->
    <div class="modal fade" id="occupationModal" tabindex="-1">
      <div class="modal-dialog modal-xl">
        <div class="modal-content modern-modal-clean">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-briefcase"></i>Detail Mata Pencaharian Penduduk
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
          <div class="modal-body">
            <div v-if="profile" class="occupation-content">
              <!-- Header Info -->
              <div class="clean-section-card mb-4">
                <h6>
                  <i class="fas fa-chart-pie"></i>Distribusi Mata Pencaharian
                </h6>
                <p class="text-muted mb-0">
                  Berdasarkan data penduduk usia produktif di Padukuhan Krapakan
                </p>
              </div>

              <!-- Occupation Cards -->
              <div class="row g-4">
                <div
                  v-for="(occupation, index) in profile.mataPencaharian"
                  :key="occupation.jenis"
                  class="col-md-6 col-lg-3"
                >
                  <div class="occupation-card" :class="'occupation-' + index">
                    <div class="occupation-icon-container">
                      <div
                        class="occupation-icon"
                        :class="occupation.colorClass"
                      >
                        <i :class="occupation.icon"></i>
                      </div>
                      <div class="occupation-percentage">
                        {{ occupation.persentase }}%
                      </div>
                    </div>
                    <div class="occupation-details">
                      <h6 class="occupation-title">{{ occupation.jenis }}</h6>
                      <div class="occupation-count">
                        {{ occupation.jumlah }}
                      </div>
                      <div class="occupation-progress">
                        <div class="progress">
                          <div
                            class="progress-bar"
                            :class="occupation.colorClass"
                            :style="{ width: occupation.persentase + '%' }"
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Additional Information -->
              <div class="row mt-4">
                <div class="col-12">
                  <div class="occupation-insights">
                    <div class="insights-header">
                      <h6><i class="fas fa-lightbulb me-2"></i>Insight Data</h6>
                    </div>
                    <div class="insights-content">
                      <div class="insight-item">
                        <div class="insight-icon primary">
                          <i class="fas fa-seedling"></i>
                        </div>
                        <div class="insight-text">
                          <span class="insight-label">Sektor Dominan:</span>
                          <span class="insight-value">Pertanian (32%)</span>
                        </div>
                      </div>
                      <div class="insight-item">
                        <div class="insight-icon success">
                          <i class="fas fa-trending-up"></i>
                        </div>
                        <div class="insight-text">
                          <span class="insight-label"
                            >Keragaman Pekerjaan:</span
                          >
                          <span class="insight-value"
                            >{{ profile.mataPencaharian.length }} Jenis
                            Profesi</span
                          >
                        </div>
                      </div>
                      <div class="insight-item">
                        <div class="insight-icon info">
                          <i class="fas fa-balance-scale"></i>
                        </div>
                        <div class="insight-text">
                          <span class="insight-label">Distribusi:</span>
                          <span class="insight-value">Cukup Merata</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer modern-footer">
            <button
              type="button"
              class="btn btn-modern-secondary"
              data-bs-dismiss="modal"
            >
              <i class="fas fa-times me-2"></i>Tutup
            </button>
            <button type="button" class="btn btn-modern-primary">
              <i class="fas fa-download me-2"></i>Unduh Laporan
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
  name: "ProfileView",
  data() {
    return {
      profile: null,
      loading: true,
      error: null,
    };
  },
  mounted() {
    // Gunakan data statis langsung tanpa API
    this.profile = {
      nama: "Krapakan",
      desa: "Caturharjo",
      kecamatan: "Pandak",
      kabupaten: "Bantul",
      provinsi: "Daerah Istimewa Yogyakarta",
      kodePos: "55761",
      luas: "8.7 Ha",
      ketinggian: "150 mdpl",
      batasUtara: "Padukuhan Grogol",
      batasSelatan: "Padukuhan Kadipiro",
      batasTimur: "Padukuhan Karanggayam",
      batasBarat: "Padukuhan Botorejo",
      deskripsi:
        "Padukuhan Krapakan adalah sebuah wilayah administratif yang terletak di Kelurahan Caturharjo, Kapanewon Pandak, Kabupaten Bantul, Daerah Istimewa Yogyakarta. Padukuhan ini memiliki karakteristik sebagai daerah pedesaan dengan mayoritas penduduk bermata pencaharian sebagai buruh tani. Wilayah ini dikenal dengan kehidupan masyarakat yang harmonis dan masih menjaga nilai-nilai tradisi Jawa.",
      jumlahPenduduk: "925 jiwa",
      jumlahKK: "250 KK",
      kepadatan: "106 jiwa/Ha",
      lakiLaki: "465 jiwa",
      perempuan: "460 jiwa",
      persentaseLakiLaki: "50.3",
      persentasePerempuan: "49.7",
      usia0_14: "185 jiwa",
      usia15_64: "650 jiwa",
      usia65_plus: "90 jiwa",
      rasioKetergantungan: "42.3",
      mataPencaharian: [
        {
          jenis: "Buruh",
          jumlah: "190 orang",
          persentase: 30,
          icon: "fas fa-hard-hat",
          colorClass: "bg-success",
        },
        {
          jenis: "Petani",
          jumlah: "150 orang",
          persentase: 24,
          icon: "fas fa-seedling",
          colorClass: "bg-primary",
        },
        {
          jenis: "Pedagang",
          jumlah: "95 orang",
          persentase: 15,
          icon: "fas fa-store",
          colorClass: "bg-warning",
        },
        {
          jenis: "Lainnya",
          jumlah: "85 orang",
          persentase: 13,
          icon: "fas fa-ellipsis-h",
          colorClass: "bg-info",
        },
      ],
    };
    this.loading = false;
    this.error = null;
  },
  methods: {
    showDemographicDetail() {
      const modal = new Modal(document.getElementById("demographicModal"));
      modal.show();
    },
    showOccupationDetail() {
      const modal = new Modal(document.getElementById("occupationModal"));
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

.admin-info-list {
  max-height: 300px;
  overflow-y: auto;
}

.admin-info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e9ecef;
}

.admin-info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-weight: 500;
  color: #6c757d;
  font-size: 0.9rem;
}

.info-value {
  font-weight: 600;
  color: #212529;
  font-size: 0.9rem;
}

.stats-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stat-item-profile {
  display: flex;
  align-items: center;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 3px solid var(--primary-color);
}

.stat-icon {
  width: 40px;
  height: 40px;
  background: var(--primary-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-right: 1rem;
  font-size: 1.1rem;
}

.stat-details {
  flex: 1;
}

.stat-number {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--primary-color);
  line-height: 1;
}

.stat-label {
  font-size: 0.8rem;
  color: #6c757d;
  margin-top: 2px;
}

@media (max-width: 991.98px) {
  .sidebar-sticky {
    position: static;
    margin-top: 2rem;
  }
}
</style>
