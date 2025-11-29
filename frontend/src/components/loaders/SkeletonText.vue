<template>
  <div class="animate-pulse space-y-3">
    <div v-for="i in lines" :key="i"
      class="h-4 bg-gray-300 rounded"
      :class="i === 1 ? 'w-3/4' : i === lines ? 'w-1/2' : 'w-full'"
    ></div>
  </div>
</template>

<script setup>
defineProps({
  lines: { type: Number, default: 3 },
});
</script>
