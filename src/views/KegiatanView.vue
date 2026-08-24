<template>
  <div>
    <!-- Page Header -->
    <section class="relative overflow-hidden bg-emerald-950 pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div
        class="pointer-events-none absolute -right-16 -top-16 h-72 w-72 animate-float rounded-full bg-white/5 blur-2xl"
        aria-hidden="true"
      />
      <div
        class="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
        aria-hidden="true"
      />
      <div v-reveal class="container relative text-center">
        <h1 class="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Kegiatan Masyarakat
        </h1>
        <p class="mx-auto mt-5 max-w-xl leading-relaxed text-white/75">
          Berbagai kegiatan rutin dan acara khusus yang mempererat tali
          silaturahmi dan gotong royong di Padukuhan Krapakan
        </p>
      </div>
    </section>

    <div class="container relative py-16">
      <div class="pointer-events-none absolute inset-0 bg-dots" aria-hidden="true" />

      <!-- Loading State -->
      <div v-if="loading" class="relative flex flex-col items-center gap-4 py-24 text-slate-400">
        <span class="h-12 w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-950" />
        <p class="text-sm font-semibold">Memuat data...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="relative rounded-3xl border-l-4 border-red-400 bg-red-50 p-6 text-red-600 shadow-premium">
        {{ error }}
      </div>

      <!-- Kegiatan Content -->
      <div v-else-if="kegiatan" class="relative grid gap-8 lg:grid-cols-3">
        <!-- Main Content -->
        <div class="space-y-8 lg:col-span-2">
          <!-- Kartu Pengantar -->
          <article v-reveal class="rounded-3xl border border-slate-100 bg-white p-6 shadow-premium sm:p-10">
            <h4 class="text-lg font-extrabold text-slate-900">Kegiatan Masyarakat Padukuhan</h4>
            <div class="accent-divider" aria-hidden="true" />
            <p class="mt-5 leading-relaxed text-slate-600">
              Padukuhan Krapakan rutin menyelenggarakan berbagai kegiatan
              warga — mulai dari layanan kesehatan, kegiatan keagamaan,
              hingga kerja bakti — untuk mempererat silaturahmi dan gotong
              royong antarwarga.
            </p>
            <p class="mt-5 text-xs font-semibold uppercase tracking-widest text-slate-400">
              {{ kegiatan.length }} Kegiatan Rutin &middot; Terbuka untuk Semua Warga
            </p>
          </article>

          <div v-reveal-stagger="{ each: 0.09 }" class="grid gap-6 md:grid-cols-2">
            <article
              v-for="(item, i) in kegiatan"
              :key="item.nama"
              class="relative flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-premium"
            >
              <span class="ghost-num" aria-hidden="true">
                0{{ i + 1 }}
              </span>
              <div class="relative flex items-start gap-4">
                <span class="icon-disc">
                  <BaseIcon :name="getActivityIcon(item.nama)" :size="19" :stroke-width="1.6" class="text-emerald-950" />
                </span>
                <div>
                  <h4 class="text-base font-extrabold text-slate-900">{{ item.nama }}</h4>
                  <p class="mt-0.5 text-[11px] font-bold uppercase tracking-widest text-amber-600">
                    {{ getActivityType(item.nama) }}
                  </p>
                </div>
              </div>
              <p class="relative mt-4 flex-1 text-sm leading-relaxed text-slate-500">{{ item.deskripsi }}</p>
              <div class="relative mt-5 space-y-1 border-t border-slate-100 pt-4 text-xs">
                <p class="font-semibold text-slate-500">{{ item.jadwal }}</p>
                <p class="text-slate-400">Terbuka untuk semua warga</p>
              </div>
              <button
                type="button"
                class="group relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-950 px-5 py-2.5 text-[11px] font-bold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-900"
                @click="showDetail(item)"
              >
                Lihat Detail
                <BaseIcon name="arrow-right" :size="13" class="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </article>
          </div>
        </div>

        <!-- Sidebar -->
        <aside class="lg:sticky lg:top-24 lg:self-start">
          <div class="space-y-8">
            <!-- Jadwal Minggu Ini -->
            <article v-reveal class="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-premium">
              <div class="flex items-start justify-between gap-3 bg-emerald-950 px-7 py-6">
                <div>
                  <h4 class="text-base font-extrabold text-white">
                    Jadwal Minggu Ini
                  </h4>
                  <p class="mt-1 text-xs leading-relaxed text-emerald-100/80">
                    Kegiatan terjadwal minggu ini di Padukuhan Krapakan
                  </p>
                </div>
                <button
                  type="button"
                  title="Refresh Jadwal"
                  class="group flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white transition-all duration-300 hover:bg-white hover:text-emerald-950"
                  @click="refreshSchedule"
                >
                  <BaseIcon name="sync" :size="15" class="transition-transform duration-500 group-hover:rotate-180" />
                </button>
              </div>

              <div class="max-h-[400px] space-y-2.5 overflow-y-auto px-6 py-6">
                <div v-if="weeklySchedule.length === 0" class="py-8 text-center text-slate-400">
                  <BaseIcon name="calendar-times" :size="30" class="mx-auto" />
                  <p class="mt-2 text-xs font-semibold">
                    Tidak ada jadwal kegiatan minggu ini
                  </p>
                </div>
                <div
                  v-for="(schedule, index) in weeklySchedule"
                  :key="index"
                  class="flex items-center gap-4 rounded-2xl border-l-4 bg-slate-50/70 px-4 py-3.5 transition-colors duration-300 hover:bg-slate-100/80"
                  :class="schedule.isToday ? 'border-emerald-500 !bg-emerald-50' : schedule.isSpecial ? 'border-amber-400' : 'border-transparent'"
                >
                  <div class="w-14 shrink-0 text-center">
                    <span class="block text-sm font-extrabold text-emerald-700">{{ schedule.day }}</span>
                    <span class="block text-[11px] font-medium text-slate-400">{{ schedule.date }}</span>
                  </div>
                  <div class="min-w-0 flex-1">
                    <h6 class="flex items-center gap-1.5 truncate text-sm font-bold text-slate-700">
                      <BaseIcon v-if="schedule.isSpecial" name="star" :size="13" class="shrink-0 text-amber-400" />
                      {{ schedule.activity }}
                    </h6>
                    <p class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-400">
                      <span class="inline-flex items-center gap-1">
                        <BaseIcon name="clock" :size="11" />{{ schedule.time }}
                      </span>
                      <span class="inline-flex items-center gap-1">
                        <BaseIcon name="map-pin" :size="11" />{{ schedule.location }}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <p class="border-t border-slate-100 px-6 py-3.5 text-center text-[11px] text-slate-400">
                {{ lastUpdateInfo }}
              </p>
            </article>

            <!-- Info Perkumpulan Seluruh Krapakan -->
            <article v-reveal="{ delay: 0.1 }" class="rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-premium">
              <h5 class="text-base font-extrabold text-slate-900">
                Perkumpulan Seluruh Krapakan
              </h5>
              <div class="mx-auto mt-4 h-px w-12 bg-slate-200" aria-hidden="true" />

              <dl class="mt-5 grid grid-cols-2 gap-3">
                <div class="rounded-2xl bg-slate-50/80 p-4 leading-snug">
                  <dt class="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Terakhir</dt>
                  <dd class="mt-0.5 text-sm font-extrabold text-slate-700">
                    {{ formatShortDate(perkumpulanInfo.lastDate) }}
                  </dd>
                </div>
                <div class="rounded-2xl bg-emerald-950 p-4 leading-snug">
                  <dt class="text-[11px] font-semibold uppercase tracking-wide text-emerald-200/70">Berikutnya</dt>
                  <dd class="mt-0.5 text-sm font-extrabold text-white">
                    {{ formatShortDate(perkumpulanInfo.date) }}
                  </dd>
                </div>
              </dl>

              <p class="mt-5 text-lg font-extrabold text-emerald-950">
                {{ perkumpulanInfo.daysUntil }} hari lagi
              </p>

              <p class="mt-2 text-[11px] text-slate-400">
                Perkumpulan diselenggarakan setiap 35 hari sekali
              </p>
            </article> 
          </div>
        </aside>
      </div>
    </div>

    <!-- Modal Detail Kegiatan -->
    <AppModal :open="detailOpen" max-width="lg" title="Detail Kegiatan" @close="detailOpen = false">
      <div v-if="selectedKegiatan">
        <div class="bg-emerald-950 px-5 py-6 text-center sm:px-8 sm:py-8">
          <h5 class="text-lg font-extrabold text-white">{{ selectedKegiatan.nama }}</h5>
          <p class="mt-1 text-xs font-bold uppercase tracking-widest text-amber-400">
            {{ getActivityType(selectedKegiatan.nama) }}
          </p>
        </div>
        <div class="max-h-[55vh] overflow-y-auto p-5 sm:p-8">
          <dl class="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div class="rounded-2xl bg-slate-50/70 px-5 py-4">
              <dt class="text-[11px] font-bold uppercase tracking-widest text-emerald-950">Jadwal</dt>
              <dd class="mt-1.5 text-sm font-semibold text-slate-600">{{ selectedKegiatan.jadwal }}</dd>
            </div>
            <div class="rounded-2xl bg-slate-50/70 px-5 py-4">
              <dt class="text-[11px] font-bold uppercase tracking-widest text-emerald-950">Kategori</dt>
              <dd class="mt-1.5 text-sm font-semibold text-slate-600">{{ getActivityType(selectedKegiatan.nama) }}</dd>
            </div>
          </dl>
          <div class="mt-5 rounded-2xl border border-slate-100 bg-slate-50/60 px-5 py-4">
            <dt class="text-[11px] font-bold uppercase tracking-widest text-emerald-950">Deskripsi</dt>
            <dd class="mt-1.5 text-sm leading-relaxed text-slate-600">{{ selectedKegiatan.deskripsi }}</dd>
          </div>
          <div class="mt-5 rounded-2xl bg-slate-50/70 px-5 py-4">
            <dd class="text-sm font-semibold text-slate-600">
              Terbuka untuk seluruh warga Padukuhan Krapakan
            </dd>
          </div>
        </div>
      </div>
    </AppModal>
  </div>
</template>

<script>
import AppModal from "../components/AppModal.vue";
import BaseIcon from "../components/BaseIcon.vue";
import { useToast } from "../composables/useToast";
import {
  kegiatanList,
  recurringActivities,
  participationSteps,
} from "../data/kegiatan";

export default {
  name: "KegiatanView",
  components: { AppModal, BaseIcon },
  data() {
    return {
      kegiatan: kegiatanList,
      loading: false,
      error: null,
      selectedKegiatan: null,
      detailOpen: false,
      participationOpen: false,
      weeklySchedule: [],
      refreshInterval: null,
      participationSteps,
      recurringActivities,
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
    // Generate weekly schedule and set today's activity
    this.updateTodaySchedule();

    // Auto-refresh schedule every day at midnight
    this.setupAutoRefresh();
  },
  beforeUnmount() {
    // Clean up interval & timeout when component is destroyed
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
    if (this._midnightTimeout) {
      clearTimeout(this._midnightTimeout);
      this._midnightTimeout = null;
    }
  },
  methods: {
    getActivityIcon(nama) {
      if (!nama) return "calendar";

      const namaLower = nama.toLowerCase();
      if (namaLower.includes("posyandu")) {
        return "heart-pulse";
      } else if (
        namaLower.includes("integrasi") ||
        namaLower.includes("layanan")
      ) {
        return "user-md";
      } else if (namaLower.includes("yasinan")) {
        return "book-open";
      } else if (
        namaLower.includes("perkumpulan") ||
        namaLower.includes("rapat")
      ) {
        return "users";
      } else if (namaLower.includes("kerja bakti")) {
        return "broom";
      } else if (namaLower.includes("pengajian")) {
        return "mosque";
      } else if (namaLower.includes("arisan")) {
        return "handshake";
      } else if (namaLower.includes("festival")) {
        return "flag";
      }
      return "calendar";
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
    showDetail(kegiatan) {
      this.selectedKegiatan = kegiatan;
      this.detailOpen = true;
    },
    showParticipationInfo() {
      this.participationOpen = true;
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
      const lastAnchor = "2025-08-26"; // Jangkar siklus 35 hari
      const nextDate = this.getNext35DayDate(lastAnchor);
      const today = new Date();

      const daysUntil = Math.ceil((nextDate - today) / (1000 * 60 * 60 * 24));

      // Perkumpulan terakhir = 35 hari sebelum acara yang akan datang
      const lastDate = new Date(nextDate);
      lastDate.setDate(lastDate.getDate() - 35);

      return {
        date: nextDate,
        lastDate,
        daysUntil: Math.max(0, daysUntil), // Tidak boleh negatif
      };
    },

    formatShortDate(date) {
      const months = [
        "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
        "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
      ];
      return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
    },

    setupAutoRefresh() {
      // Calculate milliseconds until next midnight
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      const msUntilMidnight = tomorrow.getTime() - now.getTime();

      // Set timeout for first refresh at midnight
      this._midnightTimeout = setTimeout(() => {
        if (this._midnightTimeout === null) return;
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
      const { show } = useToast();
      show("Jadwal berhasil diperbarui!");
    },
  },
};
</script>
