import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { getAiMessage } from './services/aiService'

// Example AI call on startup
getAiMessage("I feel tired and stressed").then(response => {
  console.log("AI Response:", response)
})

createApp(App).use(router).mount('#app')