<template>
  <header
    ref="navbar"
    class="fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300"
    :class="
      solid
        ? 'border-b border-slate-200/70 bg-white/85 shadow-glass backdrop-blur-xl'
        : 'border-b border-transparent bg-transparent'
    "
  >
    <nav class="container flex h-[76px] items-center justify-between gap-4">
      <router-link to="/" class="flex shrink-0 items-center gap-3" @click="closeMenu">
        <img
          src="/caturharjo.png"
          alt="Logo Caturharjo"
          class="h-11 w-auto object-contain drop-shadow-sm"
        />
        <div class="leading-tight">
          <p
            class="text-[15px] font-extrabold tracking-tight transition-colors duration-300"
            :class="solid ? 'text-emerald-950' : 'text-white'"
          >
            Padukuhan Krapakan
          </p>
          <p
            class="text-xs font-medium transition-colors duration-300"
            :class="solid ? 'text-slate-500' : 'text-emerald-100/80'"
          >
            Kelurahan Caturharjo
          </p>
        </div>
      </router-link>

      <ul class="hidden items-center gap-7 lg:flex">
        <li v-for="item in menus" :key="item.to">
          <router-link
            :to="item.to"
            class="relative block py-2 text-sm font-semibold underline-offset-8 transition-colors duration-200"
            :class="linkClass(item)"
          >
            {{ item.label }}
          </router-link>
        </li>
      </ul>

      <button
        type="button"
        class="flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300 lg:hidden"
        :class="
          solid
            ? 'border-slate-200 text-slate-600 hover:border-slate-300 hover:text-emerald-950'
            : 'text-white hover:bg-white/10'
        "
        :aria-expanded="menuOpen ? 'true' : 'false'"
        aria-label="Buka menu navigasi"
        @click="toggleMenu"
      >
        <transition name="fade" mode="out-in">
          <BaseIcon :key="menuOpen ? 'times' : 'menu'" :name="menuOpen ? 'times' : 'menu'" :size="20" />
        </transition>
      </button>
    </nav>

    <transition :css="false" @enter="onMenuEnter" @leave="onMenuLeave">
      <div v-if="menuOpen" class="border-t border-slate-100 bg-white/95 backdrop-blur-xl lg:hidden">
        <ul class="container flex flex-col py-3">
          <li v-for="item in menus" :key="item.to">
            <router-link
              :to="item.to"
              class="block border-b border-slate-50 px-1 py-3.5 text-sm font-semibold underline-offset-4 transition-colors last:border-b-0 hover:text-emerald-950 hover:underline"
              :class="
                isCurrent(item)
                  ? 'text-emerald-950 decoration-amber-400 decoration-2'
                  : 'text-slate-500'
              "
              @click="closeMenu"
            >
              {{ item.label }}
            </router-link>
          </li>
        </ul>
      </div>
    </transition>
  </header>
</template>

<script>
import BaseIcon from "./BaseIcon.vue";
import { gsap, prefersReducedMotion } from "../plugins/gsap";
import { mainMenus } from "../data/navigation";

export default {
  name: "NavbarComponent",
  components: { BaseIcon },
  data() {
    return {
      menuOpen: false,
      scrolled: false,
      hidden: false,
      lastY: 0,
      menus: mainMenus,
    };
  },
  computed: {
    solid() {
      return this.scrolled || this.menuOpen;
    },
  },
  watch: {
    $route() {
      this.closeMenu();
    },
  },
  mounted() {
    this._onScroll = () => {
      const y = window.scrollY;
      this.scrolled = y > 60;
      const goingDown = y > this.lastY;
      const shouldHide = goingDown && y > 160 && !this.menuOpen;
      if (shouldHide !== this.hidden && !prefersReducedMotion()) {
        gsap.to(this.$refs.navbar, {
          yPercent: shouldHide ? -110 : 0,
          duration: 0.45,
          ease: "power3.out",
        });
      }
      this.hidden = shouldHide;
      this.lastY = y;
    };
    window.addEventListener("scroll", this._onScroll, { passive: true });
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this._onScroll);
  },
  methods: {
    isCurrent(item) {
      return item.exact
        ? this.$route.path === item.to
        : this.$route.path.startsWith(item.to);
    },
    linkClass(item) {
      const active = this.isCurrent(item);
      if (active) {
        return [
          "after:absolute after:inset-x-0 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-amber-400",
          this.solid ? "text-emerald-950" : "text-white",
        ];
      }
      return this.solid
        ? "text-slate-500 hover:text-emerald-950"
        : "text-white/80 hover:text-white";
    },
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
    },
    closeMenu() {
      this.menuOpen = false;
    },
    onMenuEnter(el, done) {
      if (!el || !el.isConnected) return done();
      if (prefersReducedMotion()) return done();
      gsap.killTweensOf(el);
      gsap.fromTo(
        el,
        { autoAlpha: 0, height: 0 },
        {
          autoAlpha: 1,
          height: "auto",
          duration: 0.35,
          ease: "power3.out",
          onComplete: () => {
            if (el.isConnected) done();
          },
        }
      );
    },
    onMenuLeave(el, done) {
      if (!el || !el.isConnected) return done();
      if (prefersReducedMotion()) return done();
      gsap.killTweensOf(el);
      gsap.to(el, {
        autoAlpha: 0,
        height: 0,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => {
          if (el.isConnected) done();
        },
      });
    },
  },
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
