<template>
  <div class="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-700">
    <NavbarComponent />
    <main class="flex-1">
      <router-view v-slot="{ Component }">
        <transition :css="false" mode="out-in" @enter="onPageEnter" @leave="onPageLeave">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <FooterComponent />
    <ToastHost />
  </div>
</template>

<script>
import NavbarComponent from "./components/NavbarComponent.vue";
import FooterComponent from "./components/FooterComponent.vue";
import ToastHost from "./components/ToastHost.vue";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./plugins/gsap";
import { useRouter } from "vue-router";

export default {
  name: "App",
  components: { NavbarComponent, FooterComponent, ToastHost },
  setup() {
    const router = useRouter();
    router.afterEach(() => {
      window.scrollTo(0, 0);
      requestAnimationFrame(() => {
        try {
          ScrollTrigger.refresh();
        } catch (e) {
          /* abaikan refresh saat transisi view */
        }
      });
    });
    return {};
  },
  methods: {
    onPageEnter(el, done) {
      if (!el || !el.isConnected) return done();
      if (prefersReducedMotion()) return done();
      gsap.killTweensOf(el);
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
          onComplete: () => {
            if (el.isConnected) done();
          },
        }
      );
    },
    onPageLeave(el, done) {
      if (!el || !el.isConnected) return done();
      if (prefersReducedMotion()) return done();
      gsap.killTweensOf(el);
      gsap.to(el, {
        autoAlpha: 0,
        y: -16,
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
