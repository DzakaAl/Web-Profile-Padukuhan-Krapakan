<template>
  <div class="main-content">
    <!-- Modern Header -->
    <div style="background: var(--primary-color)" class="text-white">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-12 text-center text-white py-5">
            <div class="fade-in">
              <h1 class="display-4 fw-bold mb-3">Kegiatan Masyarakat</h1>
              <p class="lead">
                Berbagai kegiatan rutin dan acara khusus yang mempererat tali
                silaturahmi dan gotong royong di Padukuhan Krapakan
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

      <!-- Kegiatan Content -->
      <div v-else-if="kegiatan" class="row">
        <!-- Main Content Area -->
        <div class="col-lg-8">
          <!-- Kegiatan Cards -->
          <div class="row g-4">
            <div
              v-for="(item, index) in kegiatan || []"
              :key="index"
              class="col-lg-6 mb-4"
            >
              <div class="service-card-modern">
                <div class="service-icon-wrapper">
                  <div class="service-icon" :class="getIconClass(index)">
                    <i :class="getActivityIcon(item.nama)"></i>
                  </div>
                  <div class="service-glow"></div>
                </div>
                <div class="service-content">
                  <h4 class="service-title">{{ item.nama }}</h4>
                  <p class="service-description">{{ item.deskripsi }}</p>
                  <div class="service-features">
                    <span class="feature-tag">
                      <i class="fas fa-clock me-1"></i>{{ item.jadwal }}
                    </span>
                    <span class="feature-tag">
                      <i class="fas fa-users me-1"></i>Semua Warga
                    </span>
                    <span class="feature-tag">
                      <i class="fas fa-map-marker-alt me-1"></i
                      >{{ getActivityType(item.nama) }}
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

        <!-- Sidebar with Weekly Schedule -->
        <div class="col-lg-4">
          <div class="sidebar-sticky">
            <!-- Jadwal Minggu Ini -->
            <div class="service-card-modern mb-4">
              <div class="service-content">
                <div
                  class="d-flex justify-content-between align-items-center mb-3"
                >
                  <h4 class="service-title mb-0">Jadwal Minggu Ini</h4>
                  <button
                    @click="refreshSchedule"
                    class="btn btn-outline-primary btn-sm"
                    title="Refresh Jadwal"
                  >
                    <i class="fas fa-sync-alt"></i>
                  </button>
                </div>
                <p class="service-description mb-3">
                  Kegiatan terjadwal untuk minggu ini di Padukuhan Krapakan
                </p>

                <div class="weekly-schedule">
                  <div
                    v-if="weeklySchedule.length === 0"
                    class="text-center py-3 text-muted"
                  >
                    <i class="fas fa-calendar-times mb-2"></i>
                    <p class="mb-0 small">
                      Tidak ada jadwal kegiatan minggu ini
                    </p>
                  </div>
                  <div
                    v-for="(schedule, index) in weeklySchedule"
                    :key="index"
                    class="schedule-item mb-3"
                    :class="{
                      'schedule-today': schedule.isToday,
                      'schedule-special': schedule.isSpecial,
                    }"
                  >
                    <div class="d-flex align-items-center">
                      <div class="schedule-day">
                        <span class="day-name">{{ schedule.day }}</span>
                        <span class="day-date">{{ schedule.date }}</span>
                      </div>
                      <div class="schedule-details flex-grow-1 ms-3">
                        <h6 class="schedule-title mb-1">
                          <i
                            v-if="schedule.isSpecial"
                            class="fas fa-star me-1"
                            style="color: gold"
                          ></i>
                          {{ schedule.activity }}
                        </h6>
                        <div class="schedule-meta">
                          <span class="schedule-time">
                            <i class="fas fa-clock me-1"></i>{{ schedule.time }}
                          </span>
                          <span class="schedule-location ms-2">
                            <i class="fas fa-map-marker-alt me-1"></i
                            >{{ schedule.location }}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Last Update Info -->
                <div class="text-center mt-3">
                  <small class="text-muted">
                    <i class="fas fa-clock me-1"></i>
                    {{ lastUpdateInfo }} • Auto-refresh setiap hari
                  </small>
                </div>
              </div>
            </div>

            <!-- Info Perkumpulan Seluruh Krapakan -->
            <div class="service-card-modern mb-4">
              <div class="service-content">
                <div class="text-center mb-3">
                  <div class="special-event-icon">
                    <i class="fas fa-users-cog"></i>
                  </div>
                  <h5 class="service-title">
                    <i class="fas fa-calendar-check me-2"></i>Perkumpulan
                    Seluruh Krapakan
                  </h5>
                </div>

                <div class="special-event-info">
                  <div class="row text-center">
                    <div class="col-6">
                      <div class="info-box">
                        <i class="fas fa-history text-muted"></i>
                        <p class="mb-1 small text-muted">Terakhir</p>
                        <p class="mb-0 fw-bold">26 Agu 2025</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="info-box">
                        <i class="fas fa-calendar-plus text-primary"></i>
                        <p class="mb-1 small text-muted">Berikutnya</p>
                        <p
                          class="mb-0 fw-bold"
                          style="color: var(--primary-color)"
                        >
                          {{ perkumpulanInfo.date.getDate() }}
                          {{
                            [
                              "Jan",
                              "Feb",
                              "Mar",
                              "Apr",
                              "Mei",
                              "Jun",
                              "Jul",
                              "Agu",
                              "Sep",
                              "Okt",
                              "Nov",
                              "Des",
                            ][perkumpulanInfo.date.getMonth()]
                          }}
                          {{ perkumpulanInfo.date.getFullYear() }}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div class="countdown-info text-center mt-3">
                    <div class="countdown-badge">
                      <i class="fas fa-clock me-1"></i>
                      {{ perkumpulanInfo.daysUntil }} hari lagi
                    </div>
                  </div>

                  <div class="mt-3">
                    <small class="text-muted">
                      <i class="fas fa-info-circle me-1"></i>
                      Perkumpulan diselenggarakan setiap 35 hari sekali
                    </small>
                  </div>
                </div>
              </div>
            </div>

            <!-- Info Partisipasi -->
            <div class="service-card-modern">
              <div class="service-content text-center">
                <div class="participation-icon mb-3">
                  <i class="fas fa-handshake"></i>
                </div>
                <h5 class="service-title">
                  <i class="fas fa-hands-helping me-2"></i>Mari Berpartisipasi
                </h5>
                <p class="service-description">
                  Semua kegiatan terbuka untuk seluruh warga padukuhan. Mari
                  berpartisipasi aktif dalam membangun kebersamaan.
                </p>

                <div class="participation-actions">
                  <router-link
                    to="/kontak"
                    class="btn btn-primary btn-sm mb-2 w-100"
                  >
                    <i class="fas fa-phone me-2"></i>Informasi Lebih Lanjut
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Detail Kegiatan -->
    <div class="modal fade" id="detailModal" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content modern-modal-clean">
          <div class="modal-header">
            <h5 class="modal-title">
              <i :class="getActivityIcon(selectedKegiatan?.nama)"></i>
              {{ selectedKegiatan?.nama }}
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
          <div class="modal-body">
            <div v-if="selectedKegiatan">
              <div class="row">
                <div class="col-md-6 mb-3">
                  <h6 class="fw-bold" style="color: var(--primary-color)">
                    Jadwal
                  </h6>
                  <p class="mb-0">
                    <i class="fas fa-clock me-1"></i>
                    {{ selectedKegiatan.jadwal }}
                  </p>
                </div>
                <div class="col-md-6 mb-3">
                  <h6 class="fw-bold" style="color: var(--primary-color)">
                    Kategori
                  </h6>
                  <p class="mb-0">
                    <i class="fas fa-tags me-1"></i>
                    {{ getActivityType(selectedKegiatan.nama) }}
                  </p>
                </div>
              </div>
              <div class="mb-3">
                <h6 class="fw-bold" style="color: var(--primary-color)">
                  Deskripsi
                </h6>
                <p>{{ selectedKegiatan.deskripsi }}</p>
              </div>
              <div class="mb-3">
                <h6 class="fw-bold" style="color: var(--primary-color)">
                  Peserta
                </h6>
                <p>
                  <i class="fas fa-users me-1"></i>
                  Terbuka untuk seluruh warga Padukuhan Krapakan
                </p>
              </div>
            </div>
          </div>
          <div class="modal-footer flex-column">
            <!-- Contact Section -->
            <div class="contact-section bg-light rounded p-3 mb-3 w-100">
              <h6 class="text-center mb-3">
                <i class="fas fa-phone me-2"></i>Informasi Kontak
              </h6>
              <div class="contact-info text-center">
                <div class="contact-person mb-2">
                  <strong>
                    <i class="fas fa-crown me-2"></i>Bp. Wahyu Tri Cahyono
                  </strong>
                  <div class="text-muted small">Kepala Dukuh Krapakan</div>
                </div>
                <div class="contact-details">
                  <div class="mb-1">
                    <i class="fas fa-phone me-2"></i>
                    <a href="tel:085875109561" class="text-decoration-none"
                      >085875109561</a
                    >
                  </div>
                  <div class="mb-1">
                    <i class="fas fa-envelope me-2"></i>
                    <a
                      href="mailto:kepala.dukuh@padukuhankrapakan.my.id"
                      class="text-decoration-none"
                      >kepala.dukuh@padukuhankrapakan.my.id</a
                    >
                  </div>
                  <div>
                    <i class="fas fa-map-marker-alt me-2"></i>
                    <span class="small"
                      >Jl. Krapakan Utara No. 8, Caturharjo, Pandak</span
                    >
                  </div>
                </div>
              </div>
            </div>
            <div class="d-flex justify-content-center">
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

    <!-- Modal Cara Berpartisipasi -->
    <div class="modal fade" id="participationModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content modern-modal-clean">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-users"></i>Cara Berpartisipasi
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
          <div class="modal-body">
            <div class="steps">
              <div class="step mb-3">
                <div class="d-flex align-items-start">
                  <div class="step-number me-3">
                    <span class="badge bg-success rounded-circle">1</span>
                  </div>
                  <div>
                    <h6 class="fw-bold">Hubungi Pengurus</h6>
                    <p class="mb-0">
                      Hubungi pengurus RT/RW atau kepala dukuh untuk mendaftar
                      dalam kegiatan yang diinginkan.
                    </p>
                  </div>
                </div>
              </div>
              <div class="step mb-3">
                <div class="d-flex align-items-start">
                  <div class="step-number me-3">
                    <span class="badge bg-success rounded-circle">2</span>
                  </div>
                  <div>
                    <h6 class="fw-bold">Daftar Kegiatan</h6>
                    <p class="mb-0">
                      Daftarkan diri untuk kegiatan yang ingin diikuti.
                    </p>
                  </div>
                </div>
              </div>
              <div class="step mb-3">
                <div class="d-flex align-items-start">
                  <div class="step-number me-3">
                    <span class="badge bg-success rounded-circle">3</span>
                  </div>
                  <div>
                    <h6 class="fw-bold">Ikuti Kegiatan</h6>
                    <p class="mb-0">
                      Hadiri kegiatan sesuai jadwal yang telah ditentukan.
                    </p>
                  </div>
                </div>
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
  name: "KegiatanView",
  data() {
    return {
      kegiatan: null,
      loading: true,
      error: null,
      selectedKegiatan: null,
      weeklySchedule: [],
      refreshInterval: null,
      // Template kegiatan rutin yang bisa dijadwalkan
      recurringActivities: {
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
            lastDate: "2025-08-26", // Tanggal 26 Agustus 2025 + 35 hari = 30 Sep 2025
          },
        ],
      },
    };
  },
  computed: {
    lastUpdateInfo() {
      const lastUpdate = localStorage.getItem("lastScheduleUpdate");
      if (lastUpdate) {
        const updateDate = new Date(lastUpdate);
        const today = new Date();
        const isToday = updateDate.toDateString() === today.toDateString();

        if (isToday) {
          return "Diperbarui hari ini";
        } else {
          const daysDiff = Math.floor(
            (today - updateDate) / (1000 * 60 * 60 * 24)
          );
          if (daysDiff === 1) {
            return "Diperbarui kemarin";
          } else {
            return `Diperbarui ${daysDiff} hari lalu`;
          }
        }
      }
      return "Belum pernah diperbarui";
    },

    perkumpulanInfo() {
      return this.getNextPerkumpulanInfo();
    },
  },
  mounted() {
    // Gunakan data statis langsung tanpa API
    this.kegiatan = [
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
    this.loading = false;

    // Generate weekly schedule and set today's activity
    this.updateTodaySchedule();

    // Auto-refresh schedule every day at midnight
    this.setupAutoRefresh();
  },
  beforeUnmount() {
    // Clean up interval when component is destroyed
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  },
  methods: {
    getActivityIcon(nama) {
      if (!nama) return "fas fa-calendar-alt";

      const namaLower = nama.toLowerCase();
      if (namaLower.includes("posyandu")) {
        return "fas fa-heartbeat";
      } else if (
        namaLower.includes("integrasi") ||
        namaLower.includes("layanan")
      ) {
        return "fas fa-user-md";
      } else if (namaLower.includes("yasinan")) {
        return "fas fa-book-open";
      } else if (
        namaLower.includes("perkumpulan") ||
        namaLower.includes("rapat")
      ) {
        return "fas fa-users";
      } else if (namaLower.includes("kerja bakti")) {
        return "fas fa-broom";
      } else if (namaLower.includes("pengajian")) {
        return "fas fa-mosque";
      } else if (namaLower.includes("arisan")) {
        return "fas fa-handshake";
      } else if (namaLower.includes("festival")) {
        return "fas fa-flag";
      }
      return "fas fa-calendar-alt";
    },
    getActivityType(nama) {
      if (!nama) return "Umum";

      const namaLower = nama.toLowerCase();
      if (
        namaLower.includes("posyandu") ||
        namaLower.includes("integrasi") ||
        namaLower.includes("layanan")
      ) {
        return "Kesehatan";
      } else if (
        namaLower.includes("yasinan") ||
        namaLower.includes("pengajian")
      ) {
        return "Keagamaan";
      } else if (
        namaLower.includes("perkumpulan") ||
        namaLower.includes("rapat")
      ) {
        return "Pemerintahan";
      } else if (namaLower.includes("kerja bakti")) {
        return "Sosial";
      } else if (namaLower.includes("arisan")) {
        return "Sosial";
      } else if (namaLower.includes("festival")) {
        return "Budaya";
      }
      return "Umum";
    },
    getIconClass(index) {
      // Use only primary color for all icons
      return "primary";
    },
    getBadgeStyle(index) {
      const colors = [
        "background: var(--primary-color)",
        "background: var(--success-color)",
        "background: var(--warning-color)",
        "background: var(--info-color)",
      ];
      return colors[index % colors.length];
    },
    showDetail(kegiatan) {
      this.selectedKegiatan = kegiatan;
      const modal = new Modal(document.getElementById("detailModal"));
      modal.show();
    },
    showParticipationInfo() {
      const modal = new Modal(document.getElementById("participationModal"));
      modal.show();
    },
    updateTodaySchedule() {
      const today = new Date();
      const days = [
        "Minggu",
        "Senin",
        "Selasa",
        "Rabu",
        "Kamis",
        "Jumat",
        "Sabtu",
      ];
      const todayName = days[today.getDay()];

      // Generate this week's schedule
      this.generateWeeklySchedule();

      // Mark today's activity
      this.weeklySchedule.forEach((schedule) => {
        schedule.isToday = schedule.day === todayName;
      });
    },

    generateWeeklySchedule() {
      const today = new Date();
      const currentWeek = this.getCurrentWeek(today);
      const schedule = [];

      const dayNames = [
        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
      ];
      const dayNamesId = [
        "Minggu",
        "Senin",
        "Selasa",
        "Rabu",
        "Kamis",
        "Jumat",
        "Sabtu",
      ];
      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "Mei",
        "Jun",
        "Jul",
        "Agu",
        "Sep",
        "Okt",
        "Nov",
        "Des",
      ];

      // Check for regular weekly/monthly activities
      currentWeek.forEach((date, index) => {
        const dayKey = dayNames[index];
        const activities = this.recurringActivities[dayKey] || [];

        activities.forEach((activity) => {
          if (this.shouldShowActivity(activity, date)) {
            schedule.push({
              day: dayNamesId[index],
              date: `${date.getDate()} ${monthNames[date.getMonth()]}`,
              activity: activity.activity,
              time: activity.time,
              location: activity.location,
              isToday: false,
            });
          }
        });
      });

      // Check for special 35-day activities within the current week
      const specialActivities = this.recurringActivities.special || [];
      specialActivities.forEach((activity) => {
        if (activity.frequency === "every35days") {
          const nextDate = this.getNext35DayDate(activity.lastDate);
          const isInCurrentWeek = currentWeek.some(
            (weekDate) => weekDate.toDateString() === nextDate.toDateString()
          );

          if (isInCurrentWeek) {
            const dayIndex = nextDate.getDay();
            schedule.push({
              day: dayNamesId[dayIndex],
              date: `${nextDate.getDate()} ${monthNames[nextDate.getMonth()]}`,
              activity: activity.activity,
              time: activity.time,
              location: activity.location,
              isToday: false,
              isSpecial: true,
            });
          }
        }
      });

      // Sort schedule by day of week
      schedule.sort((a, b) => {
        const dayOrder = [
          "Minggu",
          "Senin",
          "Selasa",
          "Rabu",
          "Kamis",
          "Jumat",
          "Sabtu",
        ];
        return dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day);
      });

      this.weeklySchedule = schedule;
    },

    getCurrentWeek(date) {
      const week = [];
      const startOfWeek = new Date(date);
      const day = startOfWeek.getDay();
      const diff = startOfWeek.getDate() - day; // Mulai dari Minggu
      startOfWeek.setDate(diff);

      for (let i = 0; i < 7; i++) {
        const currentDay = new Date(startOfWeek);
        currentDay.setDate(startOfWeek.getDate() + i);
        week.push(currentDay);
      }

      return week;
    },

    shouldShowActivity(activity, date) {
      if (activity.frequency === "weekly") {
        return true; // Tampilkan setiap minggu
      }

      if (activity.frequency === "monthly") {
        if (activity.targetDate) {
          // Kegiatan pada tanggal spesifik (misal: tanggal 15 atau 21)
          return date.getDate() === activity.targetDate;
        }

        if (activity.weekOfMonth) {
          // Kegiatan pada minggu spesifik dalam bulan
          const weekOfMonth = this.getWeekOfMonth(date);
          if (activity.weekOfMonth === "last") {
            return this.isLastWeekOfMonth(date);
          }
          return weekOfMonth === activity.weekOfMonth;
        }
      }

      return false;
    },

    getWeekOfMonth(date) {
      const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
      const firstDayOfWeek = firstDay.getDay();
      const offsetDate = date.getDate() + firstDayOfWeek - 1;
      return Math.floor(offsetDate / 7) + 1;
    },

    isLastWeekOfMonth(date) {
      const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
      const weekOfMonth = this.getWeekOfMonth(date);
      const lastWeekOfMonth = this.getWeekOfMonth(lastDay);
      return weekOfMonth === lastWeekOfMonth;
    },

    getNext35DayDate(lastDateString) {
      const lastDate = new Date(lastDateString);
      const today = new Date();
      let nextDate = new Date(lastDate);

      // Tambah 35 hari sampai mendapat tanggal yang lebih besar dari hari ini
      while (nextDate <= today) {
        nextDate.setDate(nextDate.getDate() + 35);
      }

      return nextDate;
    },

    getNextPerkumpulanInfo() {
      const lastDate = "2025-08-26"; // Tanggal 26 Agustus 2025 + 35 hari = 30 Sep 2025
      const nextDate = this.getNext35DayDate(lastDate);
      const today = new Date();

      const daysUntil = Math.ceil((nextDate - today) / (1000 * 60 * 60 * 24));

      return {
        date: nextDate,
        daysUntil: Math.max(0, daysUntil), // Tidak boleh negatif
      };
    },

    setupAutoRefresh() {
      // Calculate milliseconds until next midnight
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      const msUntilMidnight = tomorrow.getTime() - now.getTime();

      // Set timeout for first refresh at midnight
      setTimeout(() => {
        this.updateTodaySchedule();

        // Then refresh every 24 hours
        this.refreshInterval = setInterval(() => {
          this.updateTodaySchedule();
        }, 24 * 60 * 60 * 1000); // 24 hours in milliseconds
      }, msUntilMidnight);

      // Also refresh immediately if it's a new day
      const lastUpdate = localStorage.getItem("lastScheduleUpdate");
      const today = new Date().toDateString();
      if (lastUpdate !== today) {
        localStorage.setItem("lastScheduleUpdate", today);
        this.updateTodaySchedule();
      }
    },

    // Method untuk manual refresh (bisa dipanggil dari UI jika diperlukan)
    refreshSchedule() {
      this.updateTodaySchedule();
      // Update localStorage
      localStorage.setItem("lastScheduleUpdate", new Date().toDateString());

      // Show success notification
      this.showToast("Jadwal berhasil diperbarui!");
    },

    showToast(message) {
      // Create temporary toast element
      const toast = document.createElement("div");
      toast.innerHTML = `
        <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 9999;">
          <div class="toast show align-items-center text-white bg-success border-0" role="alert">
            <div class="d-flex">
              <div class="toast-body">
                <i class="fas fa-check-circle me-2"></i>${message}
              </div>
              <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
          </div>
        </div>
      `;

      document.body.appendChild(toast);

      // Auto remove after 3 seconds
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 3000);
    },
  },
};
</script>

<style scoped>
.sidebar-sticky {
  position: sticky;
  top: 20px;
}

.weekly-schedule {
  max-height: 400px;
  overflow-y: auto;
}

.schedule-item {
  padding: 12px;
  border-radius: 8px;
  background: #f8f9fa;
  border-left: 3px solid transparent;
  transition: all 0.3s ease;
}

.schedule-item:hover {
  background: #e9ecef;
  border-left-color: var(--primary-color);
}

.schedule-today {
  background: rgba(var(--primary-color-rgb), 0.1) !important;
  border-left-color: var(--primary-color) !important;
}

.schedule-day {
  text-align: center;
  min-width: 60px;
}

.day-name {
  display: block;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--primary-color);
}

.day-date {
  display: block;
  font-size: 0.8rem;
  color: #6c757d;
}

.schedule-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: #212529;
  margin-bottom: 4px;
}

.schedule-meta {
  font-size: 0.8rem;
  color: #6c757d;
}

/* Refresh button styling */
.btn-outline-primary {
  border-color: var(--primary-color);
  color: var(--primary-color);
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
  transition: all 0.3s ease;
}

.btn-outline-primary:hover {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
  color: white;
  transform: rotate(360deg);
}

.btn-outline-primary:focus {
  box-shadow: 0 0 0 0.2rem rgba(var(--primary-color-rgb), 0.25);
}

.btn-outline-primary i {
  transition: transform 0.3s ease;
}

.btn-outline-primary:hover i {
  transform: rotate(180deg);
}

/* Empty state styling */
.weekly-schedule .text-muted i {
  font-size: 2rem;
  color: #adb5bd;
}

/* Animation for schedule updates */
.schedule-item {
  transition: all 0.3s ease;
  animation: slideInLeft 0.3s ease-out;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.schedule-time,
.schedule-location {
  font-size: 0.75rem;
}

.participation-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(
    135deg,
    var(--primary-color),
    var(--success-color)
  );
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  color: white;
  font-size: 1.5rem;
}

@media (max-width: 991.98px) {
  .sidebar-sticky {
    position: static;
    margin-top: 2rem;
  }
}

.schedule-icon {
  width: 30px;
  text-align: center;
}

.stat-box {
  padding: 1rem;
  border-radius: 8px;
  background-color: #f8f9fa;
}

.step-number {
  width: 30px;
}

.card {
  border: none;
  border-radius: 15px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15) !important;
}

.btn {
  transition: all 0.3s ease;
}

.btn:hover {
  transform: translateY(-1px);
}

.schedule-item {
  padding: 0.5rem;
  border-radius: 5px;
  background-color: #f8f9fa;
}

/* Special event styling */
.special-event-icon i {
  font-size: 2rem;
  color: var(--primary-color);
  margin-bottom: 0.5rem;
}

.info-box {
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}

.info-box i {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
}

.countdown-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: linear-gradient(
    135deg,
    var(--primary-color),
    rgba(var(--primary-color-rgb), 0.8)
  );
  color: white;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.9rem;
}

.special-event-info .row {
  margin: 0;
}

.special-event-info .col-6 {
  padding: 0.25rem;
}

/* Schedule item with special styling */
.schedule-item.schedule-special {
  background: linear-gradient(
    135deg,
    rgba(var(--primary-color-rgb), 0.1),
    rgba(var(--primary-color-rgb), 0.05)
  );
  border-left: 4px solid var(--primary-color);
}

.schedule-item.schedule-special .schedule-title {
  color: var(--primary-color);
  font-weight: 700;
}
</style>
