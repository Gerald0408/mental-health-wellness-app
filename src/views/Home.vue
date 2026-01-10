<template>
  <div class="page home">
    <div class="content">
      <router-link to="/">
        <img src="@/assets/wellness.png" alt="Wellness Logo" class="logo" />
      </router-link>
      <h1>Welcome to Your Wellness Companion</h1>
      <p>Explore tools and tips to support your mental health journey.</p>
      <router-link to="/breathing" class="cta-button">Start Breathing Exercise</router-link>
    </div>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  padding: 2rem;
  background-image: url('@/assets/dd.gif'); /* Replace with your background image */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.content {
  text-align: center;
  max-width: 600px;
  background-color: rgba(255, 255, 255, 0.85); /* Optional: adds contrast */
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  animation: fadeIn 1.2s ease-in-out;
}

.logo {
  width: 120px;
  height: auto;
  margin-bottom: 1.5rem;
  transition: transform 0.3s ease;
}
.logo:hover {
  transform: scale(1.08);
}

h1 {
  font-size: 2.8rem;
  color: #00796b;
  margin-bottom: 1rem;
}

p {
  font-size: 1.3rem;
  color: #555;
  margin-bottom: 2rem;
}

.cta-button {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: #00796b;
  color: white;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.cta-button:hover {
  background-color: #004d40;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>