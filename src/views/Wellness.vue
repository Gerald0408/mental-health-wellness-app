<template>
  <div class="page wellness">
    <div class="content">
      <h1>🍎 Wellness Tips</h1>
      <p>Discover daily habits and lifestyle changes to boost your well-being.</p>

      <ul class="tips-list">
        <li>🌞 Start your day with sunlight and a glass of water.</li>
        <li>🧘 Practice deep breathing or meditation for 5–10 minutes daily.</li>
        <li>🥗 Eat a balanced diet rich in fruits, vegetables, and whole grains.</li>
        <li>🚶‍♀️ Take short walks or stretch every hour to reduce stress and improve circulation.</li>
        <li>📵 Unplug from screens at least 30 minutes before bed for better sleep.</li>
        <li>📓 Keep a gratitude journal to reflect on positive moments each day.</li>
        <li>💧 Stay hydrated throughout the day — your brain and body will thank you.</li>
        <li>🎨 Make time for hobbies that bring you joy and creativity.</li>
      </ul>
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
  background-image: url('@/assets/ff.gif'); /* Replace with your background image */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.content {
  text-align: center;
  max-width: 600px;
  background-color: rgba(255, 255, 255, 0.85);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  animation: fadeIn 1.2s ease-in-out;
}

h1 {
  font-size: 2.5rem;
  color: #558b2f;
  margin-bottom: 1rem;
}

p {
  font-size: 1.2rem;
  color: #444;
  margin-bottom: 1.5rem;
}

.tips-list {
  list-style: none;
  padding: 0;
  text-align: left;
  font-size: 1.1rem;
  color: #333;
}

.tips-list li {
  background-color: #f1f8e9;
  margin-bottom: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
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