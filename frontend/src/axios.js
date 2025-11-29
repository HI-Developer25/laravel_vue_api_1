import axios from "axios"
import router from "./router";

const axiosClient = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL,

	// session base autentication
	withCredentials: true,
	withXSRFToken: true,

	// for token base authentication: there is no need of below code
	// 	withCredentials: true,
	// withXSRFToken: true,
})

// for token base authentication:
// axiosClient.interceptors.request.use(config => {
// 	config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;

// 	return config;
// })

axiosClient.interceptors.response.use((response) => {
	return response;
}, error => {
	if (error.response && error.response.status === 401) {
		router.push({name:'Login'})
	}

	throw error;
})

export default axiosClient