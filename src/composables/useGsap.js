import { onMounted, onBeforeUnmount } from "vue";
import { gsap, prefersReducedMotion } from "../plugins/gsap";

/**
 * Menjalankan animasi GSAP di dalam context yang otomatis
 * dibersihkan (revert) saat komponen dilepas.
 *
 * @param {import("vue").Ref|null} scopeRef ref elemen root sebagai scope (opsional)
 * @param {(ctxScope: Element) => void} build fungsi berisi timeline/animation
 */
export function useGsap(scopeRef, build) {
  let ctx;

  onMounted(() => {
    const scope = scopeRef?.value ?? undefined;
    ctx = gsap.context(() => build(scope), scope);
  });

  onBeforeUnmount(() => {
    ctx?.revert();
  });
}

/**
 * Animasi angka count-up yang dipicu ScrollTrigger sekali.
 * Dipakai untuk statistik (jumlah penduduk, dll).
 */
export function countUp(
  el,
  target,
  { duration = 1.6, suffix = "", decimals = 0 } = {}
) {
  if (!el) return;
  const format = (value) =>
    `${value.toLocaleString("id-ID", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;

  if (prefersReducedMotion()) {
    el.textContent = format(target);
    return;
  }
  const proxy = { value: 0 };
  gsap.to(proxy, {
    value: target,
    duration,
    ease: "power2.out",
    scrollTrigger: { trigger: el, start: "top 90%", once: true },
    onUpdate: () => {
      el.textContent = format(proxy.value);
    },
  });
}
