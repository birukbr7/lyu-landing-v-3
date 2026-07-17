import { createApp } from 'vue'
import App from './App.vue'
import { installReveal } from './composables/reveal'
import './styles/main.css'

const app = createApp(App)
installReveal(app)
app.mount('#app')
