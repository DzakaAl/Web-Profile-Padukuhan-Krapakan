import { ref } from "vue";

const toasts = ref([]);
let nextId = 0;

export function useToast() {
  function show(message, type = "success", duration = 3200) {
    const id = ++nextId;
    toasts.value.push({ id, message, type });
    setTimeout(() => dismiss(id), duration);
  }

  function dismiss(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  }

  return { toasts, show, dismiss };
}
