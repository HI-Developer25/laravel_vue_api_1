
import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from './components/DefaultLayout.vue'
import Home from './pages/Home.vue'
import MyImages from './pages/MyImages.vue'
import Login from './pages/Login.vue'
import Signup from './pages/Signup.vue'
import NotFound from './pages/NotFound.vue'
import useUserStore from './store/user'
import FullPageLoader from './components/loaders/FullPageLoader.vue'

const routes = [
	{
		path: '/',
		component: DefaultLayout,
		children: [
			{ path: '/', name: 'Home', component: Home, },
			{ path: '/images', name: 'MyImages', component: MyImages, },
			{ path: '/fullpage', name: 'FullPage', component: FullPageLoader, },
		],
		beforeEnter: async (to, from, next) => {
			try {
				const userStore = useUserStore();
				await userStore.fetchUser();
				next();
			} catch (error) {
				console.error("Route Guard Error:", error);
				next(false);
			}
		},
	},
	{
		path: '/login',
		name: 'Login',
		component: Login,
	},
	{
		path: '/signup',
		name: 'Signup',
		component: Signup,
	},
	{
		path: '/:pathMatch(.*)*',
		name: 'NotFound',
		component: NotFound,
	},
]

const router = createRouter({
	history: createWebHistory(),
	routes
})

export default router;