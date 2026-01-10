<template>
  <div class="page breathing">
    <div class="content">
      <router-link to="/">
        <img src="@/assets/ge.gif" alt="Wellness Logo" class="logo" />
      </router-link>

      <h1>🧘 Breathing Exercises</h1>
      <p>Take a moment to relax and follow guided breathing techniques.</p>

      <form @submit.prevent="addExercise" class="exercise-form">
        <input v-model="newExercise" placeholder="Add a new breathing exercise..." />
        <button type="submit">Add</button>
      </form>

      <ul class="exercise-list">
        <li v-for="(exercise, index) in exercises" :key="index">
          {{ exercise }}
          <button @click="removeExercise(index)">🗑️</button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const newExercise = ref('')
const exercises = ref([])

function addExercise() {
  if (newExercise.value.trim()) {
    exercises.value.push(newExercise.value.trim())
    newExercise.value = ''
  }
}

function removeExercise(index) {
  exercises.value.splice(index, 1)
}
</script>

<style scoped>
.page {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  padding: 2rem;
  background-image: url('@/assets/gege.jpg'); /* Replace with your image */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.content {
  text-align: center;
  max-width: 600px;
  width: 100%;
  background-color: rgba(255, 255, 255, 0.85); /* Optional: adds contrast */
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.logo {
  width: 180px;
  height: auto;
  margin-bottom: 1.5rem;
  transition: transform 0.3s ease;
}
.logo:hover {
  transform: scale(1.08);
}

h1 {
  font-size: 2.5rem;
  color: #1565c0;
  margin-bottom: 1rem;
}

p {
  font-size: 1.2rem;
  color: #444;
  margin-bottom: 2rem;
}

.exercise-form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

input {
  flex: 1;
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid #ccc;
}

button {
  padding: 0.5rem 1rem;
  background-color: #1565c0;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.exercise-list {
  list-style: none;
  padding: 0;
}

.exercise-list li {
  background: #bbdefb;
  margin-bottom: 0.5rem;
  padding: 0.75rem;
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>