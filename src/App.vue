<template>
  <div id="app">
    <!-- Navigation Bar -->
    <TopNavigation />

    <!-- Page Content -->
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script>
import TopNavigation from './components/common/TopNavigation.vue';

export default {
  name: 'App',
  components: {
    TopNavigation
  }
}
</script>

<style>
@import './assets/styles/_commom.scss';
</style>
