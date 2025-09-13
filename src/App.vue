<template>
  <div id="app">
    <!-- Navigation Bar -->
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-brand">
          <img alt="Vue logo" src="./assets/logo.png" class="nav-logo">
          <span class="brand-text">URL Shortener</span>
        </div>
        <div class="nav-links">
          <button 
            @click="currentPage = 'home'" 
            :class="{ active: currentPage === 'home' }"
            class="nav-link"
          >
            <HomeIcon />
            Home
          </button>
          <button 
            @click="currentPage = 'shortener'" 
            :class="{ active: currentPage === 'shortener' }"
            class="nav-link"
          >
            <LinkIcon />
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
import HomeIcon from './components/svgs/HomeIcon.vue';
import LinkIcon from './components/svgs/LinkIcon.vue';

export default {
  name: 'App',
  components: {
    // HelloWorld,
    UrlShorten,
    HomeIcon,
    LinkIcon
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
