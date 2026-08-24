<template>
  <Teleport to="body">
    <div class="pointer-events-none fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-3 px-4 sm:items-end sm:px-6">
      <transition-group :css="false" @enter="onEnter" @leave="onLeave">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border px-5 py-4 shadow-glass backdrop-blur-md"
          :class="styles[toast.type]"
        >
          <BaseIcon :name="icons[toast.type]" :size="20" />
          <p class="flex-1 text-sm font-semibold">{{ toast.message }}</p>
          <button
            type="button"
            class="shrink-0 opacity-60 transition-opacity hover:opacity-100"
            aria-label="Tutup notifikasi"
            @click="dismiss(toast.id)"
          >
            <BaseIcon name="times" :size="16" />
          </button>
        </div>
      </transition-group>
    </div>
  </Teleport>
</template>

<script>
import BaseIcon from "./BaseIcon.vue";
import { gsap, prefersReducedMotion } from "../plugins/gsap";
import { useToast } from "../composables/useToast";

export default {
  name: "ToastHost",
  components: { BaseIcon },
  setup() {
    const { toasts, dismiss } = useToast();
    return { toasts, dismiss };
  },
  data() {
    return {
      styles: {
        success:
          "border-emerald-200 bg-emerald-50/95 text-emerald-800",
        error: "border-red-200 bg-red-50/95 text-red-700",
        info: "border-slate-200 bg-white/95 text-slate-700",
      },
      icons: {
        success: "check-circle",
        error: "alert-triangle",
        info: "info",
      },
    };
  },
  methods: {
    onEnter(el, done) {
      if (!el || !el.isConnected) return done();
      if (prefersReducedMotion()) return done();
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: -24, scale: 0.95 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          ease: "back.out(1.6)",
          onComplete: () => {
            if (el.isConnected) done();
          },
        }
      );
    },
    onLeave(el, done) {
      if (!el || !el.isConnected) return done();
      if (prefersReducedMotion()) return done();
      gsap.to(el, {
        autoAlpha: 0,
        x: 40,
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
