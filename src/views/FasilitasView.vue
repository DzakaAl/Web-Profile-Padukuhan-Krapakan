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
          Tempat dan Layanan
        </h1>
        <p class="mx-auto mt-5 max-w-xl leading-relaxed text-white/75">
          Jelajahi berbagai fasilitas umum yang tersedia di Padukuhan Krapakan
          untuk melayani kebutuhan masyarakat dengan sebaik-baiknya.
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

      <!-- Fasilitas Content -->
      <div v-else-if="fasilitas" class="relative grid gap-8 lg:grid-cols-3">
        <!-- Main Content -->
        <div class="space-y-8 lg:col-span-2">
          <!-- Deskripsi Umum -->
          <article v-reveal class="rounded-3xl border border-slate-100 bg-white p-8 shadow-premium sm:p-10">
            <h4 class="text-lg font-extrabold text-slate-900">Fasilitas Umum Padukuhan</h4>
            <div class="accent-divider" aria-hidden="true" />
            <p class="mt-5 leading-relaxed text-slate-600">
              Padukuhan Krapakan menyediakan berbagai fasilitas umum yang dapat
              diakses oleh seluruh warga untuk mendukung aktivitas sehari-hari,
              kegiatan sosial, dan pelayanan publik.
            </p>
            <p class="mt-5 text-xs font-semibold uppercase tracking-widest text-slate-400">
              {{ fasilitas.length }} Fasilitas &middot; Akses Publik &middot; Operasional
            </p>
          </article>

          <!-- Fasilitas Cards -->
          <div v-reveal-stagger="{ each: 0.09 }" class="grid gap-6 md:grid-cols-2">
            <article
              v-for="(item, i) in fasilitas"
              :key="item.nama"
              class="relative flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-premium"
            >
              <span class="ghost-num" aria-hidden="true">
                0{{ i + 1 }}
              </span>
              <div class="relative flex items-start gap-4">
                <span class="icon-disc">
                  <BaseIcon :name="getFacilityIcon(item.nama)" :size="19" :stroke-width="1.6" class="text-emerald-950" />
                </span>
                <div>
                  <h4 class="text-base font-extrabold text-slate-900">{{ item.nama }}</h4>
                  <p class="mt-0.5 text-[11px] font-bold uppercase tracking-widest text-amber-600">
                    {{ getFacilityCategory(item.nama) }}
                  </p>
                </div>
              </div>
              <p class="relative mt-4 flex-1 text-sm leading-relaxed text-slate-500">{{ item.fungsi }}</p>
              <div class="relative mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs">
                <p class="font-medium text-slate-500">{{ item.alamat }}</p>
                <p class="text-slate-400">{{ item.jam || "Selalu Tersedia" }}</p>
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
            <!-- Kategori Fasilitas -->
            <article v-reveal class="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-premium">
              <div class="bg-emerald-950 px-7 py-6">
                <h4 class="text-base font-extrabold text-white">Kategori Fasilitas</h4>
              </div>
              <ul class="space-y-2 px-6 py-6">
                <li
                  v-for="category in categories"
                  :key="category.name"
                  class="flex items-center justify-between gap-4 rounded-2xl bg-slate-50/70 px-4 py-3"
                >
                  <span class="text-sm font-semibold text-slate-700">{{ category.name }}</span>
                  <span class="text-sm font-extrabold text-emerald-950">
                    {{ getCountByCategory(category.name) }}
                  </span>
                </li>
              </ul>
            </article>
          </div>
        </aside>
      </div>
    </div>

    <!-- Modal Detail Fasilitas -->
    <AppModal :open="detailOpen" max-width="lg" title="Detail Fasilitas" @close="detailOpen = false">
      <div v-if="selectedFasilitas">
        <div class="bg-emerald-950 px-5 py-6 text-center sm:px-8 sm:py-7">
          <h5 class="text-lg font-extrabold text-white">{{ selectedFasilitas.nama }}</h5>
          <p class="mt-1 text-xs font-bold uppercase tracking-widest text-amber-400">
            {{ getFacilityCategory(selectedFasilitas.nama) }} &middot; Operasional
          </p>
        </div>
        <div class="max-h-[60vh] overflow-y-auto p-5 sm:p-8">
          <dl class="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div class="rounded-2xl bg-slate-50/70 px-5 py-4">
              <dt class="text-[11px] font-bold uppercase tracking-widest text-emerald-950">Alamat</dt>
              <dd class="mt-1.5 text-sm font-semibold text-slate-600">{{ selectedFasilitas.alamat }}</dd>
            </div>
            <div class="rounded-2xl bg-slate-50/70 px-5 py-4">
              <dt class="text-[11px] font-bold uppercase tracking-widest text-emerald-950">Jam Buka</dt>
              <dd class="mt-1.5 text-sm font-semibold text-slate-600">{{ selectedFasilitas.jam || "Selalu Tersedia" }}</dd>
            </div>
            <div class="rounded-2xl bg-slate-50/70 px-5 py-4">
              <dt class="text-[11px] font-bold uppercase tracking-widest text-emerald-950">Kategori</dt>
              <dd class="mt-1.5 text-sm font-semibold text-slate-600">{{ getFacilityCategory(selectedFasilitas.nama) }}</dd>
            </div>
            <div class="rounded-2xl bg-slate-50/70 px-5 py-4">
              <dt class="text-[11px] font-bold uppercase tracking-widest text-emerald-950">Status</dt>
              <dd class="mt-1.5 text-sm font-semibold text-emerald-950">Operasional</dd>
            </div>
          </dl>
          <div class="mt-5 rounded-2xl border border-slate-100 bg-slate-50/60 px-5 py-4">
            <dt class="text-[11px] font-bold uppercase tracking-widest text-emerald-950">Fungsi</dt>
            <dd class="mt-1.5 text-sm leading-relaxed text-slate-600">{{ selectedFasilitas.fungsi }}</dd>
          </div>
        </div>
      </div>
    </AppModal>
  </div>
</template>

<script>
import AppModal from "../components/AppModal.vue";
import BaseIcon from "../components/BaseIcon.vue";
import {
  fasilitasList,
  fasilitasCategories,
  accessInfo,
} from "../data/fasilitas";

export default {
  name: "FasilitasView",
  components: { AppModal, BaseIcon },
  data() {
    return {
      fasilitas: fasilitasList,
      loading: false,
      error: null,
      selectedFasilitas: null,
      detailOpen: false,
      categories: fasilitasCategories,
      accessInfo,
    };
  },


  methods: {
    getFacilityIcon(nama) {
      if (!nama) return "building";

      const namaLower = nama.toLowerCase();

      if (namaLower.includes("masjid")) {
        return "mosque";
      } else if (namaLower.includes("balai") || namaLower.includes("dukuh")) {
        return "landmark";
      } else if (namaLower.includes("pos") || namaLower.includes("ronda")) {
        return "shield";
      } else if (namaLower.includes("lapangan")) {
        return "running";
      } else if (namaLower.includes("posyandu")) {
        return "clinic-medical";
      } else if (namaLower.includes("tanah wakaf")) {
        return "seedling";
      } else if (
        namaLower.includes("sekolah") ||
        namaLower.includes("pendidikan")
      ) {
        return "school";
      } else if (namaLower.includes("kantor")) {
        return "building";
      } else if (namaLower.includes("pasar")) {
        return "store";
      } else if (
        namaLower.includes("jalan") ||
        namaLower.includes("jembatan")
      ) {
        return "road";
      }

      return "building";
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
    getCountByCategory(category) {
      if (!this.fasilitas) return 0;
      return this.fasilitas.filter(
        (item) => this.getFacilityCategory(item.nama) === category
      ).length;
    },
    showDetail(fasilitas) {
      this.selectedFasilitas = fasilitas;
      this.detailOpen = true;
    },
  },
};
</script>
