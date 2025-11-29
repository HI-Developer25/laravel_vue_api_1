<script setup>
import axiosClient from '../axios';
import GuestLayout from '../components/GuestLayout.vue';
import { ref } from "vue";
import router from '../router';


const isCreating = ref(false);

const data = ref({
	name: '',
	email: '',
	password: '',
	password_confirmation: '',
})

const errors = ref({});


function submit() {
	isCreating.value = true;

	axiosClient.get('/sanctum/csrf-cookie').then(response => {
		axiosClient.post('/register', data.value).then(response => {
			router.push({ name: 'Home' });
		}).catch(error => {
			console.log(error);
			if (error.response && error.response.data) {
				errors.value = error.response.data.errors || {};
			}
			isCreating.value = false; // stop loader
		});
	})
}

</script>

<template>
	<GuestLayout>
		<h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Create new account</h2>
		<!-- <div v-if="errorMessage" class="py-2 mt-4 px-3 text-white rounded bg-red-400">
			{{ errorMessage }}
		</div> -->
		<div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
			<form class="space-y-4" @submit.prevent="submit">
				<div>
					<label for="name" class="block text-sm/6 font-medium text-gray-100">Full name</label>
					<div class="mt-2">
						<input v-model="data.name" name="name" id="name" required=""
							class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
						<span v-if="errors.name" class="text-red-400 text-sm mt-1">
							{{ errors.name[0] }}
						</span>
					</div>
				</div>
				<div>
					<label for="email" class="block text-sm/6 font-medium text-gray-100">Email address</label>
					<div class="mt-2">
						<input type="email" v-model="data.email" name="email" id="email" autocomplete="email"
							required=""
							class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
						<span v-if="errors.email" class="text-red-400 text-sm mt-1">
							{{ errors.email[0] }}
						</span>
					</div>
				</div>

				<div>
					<label for="password" class="block text-sm/6 font-medium text-gray-100">Password</label>
					<div class="mt-2">
						<input type="password" v-model="data.password" name="password" id="password" required=""
							class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
						<span v-if="errors?.password && !errors.password.some(msg => msg.includes('confirmation'))" class="text-red-400 text-sm mt-1">
							{{ errors.password[0] }}
						</span>
					</div>
				</div>

				<div>
					<label for="passwordConfirmation" class="block text-sm/6 font-medium text-gray-100">Confirm
						Password</label>
					<div class="mt-2">
						<input type="password" v-model="data.password_confirmation" name="passwordConfirmation"
							id="passwordConfirmation" required=""
							class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
						<span v-if="errors?.password && errors.password.some(msg => msg.includes('confirmation'))" class="text-red-400 text-sm mt-1">
							The password field confirmation does not match.
						</span>
					</div>
				</div>

				<div>
					<ButtonLoader type="submit" label="Create an account" :loading="isCreating"
						classes="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500" />
				</div>
			</form>

			<p class="mt-10 text-center text-sm/6 text-gray-400">
				Already have an account?
				{{ ' ' }}
				<RouterLink :to="{ name: 'Login' }" href="#"
					class="font-semibold text-indigo-400 hover:text-indigo-300">
					Login from here</RouterLink>
			</p>
		</div>
	</GuestLayout>

</template>

<script scoped>
</script>