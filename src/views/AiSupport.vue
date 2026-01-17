<template>
  <div class="chat-page">
    <div class="chat-container">
      <router-link to="/">
        <img src="@/assets/c.png" alt="Wellness Logo" class="logo" />
      </router-link>

      <h1>AI Mood Support</h1>

      <!-- History Section -->
      <div class="history-box">
        <h2 class="history-title">History</h2>
        <ul>
          <li
            v-for="(entry, i) in history"
            :key="i"
            @click="reuseHistory(entry)"
            class="history-item"
          >
            {{ entry }}
          </li>
        </ul>
      </div>

      <div class="chat-box">
        <div
          v-for="(msg, index) in messages"
          :key="index"
          :class="['message', msg.sender]"
        >
          <p>{{ msg.text }}</p>
          <div v-if="msg.sender === 'ai'" class="reactions">
            <button @click="reactToMessage(index, 'like')">👍 {{ msg.reactions?.like || 0 }}</button>
            <button @click="reactToMessage(index, 'heart')">❤️ {{ msg.reactions?.heart || 0 }}</button>
            <button @click="reactToMessage(index, 'angry')">😠 {{ msg.reactions?.angry || 0 }}</button>
            <button @click="reactToMessage(index, 'confused')">😕 {{ msg.reactions?.confused || 0 }}</button>
          </div>
        </div>
      </div>

      <form @submit.prevent="sendMessage">
        <select v-model="selectedMood" class="border p-2 rounded w-full mb-2">
          <option disabled value="">-- Choose a mood (optional) --</option>
          <option v-for="option in moodOptions" :key="option" :value="option">
            {{ option }}
          </option>
        </select>

        <input
          v-model="userInput"
          type="text"
          placeholder="Type your message..."
        />
        <button type="submit" :disabled="!userInput.trim() && !selectedMood">
          {{ loading ? 'Thinking...' : 'Send' }}
        </button>
      </form>

      <p class="text-xs text-gray-500 mt-4">
        ⚠️ This is not medical advice. For serious concerns, please consult a professional.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getAiMessage } from '../services/aiService'

const userInput = ref('')
const selectedMood = ref('')
const moodOptions = ['Stress', 'Sad', 'Tired', 'Anxious', 'Other']
const loading = ref(false)
const history = ref([])

const messages = ref([
  {
    sender: 'ai',
    text: 'Hi there! I’m your AI wellness companion. How can I support you today?',
    reactions: { like: 0, heart: 0, angry: 0, confused: 0 }
  }
])

function detectLanguage(text) {
  const tagalogWords = ['ang', 'ng', 'sa', 'ako', 'ikaw', 'siya', 'hindi', 'oo', 'huwag', 'paki']
  const kapampanganWords = ['ing', 'mu', 'ya', 'king', 'eka', 'ala', 'nanu', 'kaya']

  const lower = text.toLowerCase()
  const tagalogCount = tagalogWords.filter(word => lower.includes(word)).length
  const kapampanganCount = kapampanganWords.filter(word => lower.includes(word)).length

  if (tagalogCount === 0 && kapampanganCount === 0) return 'en'
  return tagalogCount >= kapampanganCount ? 'tl' : 'kap'
}

async function sendMessage() {
  const input = selectedMood.value || userInput.value
  if (!input.trim()) return

  messages.value.push({ sender: 'user', text: input })
  history.value.unshift(input)
  userInput.value = ''
  selectedMood.value = ''
  loading.value = true

  try {
    const lang = detectLanguage(input)
    const prompt = `Give a supportive message for someone who feels: "${input}". Respond in the same language as the input. If the input is in Kapampangan, reply in Kapampangan.`
    const aiReply = await getAiMessage(prompt)
    messages.value.push({
      sender: 'ai',
      text: aiReply,
      reactions: { like: 0, heart: 0, angry: 0, confused: 0 }
    })
  } catch (error) {
    messages.value.push({ sender: 'ai', text: 'Sorry, something went wrong.' })
  } finally {
    loading.value = false
  }
}

function reactToMessage(index, type) {
  const msg = messages.value[index]
  if (msg.sender === 'ai') {
    msg.reactions[type]++
  }
}

function reuseHistory(entry) {
  userInput.value = entry
  sendMessage()
}
</script>

<style scoped>
.chat-page {
  height: 100vh;
  background-image: url('@/assets/g.gif');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.chat-container {
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  padding: 2rem;
  max-width: 600px;
  width: 100%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.logo {
  width: 120px;
  height: auto;
  margin-bottom: 1rem;
  transition: transform 0.3s ease;
}
.logo:hover {
  transform: scale(1.08);
}

h1 {
  color: #6a1b9a;
  margin-bottom: 1rem;
}

.history-box {
  text-align: left;
  background-color: #fdfdfd;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1rem;
  max-height: 150px;
  overflow-y: auto;
  margin-bottom: 1rem;
}

.history-title {
  font-weight: bold;
  margin-bottom: 0.5rem;
  color: #6a1b9a;
}

.history-box ul {
  list-style: disc;
  padding-left: 1.2rem;
  margin: 0;
}

.history-item {
  font-size: 0.9rem;
  margin-bottom: 0.3rem;
  color: #333;
  cursor: pointer;
  transition: color 0.2s ease;
}
.history-item:hover {
  color: #6a1b9a;
  text-decoration: underline;
}

.chat-box {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 1rem;
  height: 300px;
  overflow-y: auto;
  background-color: #f3f3f3;
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.message {
  max-width: 80%;
  padding: 0.6rem 1rem;
  border-radius: 12px;
  word-wrap: break-word;
}

.user {
  align-self: flex-end;
  background-color: #e3f2fd;
  color: #1565c0;
  text-align: right;
}

.ai {
  align-self: flex-start;
  background-color: #ede7f6;
  color: #6a1b9a;
  text-align: left;
}

.reactions {
  margin-top: 0.5rem;
  display: flex;
  gap: 0.5rem;
  justify-content: flex-start;
}

.reactions button {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  transition: transform 0.1s ease;
}

.reactions button:hover {
  transform: scale(1.2);
}

form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

input {
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid #ccc;
}

button {
  padding: 0.5rem 1rem;
  background-color: #6a1b9a;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>