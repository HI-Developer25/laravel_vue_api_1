<template>
  <div class="w-full h-1 bg-gray-200 overflow-hidden">
    <div class="h-full bg-blue-600 animate-[progress_1.2s_linear_infinite]"></div>
  </div>
</template>

<script setup></script>

<style>
@keyframes progress {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
</style>
