<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
  >
    <div class="w-14 h-14 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
  </div>
</template>

<script setup>
defineProps({ show: Boolean });
</script>

