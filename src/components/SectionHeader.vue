<template>
  <div class="mx-auto max-w-2xl text-center">
    <h2 class="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
      {{ title }}
    </h2>
    <p v-if="subtitle" class="mt-4 leading-relaxed text-slate-500">
      {{ subtitle }}
    </p>
    <div class="mx-auto mt-6 h-1 w-16 rounded-full bg-amber-400" aria-hidden="true" />
  </div>
</template>

<script>
export default {
  name: "SectionHeader",
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, default: "" },
  },
};
</script>
