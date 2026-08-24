import { gsap, prefersReducedMotion } from "../plugins/gsap";

const defaults = {
  y: 36,
  duration: 0.8,
  ease: "power3.out",
};

export const reveal = {
  mounted(el, binding) {
    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: 1 });
      return;
    }
    const opts = { ...defaults, ...(binding.value || {}) };
    el._revealCtx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: opts.y },
        {
          autoAlpha: 1,
          y: 0,
          duration: opts.duration,
          delay: opts.delay || 0,
          ease: opts.ease,
          scrollTrigger: {
            trigger: opts.trigger || el,
            start: opts.start || "top 85%",
            once: true,
          },
        }
      );
    });
  },
  beforeUnmount(el) {
    el._revealCtx?.revert();
    el._revealCtx = null;
  },
};

export const revealStagger = {
  mounted(el, binding) {
    if (prefersReducedMotion()) return;
    const opts = {
      selector: ":scope > *",
      each: 0.1,
      y: 32,
      duration: 0.75,
      start: "top 85%",
      ...(binding.value || {}),
    };
    const items = el.querySelectorAll(opts.selector);
    if (!items.length) return;
    el._staggerCtx = gsap.context(() => {
      gsap.fromTo(
        items,
        { autoAlpha: 0, y: opts.y },
        {
          autoAlpha: 1,
          y: 0,
          duration: opts.duration,
          ease: "power3.out",
          stagger: opts.each,
          scrollTrigger: { trigger: el, start: opts.start, once: true },
        }
      );
    });
  },
  beforeUnmount(el) {
    el._staggerCtx?.revert();
    el._staggerCtx = null;
  },
};
