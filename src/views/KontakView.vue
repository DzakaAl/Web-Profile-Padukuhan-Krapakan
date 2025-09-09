<template>
  <div class="main-content">
    <!-- Modern Header -->
    <div style="background: var(--primary-color)" class="text-white">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-12 text-center text-white py-5">
            <div class="fade-in">
              <h1 class="display-4 fw-bold mb-3">Hubungi Kami</h1>
              <p class="lead">
                Informasi kontak dan cara menghubungi Padukuhan Krapakan untuk
                berbagai keperluan dan layanan masyarakat.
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

      <!-- Kontak Content -->
      <div v-else-if="kontak" class="row">
        <!-- Main Content Area -->
        <div class="col-lg-8">
          <!-- Informasi Umum -->
          <div class="row g-4">
            <div class="col-12 mb-4">
              <div class="service-card-modern">
                <div class="service-content">
                  <h4 class="service-title">Informasi Kontak Padukuhan</h4>
                  <p class="service-description">
                    Padukuhan Krapakan siap melayani masyarakat untuk berbagai
                    keperluan administrasi, konsultasi, dan informasi lainnya.
                  </p>
                  <div class="service-features">
                    <span class="feature-tag">
                      <i class="fas fa-clock me-1"></i>Senin - Jumat
                    </span>
                    <span class="feature-tag">
                      <i class="fas fa-phone me-1"></i>Tersedia Telepon
                    </span>
                    <span class="feature-tag">
                      <i class="fas fa-envelope me-1"></i>Email Aktif
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Kontak Cards -->
            <div
              v-for="(item, index) in kontak"
              :key="index"
              class="col-lg-12 mb-4"
            >
              <div class="service-card-modern">
                <div class="service-icon-wrapper">
                  <div class="service-icon" :class="getIconClass(index)">
                    <i :class="getContactIcon(item.jabatan)"></i>
                  </div>
                  <div class="service-glow"></div>
                </div>
                <div class="service-content">
                  <h4 class="service-title">{{ item.nama }}</h4>
                  <p class="service-description">{{ item.jabatan }}</p>
                  <div class="service-features">
                    <span class="feature-tag" v-if="item.telepon">
                      <i class="fas fa-phone me-1"></i>{{ item.telepon }}
                    </span>
                    <span class="feature-tag" v-if="item.email">
                      <i class="fas fa-envelope me-1"></i>{{ item.email }}
                    </span>
                    <span class="feature-tag">
                      <i class="fas fa-map-marker-alt me-1"></i
                      >{{ item.alamat }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar with Contact Info -->
        <div class="col-lg-4">
          <div class="sidebar-sticky">
            <!-- Jam Pelayanan -->
            <div class="service-card-modern mb-4">
              <div class="service-content">
                <h4 class="service-title">Jam Pelayanan</h4>
                <p class="service-description mb-3">
                  Waktu operasional pelayanan masyarakat
                </p>

                <div class="schedule-list">
                  <div class="schedule-item-contact">
                    <div class="schedule-day">Senin - Kamis</div>
                    <div class="schedule-time">08:00 - 15:00 WIB</div>
                  </div>
                  <div class="schedule-item-contact">
                    <div class="schedule-day">Jumat</div>
                    <div class="schedule-time">08:00 - 11:30 WIB</div>
                  </div>
                  <div class="schedule-item-contact">
                    <div class="schedule-day">Sabtu</div>
                    <div class="schedule-time">08:00 - 12:00 WIB</div>
                  </div>
                  <div class="schedule-item-contact special">
                    <div class="schedule-day">Minggu</div>
                    <div class="schedule-time">Libur</div>
                  </div>
                </div>

                <div class="mt-3 pt-3 border-top">
                  <p class="text-muted small mb-0">
                    <i class="fas fa-info-circle me-1"></i>
                    Untuk keperluan darurat, hubungi kontak yang tersedia
                  </p>
                </div>
              </div>
            </div>

            <!-- Cara Menghubungi -->
            <div class="service-card-modern">
              <div class="service-content">
                <h5 class="service-title">Cara Menghubungi</h5>
                <div class="contact-methods mt-3">
                  <div class="contact-method-item">
                    <div class="method-icon">
                      <i class="fas fa-phone"></i>
                    </div>
                    <div class="method-details">
                      <div class="method-title">Telepon</div>
                      <div class="method-desc">
                        Hubungi langsung via telepon
                      </div>
                    </div>
                  </div>
                  <div class="contact-method-item">
                    <div class="method-icon">
                      <i class="fas fa-envelope"></i>
                    </div>
                    <div class="method-details">
                      <div class="method-title">Email</div>
                      <div class="method-desc">Kirim pesan via email</div>
                    </div>
                  </div>
                  <div class="contact-method-item">
                    <div class="method-icon">
                      <i class="fas fa-home"></i>
                    </div>
                    <div class="method-details">
                      <div class="method-title">Kunjungi</div>
                      <div class="method-desc">Datang langsung ke kantor</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Modal } from "bootstrap";

export default {
  name: "KontakView",
  data() {
    return {
      kontak: null,
      loading: true,
      error: null,
      selectedKontak: null,
      messageForm: {
        nama: "",
        email: "",
        subjek: "",
        pesan: "",
      },
    };
  },
  mounted() {
    // Gunakan data statis langsung tanpa API - hanya Kepala Dukuh
    this.kontak = [
      {
        nama: "Bp. Wahyu Tri Cahyono",
        jabatan: "Kepala Dukuh Krapakan",
        telepon: "085875109561",
        email: "kepala.dukuh@padukuhankrapakan.my.id",
        alamat: "Jl. Krapakan Utara No. 8, Caturharjo, Pandak",
      },
    ];
    this.loading = false;
    this.error = null;
  },
  methods: {
    getContactIcon(jabatan) {
      if (!jabatan) return "fas fa-user";

      const jabatanLower = jabatan.toLowerCase();
      if (jabatanLower.includes("kepala") || jabatanLower.includes("dukuh")) {
        return "fas fa-crown";
      } else if (jabatanLower.includes("sekretaris")) {
        return "fas fa-user-tie";
      } else if (
        jabatanLower.includes("ketua") ||
        jabatanLower.includes("rt")
      ) {
        return "fas fa-users";
      }
      return "fas fa-user";
    },
    getIconClass(index) {
      const classes = ["profile", "activity", "facility", "primary"];
      return classes[index % classes.length];
    },
    showDetail(kontak) {
      this.selectedKontak = kontak;
      const modal = new Modal(document.getElementById("detailModal"));
      modal.show();
    },
    showContactForm() {
      const modal = new Modal(document.getElementById("contactFormModal"));
      modal.show();
    },
    contactPerson(kontak) {
      if (kontak.telepon) {
        window.open(`tel:${kontak.telepon}`, "_self");
      } else {
        alert("Nomor telepon tidak tersedia");
      }
    },
    sendMessage() {
      // Simulasi pengiriman pesan
      alert("Pesan berhasil dikirim! Kami akan segera merespons.");

      // Reset form
      this.messageForm = {
        nama: "",
        email: "",
        subjek: "",
        pesan: "",
      };

      // Tutup modal
      const modal = Modal.getInstance(
        document.getElementById("contactFormModal")
      );
      modal.hide();
    },
  },
};
</script>

<style scoped>
.sidebar-sticky {
  position: sticky;
  top: 20px;
}

.schedule-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.schedule-item-contact {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 3px solid var(--primary-color);
}

.schedule-item-contact.special {
  border-left-color: #dc3545;
  background: rgba(220, 53, 69, 0.1);
}

.schedule-day {
  font-weight: 500;
  color: #212529;
  font-size: 0.9rem;
}

.schedule-time {
  font-weight: 600;
  color: var(--primary-color);
  font-size: 0.85rem;
}

.schedule-item-contact.special .schedule-time {
  color: #dc3545;
}

.contact-methods {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-method-item {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.method-icon {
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

.method-details {
  flex: 1;
}

.method-title {
  font-weight: 600;
  color: #212529;
  font-size: 0.9rem;
  line-height: 1;
}

.method-desc {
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
