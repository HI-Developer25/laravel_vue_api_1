import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import router from './router';
import {createPinia} from 'pinia'

const pinia = createPinia();

createApp(App).use(router).use(pinia).mount('#app');



// ==============================
//  Global component Declaration
// ==============================

// import { createApp } from 'vue'
// import App from './App.vue'

// import ButtonLoader from '@/components/loaders/ButtonLoader.vue'
// import FullPageLoader from '@/components/loaders/FullPageLoader.vue'
// import InlineSpinner from '@/components/loaders/InlineSpinner.vue'
// import DotsLoader from '@/components/loaders/DotsLoader.vue'
// import BarLoader from '@/components/loaders/BarLoader.vue'
// import SkeletonText from '@/components/loaders/SkeletonText.vue'
// import SkeletonCard from '@/components/loaders/SkeletonCard.vue'
// import PageSectionLoader from '@/components/loaders/PageSectionLoader.vue'

// const app = createApp(App)

// // register globally
// app.component('ButtonLoader', ButtonLoader)
// app.component('FullPageLoader', FullPageLoader)
// app.component('InlineSpinner', InlineSpinner)
// app.component('DotsLoader', DotsLoader)
// app.component('BarLoader', BarLoader)
// app.component('SkeletonText', SkeletonText)
// app.component('SkeletonCard', SkeletonCard)
// app.component('PageSectionLoader', PageSectionLoader)

// app.mount('#app')
