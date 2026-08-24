<template>
  <footer class="relative overflow-hidden bg-emerald-950 text-emerald-100">
    <div
      class="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
      aria-hidden="true"
    />

    <div class="container relative py-12 sm:py-16">
      <div class="grid gap-12 md:grid-cols-3">
        <div>
          <div class="mb-5 flex items-center gap-3">
            <img
              src="/caturharjo.png"
              alt="Logo Caturharjo"
              class="h-12 w-auto object-contain"
            />
            <div class="leading-tight">
              <p class="text-lg font-extrabold text-white">Padukuhan Krapakan</p>
              <p class="text-sm font-medium text-emerald-300">Kelurahan Caturharjo</p>
            </div>
          </div>
          <p class="text-sm leading-relaxed text-emerald-200/80">
            Desa yang maju dan sejahtera dengan masyarakat yang gotong royong
            dan berbudaya.
          </p>
        </div>

        <div>
          <h6 class="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Menu</h6>
          <ul class="grid grid-cols-2 gap-x-6 gap-y-3">
            <li v-for="link in menus" :key="link.to">
              <router-link
                :to="link.to"
                class="group inline-flex items-center gap-2 text-sm font-medium text-emerald-100/85 transition-colors hover:text-white"
              >
                <span class="h-px w-3 bg-amber-400/60 transition-all duration-300 group-hover:w-5 group-hover:bg-amber-400" />
                {{ link.label }}
              </router-link>
            </li>
          </ul>
        </div>

        <div>
          <h6 class="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Kontak</h6>
          <ul class="space-y-4 text-sm">
            <li class="flex items-start gap-3">
              <BaseIcon name="map-pin" :size="15" class="mt-1 shrink-0 text-amber-400" />
              <span class="text-emerald-100/85">Krapakan, Caturharjo, Pandak</span>
            </li>
            <li class="flex items-center gap-3">
              <BaseIcon name="phone" :size="15" class="shrink-0 text-amber-400" />
              <a
                href="https://wa.me/6285875109561"
                target="_blank"
                rel="noopener noreferrer"
                class="text-emerald-100/85 transition-colors hover:text-white"
              >
                +62-858-7510-9561
              </a>
            </li>
            <li class="flex items-center gap-3">
              <BaseIcon name="envelope" :size="15" class="shrink-0 text-amber-400" />
              <a
                href="mailto:kepala.dukuh@padukuhankrapakan.my.id"
                class="break-all text-emerald-100/85 transition-colors hover:text-white"
              >
                kepala.dukuh@padukuhankrapakan.my.id
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 sm:flex-row">
        <p class="text-xs text-emerald-200/60">
          &copy; 2025 Padukuhan Krapakan, Caturharjo. All rights reserved.
        </p>
        <p class="text-xs font-medium text-emerald-200/60">
          KKN V.A.1 2025 UAD
        </p>
      </div>
    </div>
  </footer>
</template>

<script>
import BaseIcon from "./BaseIcon.vue";
import { footerMenus } from "../data/navigation";

export default {
  name: "FooterComponent",
  components: { BaseIcon },
  data() {
    return {
      menus: footerMenus,
    };
  },
};
</script>
