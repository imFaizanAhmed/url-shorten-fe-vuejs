<template>
  <div id="app">
    <!-- Navigation Bar -->
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-brand">
          <img alt="Vue logo" src="./assets/logo.png" class="nav-logo">
          <span class="brand-text">Vue App</span>
        </div>
        <div class="nav-links">
          <button 
            @click="currentPage = 'home'" 
            :class="{ active: currentPage === 'home' }"
            class="nav-link"
          >
            <svg class="nav-icon" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
            </svg>
            Home
          </button>
          <button 
            @click="currentPage = 'shortener'" 
            :class="{ active: currentPage === 'shortener' }"
            class="nav-link"
          >
            <svg class="nav-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clip-rule="evenodd" />
            </svg>
            URL Shortener
          </button>
        </div>
      </div>
    </nav>

    <!-- Page Content -->
    <main class="main-content">
      <!-- Home Page -->
      <div v-if="currentPage === 'home'" class="page-container">
        <div class="welcome-section">
          <img alt="Vue logo" src="./assets/logo.png" class="main-logo">
          <!-- <HelloWorld msg="Welcome to Your Vue.js App"/> -->
        </div>
      </div>

      <!-- URL Shortener Page -->
      <div v-if="currentPage === 'shortener'" class="page-container">
        <UrlShorten />
      </div>
    </main>
  </div>
</template>

<script>
// import HelloWorld from './components/HelloWorld.vue'
import UrlShorten from './pages/UrlShorten.vue';

export default {
  name: 'App',
  components: {
    // HelloWorld,
    UrlShorten
  },
  data() {
    return {
      currentPage: 'shortener' // Start with URL shortener page
    }
  }
}
</script>

<style>
@import './assets/styles/_commom.scss';
</style>
