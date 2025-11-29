<script setup>
import { onMounted, ref } from 'vue';
import axiosClient from '../axios';
import FullPageLoader from '../components/loaders/FullPageLoader.vue';

const images = ref([]);
const show = ref(false);
const deleting = ref(new Set());
const copying = ref(new Set());

const loadImages = (showLoader = true) => {
	if (showLoader) show.value = true;

	axiosClient.get('/api/image').then(response => {
		images.value = response.data.data;
		if (showLoader) show.value = false;
	});
};

async function copyImageUrl(url, id) {
    copying.value.add(id); 

    try {
        await navigator.clipboard.writeText(url);
    } finally {
        copying.value.delete(id);
    }
}

function deleteImage(id) {
	deleting.value.add(id);
	axiosClient.delete(`/api/image/${id}`).then(response => {
		loadImages(false);
		// deleting.value.delete(id);
	});
}

onMounted(() => {
	loadImages();
})
</script>

<template>
	<!-- full page loader  -->
	<FullPageLoader :show="show" />

	<div class="images">
		<header
			class="relative bg-gray-800 after:pointer-events-none after:absolute after:inset-x-0 after:inset-y-0 after:border-y after:border-white/10">
			<div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
				<h1 class="text-3xl font-bold tracking-tight text-white">My Images</h1>
			</div>
		</header>
		<main>
			<div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
				<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
					<div v-for="image in images" :key="image.id" class="bg-white overflow-hidden shadow rounded-lg">
						<img :src="image.url" alt="Image" class="w-full h-48 object-contain">
						<div class="px-4 py-4">
							<h3 class="text-lg font-semibold text-gray-900">{{ image.label }}</h3>
							<p class="text-sm text-gray-500 mb-4">{{ image.label }}</p>
							<div class="flex justify-between ">
								<ButtonLoader type="submit" :loading="copying.has(image.id)" @click="copyImageUrl(image.url, image.id)"
									label="Copy Image Url"
									classes="rounded-md bg-indigo-600 px-3 py-1 text-sm/6 font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" />


								<ButtonLoader type="submit" :loading="deleting.has(image.id)" @click="deleteImage(image.id)"
									label="Delete"
									classes="rounded-md bg-red-600 px-3 py-1 text-sm/6 font-semibold text-white shadow-sm hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700" />


							</div>
						</div>
					</div>
				</div>
			</div>
		</main>
	</div>
</template>
