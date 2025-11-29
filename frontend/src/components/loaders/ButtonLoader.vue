<template>
	<button :type="type" :disabled="loading" :class="[
		// static classes (loader ke liye required)
		'relative flex items-center justify-center gap-2 disabled:opacity-60',

		// all dynamic classes from parent
		classes
	]">
		<span v-if="!loading">{{ label }}</span>

		<!-- spinner -->
		<span v-if="loading"
			class="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
	</button>
</template>

<script setup>
defineProps({
	label: { type: String, default: "Submit" },
	type: { type: String, default: "submit" },
	loading: { type: Boolean, default: false },
	classes: { type: String, default: "" }, // dynamic tailwind classes
});
</script>
