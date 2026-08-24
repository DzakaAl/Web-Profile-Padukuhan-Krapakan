<template>
  <div>
    <!-- Hero Section -->
    <section
      ref="hero"
      class="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div
        ref="heroBg"
        data-hero-bg
        class="absolute inset-0 scale-110 bg-cover bg-center"
        style="background-image: url('/viewAtas.png')"
        aria-hidden="true"
      />
      <div
        class="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/70 to-emerald-900/40"
        aria-hidden="true"
      />
      <div
        class="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl"
        aria-hidden="true"
      />

      <div class="container relative pb-24 pt-32 sm:pb-28 sm:pt-40">
        <div class="max-w-9xl">
          <h1
            data-hero="title"
            class="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-8xl"
          >
            <span class="block">Selamat Datang di</span>
            <span
              class="block bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200 bg-clip-text text-transparent"
            >
              Padukuhan Krapakan
            </span>
          </h1>

          <p data-hero="lead" class="mt-7 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
            Portal resmi Padukuhan Krapakan, Kelurahan Caturharjo, Kapanewon
            Pandak, Kabupaten Bantul, Daerah Istimewa Yogyakarta. Temukan
            informasi terkini tentang kehidupan masyarakat dan berbagai
            kegiatan di padukuhan kami.
          </p>

          <div data-hero="cta" class="mt-10 flex flex-wrap items-center gap-4">
            <router-link
              to="/profile"
              data-hero-btn
              class="group inline-flex w-full justify-center gap-3 rounded-full bg-amber-400 px-7 py-3.5 sm:w-auto text-sm font-bold uppercase tracking-wide text-emerald-950 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300"
            >
              Pelajari Lebih Lanjut
              <BaseIcon
                name="arrow-right"
                :size="16"
                class="transition-transform duration-300 group-hover:translate-x-1"
              />
            </router-link>
            <a
              href="https://www.youtube.com/watch?v=5xRpXy1UAJ4"
              target="_blank"
              rel="noopener noreferrer"
              data-hero-btn
              class="inline-flex w-full justify-center gap-3 rounded-full bg-red-600 px-7 py-3.5 sm:w-auto text-sm font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-red-600"
            >
              <BaseIcon name="youtube" :size="18" />
              Tonton Video Profil
            </a>
          </div>
        </div>
      </div>

      <div
        class="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        data-hero="scroll"
      >
        <div class="flex h-12 w-7 items-start justify-center rounded-full border-2 border-white/30 p-1.5">
          <span class="h-2.5 w-1 animate-float rounded-full bg-white/70" />
        </div>
      </div>
    </section>

    <!-- Sambutan Kepala Dukuh -->
    <section class="relative overflow-hidden bg-slate-50 py-16 sm:py-24">
      <div class="pointer-events-none absolute inset-0 bg-dots" aria-hidden="true" />
      <div class="container relative">
        <SectionHeader
          v-reveal
          title="Sambutan Kepala Dukuh"
          subtitle="Salam hangat dari Bapak Wahyu Tri Cahyono untuk seluruh masyarakat Padukuhan Krapakan."
        />

        <div
          v-reveal="{ delay: 0.15 }"
          class="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-4xl border border-slate-100 bg-white shadow-premium"
        >
          <div class="grid md:grid-cols-[320px_1fr]">
            <!-- Panel identitas -->
            <div class="relative flex flex-col items-center justify-center gap-6 overflow-hidden bg-emerald-950 p-8 text-center sm:p-10">
              <div class="pointer-events-none absolute inset-0 bg-dots-light opacity-50" aria-hidden="true" />
              <div
                class="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-white/5 blur-2xl"
                aria-hidden="true"
              />
              <div class="relative flex flex-col items-center gap-5">
                <span class="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm">
                  <BaseIcon name="quote" :size="26" class="text-amber-400" />
                </span>
              </div>
              <div class="relative">
                <p class="text-lg font-extrabold leading-snug text-white">
                  Bapak Wahyu<br />Tri Cahyono
                </p>
                <p class="mt-3 text-[11px] font-bold uppercase tracking-[0.24em] text-emerald-300">
                  Kepala Dukuh Krapakan
                </p>
              </div>
              <div class="relative h-px w-12 bg-white/20" aria-hidden="true" />
            </div>

            <!-- Isi sambutan -->
            <div class="relative p-6 sm:p-10">
              <p class="text-base font-semibold italic leading-relaxed text-emerald-900">
                Assalamu'alaikum warahmatullahi wabarakatuh
              </p>
              <p class="mt-5 leading-relaxed text-slate-600">
                Selamat datang di website resmi Padukuhan Krapakan. Sebagai
                Kepala Dukuh, saya mengundang seluruh masyarakat untuk
                bersama-sama membangun padukuhan yang maju, sejahtera, dan
                berbudaya.
              </p>
              <p class="mt-4 leading-relaxed text-slate-600">
                Mari kita jaga kerukunan, gotong royong, dan semangat
                kebersamaan untuk kemajuan Padukuhan Krapakan yang kita cintai.
              </p>
              <div class="mt-9 flex items-center gap-4">
                <div class="h-0.5 w-14 shrink-0 rounded-full bg-amber-400" />
                <p class="text-sm text-slate-500">
                  Hormat kami,<br />
                  <strong class="text-slate-700">Kepala Dukuh Krapakan</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Organisasi di Padukuhan -->
    <section class="bg-white py-16 sm:py-24">
      <div class="container">
        <SectionHeader
          v-reveal
          title="Organisasi Masyarakat"
          subtitle="Berbagai organisasi yang aktif dalam pengembangan dan pemberdayaan masyarakat Padukuhan Krapakan."
        />

        <div v-reveal-stagger="{ each: 0.12 }" class="mt-14 grid gap-6 md:grid-cols-3">
          <article
            v-for="(org, i) in organizations"
            :key="org.name"
            class="relative flex flex-col items-center overflow-hidden rounded-3xl border border-slate-100 bg-slate-50/60 p-8 text-center"
          >
            <span class="ghost-num" aria-hidden="true">
              0{{ i + 1 }}
            </span>
            <div
              class="relative h-24 w-24 rounded-3xl bg-white bg-contain bg-center bg-no-repeat p-3 shadow-premium ring-1 ring-slate-200/70"
              :style="{ backgroundImage: `url(${org.logo})` }"
              :aria-label="'Logo ' + org.name"
            ></div>
            <h4 class="relative mt-6 text-xl font-extrabold text-emerald-950">{{ org.name }}</h4>
            <p class="relative mt-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600">
              {{ org.tagline }}
            </p>
            <div class="relative mx-auto mt-4 h-px w-10 bg-slate-200" aria-hidden="true" />
            <p class="relative mt-4 text-sm leading-relaxed text-slate-500">
              {{ org.description }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- Layanan Utama -->
    <section class="relative overflow-hidden bg-slate-50 py-16 sm:py-24">
      <div class="pointer-events-none absolute inset-0 bg-dots" aria-hidden="true" />
      <div class="container relative">
        <SectionHeader
          v-reveal
          title="Layanan Utama"
          subtitle="Informasi dan layanan penting untuk kemudahan masyarakat Padukuhan Krapakan."
        />

        <div v-reveal-stagger="{ each: 0.12 }" class="mt-14 grid gap-6 md:grid-cols-3">
          <article
            v-for="(service, i) in services"
            :key="service.title"
            class="relative flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-premium"
          >
            <span class="ghost-num" aria-hidden="true">
              0{{ i + 1 }}
            </span>
            <div class="relative flex items-center gap-4">
              <span class="icon-disc">
                <BaseIcon :name="service.icon" :size="21" :stroke-width="1.6" class="text-emerald-950" />
              </span>
              <h4 class="text-lg font-extrabold text-slate-900">{{ service.title }}</h4>
            </div>
            <p class="relative mt-4 flex-1 text-sm leading-relaxed text-slate-500">
              {{ service.description }}
            </p>
            <p class="relative mt-5 text-xs font-semibold text-slate-400">
              {{ service.tags.join(" &middot; ") }}
            </p>
            <router-link
              :to="service.to"
              class="group relative mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-950 px-6 py-3 text-xs font-bold uppercase tracking-wide text-white shadow-premium transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-900 hover:shadow-premium-hover"
            >
              {{ service.cta }}
              <BaseIcon name="arrow-right" :size="14" class="transition-transform duration-300 group-hover:translate-x-1" />
            </router-link>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import BaseIcon from "../components/BaseIcon.vue";
import SectionHeader from "../components/SectionHeader.vue";
import { gsap, prefersReducedMotion } from "../plugins/gsap";
import { organizations, homeServices } from "../data/home";

export default {
  name: "HomeView",
  components: { BaseIcon, SectionHeader },
  data() {
    return {
      photoError: false,
      organizations,
      services: homeServices,
    };
  },
  mounted() {
    if (prefersReducedMotion()) return;
    try {
      this._ctx = gsap.context(() => {
        const show = { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" };
        gsap
          .timeline({ defaults: { ease: "power3.out" }, delay: 0.15 })
          .fromTo(
            "[data-hero='title'] span",
            { autoAlpha: 0, y: 44 },
            { ...show, stagger: 0.14 },
            0
          )
          .fromTo(
            "[data-hero='lead']",
            { autoAlpha: 0, y: 26 },
            { ...show },
            "-=0.35"
          )
          .fromTo(
            "[data-hero-btn]",
            { autoAlpha: 0, y: 20 },
            { ...show, duration: 0.55, stagger: 0.1 },
            "-=0.3"
          )
          .fromTo(
            "[data-hero='scroll']",
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.6 },
            "-=0.2"
          );

        // Parallax halus latar hero
        gsap.to(this.$refs.heroBg, {
          yPercent: 16,
          ease: "none",
          scrollTrigger: {
            trigger: this.$refs.hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }, this.$refs.hero);

      // Jaring pengaman: paksa tampilkan elemen hero jika animasi
      // tidak selesai (mis. HMR/tab di-latarkan)
      this._safety = setTimeout(() => {
        gsap.set(
          "[data-hero='title'] span, [data-hero='lead'], [data-hero-btn], [data-hero='scroll']",
          { clearProps: "opacity,visibility,transform" }
        );
      }, 2500);
    } catch (e) {
      // Gagal animasi → biarkan elemen tampil normal
    }
  },
  beforeUnmount() {
    clearTimeout(this._safety);
    this._ctx?.revert();
  },
};
</script>
