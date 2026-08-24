<template>
  <Teleport to="body">
    <transition :css="false" @enter="onEnter" @leave="onLeave">
      <div
        v-if="open"
        class="fixed inset-0 z-[90]"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
      >
        <div
          ref="backdrop"
          class="absolute inset-0 bg-emerald-950/60 backdrop-blur-sm"
          @click="$emit('close')"
        />
        <div class="absolute inset-0 overflow-y-auto p-3 sm:p-6">
          <div class="flex min-h-full items-center justify-center">
            <div
              ref="panel"
              class="relative w-full overflow-hidden rounded-3xl bg-white shadow-premium-hover"
              :class="maxWidthClass"
              @click.stop
            >
              <button
                type="button"
                class="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-all duration-200 hover:rotate-90 hover:bg-emerald-100 hover:text-emerald-700"
                aria-label="Tutup"
                @click="$emit('close')"
              >
                <BaseIcon name="times" :size="18" />
              </button>
              <slot />
            </div>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script>
import BaseIcon from "./BaseIcon.vue";
import { gsap, prefersReducedMotion } from "../plugins/gsap";

export default {
  name: "AppModal",
  components: { BaseIcon },
  props: {
    open: { type: Boolean, default: false },
    title: { type: String, default: "" },
    maxWidth: { type: String, default: "lg" },
  },
  emits: ["close"],
  computed: {
    maxWidthClass() {
      return {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl",
        "3xl": "max-w-3xl",
      }[this.maxWidth] || "max-w-lg";
    },
  },
  watch: {
    open(value) {
      document.body.style.overflow = value ? "hidden" : "";
    },
  },
  mounted() {
    this._onKeydown = (e) => {
      if (e.key === "Escape") this.$emit("close");
    };
    document.addEventListener("keydown", this._onKeydown);
  },
  beforeUnmount() {
    document.removeEventListener("keydown", this._onKeydown);
    document.body.style.overflow = "";
    this._tl?.kill();
    this._tl = null;
  },
  methods: {
    onEnter(el, done) {
      const backdrop = this.$refs.backdrop;
      const panel = this.$refs.panel;
      if (!backdrop || !panel || !panel.isConnected) return done();
      if (prefersReducedMotion()) return done();
      this._tl = gsap
        .timeline({
          onComplete: () => {
            if (panel.isConnected) done();
          },
        })
        .fromTo(backdrop, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 })
        .fromTo(
          panel,
          { autoAlpha: 0, y: 40, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, ease: "power3.out" },
          "<0.05"
        );
    },
    onLeave(el, done) {
      const backdrop = this.$refs.backdrop;
      const panel = this.$refs.panel;
      if (!backdrop || !panel || !panel.isConnected) return done();
      if (prefersReducedMotion()) return done();
      this._tl?.kill();
      this._tl = gsap
        .timeline({
          onComplete: () => {
            if (panel.isConnected) done();
          },
        })
        .to(panel, {
          autoAlpha: 0,
          y: 24,
          scale: 0.97,
          duration: 0.25,
          ease: "power2.in",
        })
        .to(backdrop, { autoAlpha: 0, duration: 0.2 }, "<0.05");
    },
  },
};
</script>
