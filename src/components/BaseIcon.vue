<script>
import { ICONS } from "../utils/icons";

const ALIASES = {
  "calendar-alt": "calendar",
  "ellipsis-h": "ellipsis",
  "exclamation-triangle": "alert-triangle",
  "user-alt": "user",
  "hands-helping": "handshake",
  heartbeat: "heart-pulse",
  "shield-alt": "shield",
  "sync-alt": "sync",
  mars: "male",
  "map-marked-alt": "map",
  "map-marker-alt": "map-pin",
  "info-circle": "info",
  "quote-left": "quote",
};

export default {
  name: "BaseIcon",
  props: {
    name: { type: String, required: true },
    size: { type: [Number, String], default: 24 },
    strokeWidth: { type: [Number, String], default: 1.8 },
  },
  computed: {
    markup() {
      const raw = String(this.name ?? "")
        .replace(/^fa[bsr]?[-\s]/, "")
        .trim();
      if (!raw) {
        return '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11.5V16"/>';
      }
      const key = ALIASES[raw] || raw;
      return (
        ICONS[key] ||
        ICONS[key.toLowerCase()] ||
        '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11.5V16"/>'
      );
    },
  },
};
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="markup"
  />
</template>
