<template>
  <div id="app">
    <!-- Navigation Bar -->
    <TopNavigation />

    <!-- Page Content -->
    <main class="main-content">
      <router-view />
    </main>

    <!-- Footer -->
    <FooterComponent />
  </div>
</template>

<script>
import TopNavigation from './components/common/TopNavigation.vue';
import FooterComponent from './components/common/footer.vue';

export default {
  name: 'App',
  components: {
    TopNavigation,
    FooterComponent
  }
}
</script>

<style>
@import './assets/styles/_commom.scss';
</style>
