<template>
  <div class="page home">
    <div class="content">
      <router-link to="/">
        <img src="@/assets/wellness.png" alt="Wellness Logo" class="logo" />
      </router-link>
      <h1> Welcome to Your Wellness Companion</h1>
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
  background: linear-gradient(to bottom right, #e0f7fa, #ffffff);
  padding: 2rem;
}

.content {
  text-align: center;
  max-width: 600px;
  animation: fadeIn 1.2s ease-in-out;
}

.logo {
  width: 100px;
  height: auto;
  margin-bottom: 1rem;
  transition: transform 0.3s ease;
}
.logo:hover {
  transform: scale(1.05);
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