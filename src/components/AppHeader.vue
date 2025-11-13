<template>
  <header class="app-header">
    <p>TODO APP</p>
  </header>
</template>

<style scoped>
.app-header {
  background-color: #4a90e2; /* Nice blue color */
  color: white;
  text-align: center;
  padding: 1rem 0;
  font-family: 'Inter', sans-serif;
  font-size: 1.5rem;
  font-weight: bold;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  z-index: 1000;
}

.app-header p {
  margin: 0; /* Remove default paragraph margin */
}
</style>
