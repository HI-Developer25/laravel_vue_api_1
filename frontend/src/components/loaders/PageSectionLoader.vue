<template>
  <div class="py-20 flex flex-col items-center justify-center">
    <div class="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    <p class="mt-3 text-gray-600">{{ text }}</p>
  </div>
</template>

<script setup>
defineProps({
  text: { type: String, default: "Loading..." },
});
</script>
