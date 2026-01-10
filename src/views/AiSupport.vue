<template>
  <div class="chat-page">
    <div class="chat-container">
      <router-link to="/">
        <img src="@/assets/c.png" alt="Wellness Logo" class="logo" />
      </router-link>

      <h1>AI Support</h1>
      <div class="chat-box">
        <div v-for="(msg, index) in messages" :key="index" :class="['message', msg.sender]">
          <p>{{ msg.text }}</p>
        </div>
      </div>
      <form @submit.prevent="sendMessage">
        <input v-model="userInput" type="text" placeholder="Type your message..." />
        <button type="submit">Send</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const userInput = ref('')
const messages = ref([
  { sender: 'ai', text: 'Hi there! I’m your AI wellness companion. How can I support you today?' }
])

function getAIResponse(message) {
  const msg = message.toLowerCase()

  if (msg.includes('sad') || msg.includes('depressed')) {
    return "I'm really sorry you're feeling this way. You're not alone — would you like to try a calming exercise together?"
  } else if (msg.includes('anxious') || msg.includes('nervous')) {
    return "Let’s take a deep breath together. Inhale... hold... and exhale. You’re doing great."
  } else if (msg.includes('happy') || msg.includes('good')) {
    return "That’s wonderful to hear! What’s been making you feel this way?"
  } else if (msg.includes('help') || msg.includes('support')) {
    return "I'm here for you. Would you like to talk about what’s on your mind or get some wellness tips?"
  } else {
    const genericReplies = [
      "Tell me more about that.",
      "I'm listening. What else is on your mind?",
      "That sounds important. How does it make you feel?",
      "Would you like to explore a breathing exercise or a wellness tip?"
    ]
    return genericReplies[Math.floor(Math.random() * genericReplies.length)]
  }
}

function sendMessage() {
  if (!userInput.value.trim()) return

  const userMsg = userInput.value
  messages.value.push({ sender: 'user', text: userMsg })

  setTimeout(() => {
    const aiReply = getAIResponse(userMsg)
    messages.value.push({ sender: 'ai', text: aiReply })
  }, 800)

  userInput.value = ''
}
</script>

<style scoped>
.chat-page {
  height: 100vh;
  background-image: url('@/assets/g.gif'); /* Replace with your background image */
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

form {
  display: flex;
  gap: 0.5rem;
}

input {
  flex: 1;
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