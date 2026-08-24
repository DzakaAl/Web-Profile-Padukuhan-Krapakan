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
          Profile Lengkap Padukuhan Krapakan
        </h1>
        <p class="mx-auto mt-5 max-w-xl leading-relaxed text-white/75">
          Jelajahi profil lengkap Padukuhan Krapakan, mencakup deskripsi
          wilayah, data demografis, persebaran penduduk berdasarkan jenis
          kelamin, mata pencaharian, dan statistik penting lainnya.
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

      <!-- Profile Content -->
      <div v-else-if="profile" class="relative grid gap-8 lg:grid-cols-3">
        <!-- Main Content -->
        <div class="space-y-8 lg:col-span-2">
          <!-- Deskripsi Wilayah -->
          <article v-reveal class="rounded-3xl border border-slate-100 bg-white p-8 shadow-premium sm:p-10">
            <div class="flex items-center gap-4">
              <span class="icon-disc">
                <BaseIcon name="map" :size="19" :stroke-width="1.6" class="text-emerald-950" />
              </span>
              <h4 class="text-lg font-extrabold text-slate-900">Deskripsi Wilayah</h4>
            </div>
            <p class="mt-5 text-justify leading-relaxed text-slate-600">
              {{ profile.deskripsi }}
            </p>
          </article>

          <!-- Statistik Utama -->
          <div v-reveal-stagger="{ each: 0.08 }" class="grid grid-cols-2 gap-4 xl:grid-cols-4">
            <div
              v-for="stat in mainStats"
              :key="stat.label"
              class="rounded-3xl border border-slate-100 bg-white p-4 text-center shadow-premium sm:p-6"
            >
              <span class="icon-disc-sm mx-auto">
                <BaseIcon :name="stat.icon" :size="17" :stroke-width="1.6" class="text-emerald-950" />
              </span>
              <p :ref="(el) => setStatRef(el, stat)" class="mt-3 text-xl font-extrabold tracking-tight text-emerald-950 sm:text-2xl">
                0{{ stat.suffix }}
              </p>
              <p class="mt-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                {{ stat.label }}
              </p>
            </div>
          </div>

          <div class="grid gap-8 xl:grid-cols-2">
            <!-- Data Demografis -->
            <article v-reveal class="rounded-3xl border border-slate-100 bg-white p-8 shadow-premium">
              <div class="flex items-center gap-4">
                <span class="icon-disc">
                  <BaseIcon name="chart-pie" :size="19" :stroke-width="1.6" class="text-emerald-950" />
                </span>
                <div>
                  <h4 class="text-lg font-extrabold text-slate-900">Data Demografis</h4>
                  <p class="mt-0.5 text-xs text-slate-400">Jenis kelamin dan kelompok usia</p>
                </div>
              </div>

              <p class="mt-7 text-xs font-bold uppercase tracking-widest text-slate-400">Berdasarkan Jenis Kelamin</p>
              <div class="mt-4 space-y-5">
                <div>
                  <div class="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span class="text-sm font-bold text-slate-700">Laki-laki</span>
                    <span class="text-xs font-semibold text-slate-400">
                      {{ profile.lakiLaki }} ({{ profile.persentaseLakiLaki }}%)
                    </span>
                  </div>
                  <div class="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      class="h-full rounded-full bg-emerald-950"
                      :style="{ width: profile.persentaseLakiLaki + '%' }"
                    />
                  </div>
                </div>
                <div>
                  <div class="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span class="text-sm font-bold text-slate-700">Perempuan</span>
                    <span class="text-xs font-semibold text-slate-400">
                      {{ profile.perempuan }} ({{ profile.persentasePerempuan }}%)
                    </span>
                  </div>
                  <div class="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      class="h-full rounded-full bg-amber-400"
                      :style="{ width: profile.persentasePerempuan + '%' }"
                    />
                  </div>
                </div>
              </div>

              <p class="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">Berdasarkan Kelompok Usia</p>
              <ul class="mt-3 space-y-2">
                <li
                  v-for="age in ageGroups"
                  :key="age.label"
                  class="flex items-center justify-between rounded-xl bg-slate-50/70 px-4 py-3"
                  :style="{ borderColor: age.color }"
                >
                  <span class="text-sm font-semibold text-slate-600">{{ age.label }}</span>
                  <span class="text-sm font-extrabold" :style="{ color: age.color }">{{ age.value }}</span>
                </li>
              </ul>
            </article>

            <!-- Mata Pencaharian -->
            <article v-reveal="{ delay: 0.1 }" class="rounded-3xl border border-slate-100 bg-white p-8 shadow-premium">
              <div class="flex items-center gap-4">
                <span class="icon-disc">
                  <BaseIcon name="briefcase" :size="19" :stroke-width="1.6" class="text-emerald-950" />
                </span>
                <div>
                  <h4 class="text-lg font-extrabold text-slate-900">Mata Pencaharian</h4>
                  <p class="mt-0.5 text-xs text-slate-400">Distribusi pekerjaan penduduk</p>
                </div>
              </div>

              <ul class="mt-7 space-y-5">
                <li v-for="occupation in occupations" :key="occupation.jenis">
                  <div class="flex items-baseline justify-between gap-2">
                    <span class="truncate text-sm font-bold text-slate-700">{{ occupation.jenis }}</span>
                    <span class="shrink-0 text-xs font-extrabold" :style="{ color: occupation.hex }">
                      {{ occupation.persentase }}%
                    </span>
                  </div>
                  <p class="text-xs text-slate-400">{{ occupation.jumlah }}</p>
                  <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      class="h-full rounded-full"
                      :class="occupation.bar"
                      :style="{ width: occupation.persentase + '%' }"
                    />
                  </div>
                </li>
              </ul>

              <!-- Insight Data (pindahan dari modal) -->
              <div class="mt-7 rounded-2xl border border-slate-100 bg-slate-50/60 p-5">
                <h6 class="text-sm font-extrabold text-slate-900">Insight Data</h6>
                <div class="mt-3 grid gap-3 sm:grid-cols-3">
                  <div class="rounded-xl px-4 py-3">
                    <p class="text-xs leading-snug text-slate-500">
                      <strong class="block text-slate-700">Sektor Dominan</strong>
                      Pertanian (32%)
                    </p>
                  </div>
                  <div class="rounded-xl px-4 py-3">
                    <p class="text-xs leading-snug text-slate-500">
                      <strong class="block text-slate-700">Keragaman Pekerjaan</strong>
                      {{ occupations.length }} Jenis Profesi
                    </p>
                  </div>
                  <div class="rounded-xl px-4 py-3">
                    <p class="text-xs leading-snug text-slate-500">
                      <strong class="block text-slate-700">Distribusi</strong>
                      Cukup Merata
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- Sidebar -->
        <aside class="lg:sticky lg:top-24 lg:self-start">
          <div class="space-y-8">
            <!-- Informasi Administrasi -->
            <article v-reveal class="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-premium">
              <div class="bg-emerald-950 px-8 py-6">
                <h4 class="text-base font-extrabold text-white">Informasi Administrasi</h4>
              </div>
              <dl class="divide-y divide-slate-50 px-8 py-2">
                <div v-for="row in adminRows" :key="row.label" class="flex items-center justify-between gap-4 py-3.5">
                  <dt class="text-xs font-bold uppercase tracking-wide text-slate-400">{{ row.label }}</dt>
                  <dd class="text-right text-sm font-bold text-emerald-950">{{ row.value }}</dd>
                </div>
              </dl>
            </article>

            <!-- Informasi Geografis -->
            <article v-reveal="{ delay: 0.05 }" class="rounded-3xl border border-slate-100 bg-white p-8 shadow-premium">
              <h4 class="text-base font-extrabold text-slate-900">Informasi Geografis</h4>

              <div class="mt-5 grid grid-cols-2 gap-3">
                <div class="rounded-2xl bg-slate-50 p-4 text-center">
                  <p class="text-base font-extrabold text-slate-900">{{ profile.ketinggian }}</p>
                  <p class="mt-1 text-[11px] font-bold uppercase tracking-widest text-slate-400">Ketinggian</p>
                </div>
                <div class="rounded-2xl bg-slate-50 p-4 text-center">
                  <p class="text-base font-extrabold text-slate-900">{{ profile.rasioKetergantungan }}</p>
                  <p class="mt-1 text-[11px] font-bold uppercase tracking-widest text-slate-400">Rasio Ketergantungan</p>
                </div>
              </div>
            </article>
          </div>
        </aside>
      </div>
    </div>

  </div>
</template>

<script>
import BaseIcon from "../components/BaseIcon.vue";
import { countUp } from "../composables/useGsap";
import {
  profileData,
  statsTargets,
} from "../data/profile";

export default {
  name: "ProfileView",
  components: { BaseIcon },
  data() {
    return {
      profile: profileData,
      loading: false,
      error: null,
      statRefs: {},
    };
  },
  computed: {
    mainStats() {
      return [
        { icon: "users", label: "Total Penduduk", target: statsTargets.penduduk, suffix: "", decimals: 0 },
        { icon: "home", label: "Kepala Keluarga", target: statsTargets.kk, suffix: "", decimals: 0 },
        { icon: "expand-arrows-alt", label: "Luas Wilayah", target: statsTargets.luasHa, suffix: " Ha", decimals: 1 },
        { icon: "chart-bar", label: "Kepadatan", target: statsTargets.kepadatan, suffix: "", decimals: 0 },
      ];
    },
    occupations() {
      if (!this.profile) return [];
      const palette = {
        Buruh: { hex: "#0f172a", bar: "bg-gradient-to-r from-slate-500 to-slate-700" },
        Petani: { hex: "#022c22", bar: "bg-gradient-to-r from-emerald-800 to-emerald-950" },
        Pedagang: { hex: "#d97706", bar: "bg-gradient-to-r from-amber-400 to-amber-600" },
        Lainnya: { hex: "#64748b", bar: "bg-gradient-to-r from-slate-300 to-slate-400" },
      };
      return this.profile.mataPencaharian.map((o) => ({
        ...o,
        ...(palette[o.jenis] || palette.Lainnya),
      }));
    },
    ageGroups() {
      if (!this.profile) return [];
      const p = this.profile;
      return [
        { label: "0-14 tahun", value: p.usia0_14, color: "#d97706" },
        { label: "15-64 tahun", value: p.usia15_64, color: "#022c22" },
        { label: "65+ tahun", value: p.usia65_plus, color: "#94a3b8" },
      ];
    },
    adminRows() {
      if (!this.profile) return [];
      const p = this.profile;
      return [
        { label: "Nama Padukuhan", value: p.nama },
        { label: "Kelurahan", value: p.desa },
        { label: "Kapanewon", value: p.kecamatan },
        { label: "Kabupaten", value: p.kabupaten },
        { label: "Provinsi", value: p.provinsi },
        { label: "Kode Pos", value: p.kodePos },
      ];
    },
  },
  methods: {
    setStatRef(el, stat) {
      if (!el) return;
      const key = stat.label;
      if (this.statRefs[key]) return;
      this.statRefs[key] = true;
      countUp(el, stat.target, { decimals: stat.decimals, suffix: stat.suffix });
    },
  },
};
</script>
