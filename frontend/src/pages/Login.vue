<script setup>
import axiosClient from '../axios';
import GuestLayout from '../components/GuestLayout.vue'
import { ref } from "vue";
import router from '../router';

const isSigning = ref(false);

const data = ref({
	email: '',
	password: '',
})

const errorMessage = ref('');

function login() {
	isSigning.value = true;

	// session base auth
	axiosClient.get('/sanctum/csrf-cookie').then(response => {
		axiosClient.post('/login', data.value).then(response => {
			router.push({ name: 'Home' });
		}).catch(error => {
			console.log(error);
			errorMessage.value = error.response.data.message;
			isSigning.value = false; // stop loader
		})
	});

	// token base auth 
	// axiosClient.post('/login', data.value).then(response => {
	// 	localStorage.setItem('token', response.data.token)
	// 	router.push({ name: 'Home' });
	// }).catch(error => {
	// 	console.log(error);
	// 	errorMessage.value = error.response.data.message;
	// 	isSigning.value = false; // stop loader
	// })
}
</script>

<template>
	<GuestLayout>
		<h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Sign in to your account</h2>
		<div v-if="errorMessage" class="py-2 mt-4 px-3 text-white rounded bg-red-400">
			{{ errorMessage }}
		</div>
		<div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
			<form class="space-y-6" @submit.prevent="login">
				<div>
					<label for="email" class="block text-sm/6 font-medium text-gray-100">Email address</label>
					<div class="mt-2">
						<input type="email" v-model="data.email" name="email" id="email" autocomplete="email"
							required=""
							class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
					</div>
				</div>

				<div>
					<div class="flex items-center justify-between">
						<label for="password" class="block text-sm/6 font-medium text-gray-100">Password</label>
						<div class="text-sm">
							<a href="#" class="font-semibold text-indigo-400 hover:text-indigo-300">Forgot password?</a>
						</div>
					</div>
					<div class="mt-2">
						<input type="password" v-model="data.password" name="password" id="password"
							autocomplete="current-password" required=""
							class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
					</div>
				</div>

				<div>
					<ButtonLoader label="Sign in" type="submit" :loading="isSigning"
						classes="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500" />
				</div>
			</form>

			<p class="mt-10 text-center text-sm/6 text-gray-400">
				Not have an account?
				{{ ' ' }}
				<RouterLink :to="{ name: 'Signup' }" href="#"
					class="font-semibold text-indigo-400 hover:text-indigo-300">
					Create an account</RouterLink>
			</p>
		</div>
	</GuestLayout>
</template>

<script scoped>
</script>