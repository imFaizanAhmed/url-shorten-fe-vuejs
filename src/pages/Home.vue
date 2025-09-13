<template>
  <div class="welcome-section">
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">
            Shorten Your URLs
            <span class="highlight">Instantly</span>
          </h1>
          <p class="hero-subtitle">
            Transform long URLs into short, shareable links. Get detailed analytics, 
            custom QR codes, and manage all your links in one place.
          </p>
          
          <!-- CTA Buttons -->
          <div class="cta-buttons">
            <router-link to="/shortener" class="cta-primary">
              <LinkIcon class="cta-icon" />
              Quick Shorten
            </router-link>
            <router-link to="/login" class="cta-secondary">
              <img :src="getStaticResourceUrl('icons/lock.svg')" alt="account" class="cta-icon" />
              Create Account
            </router-link>
          </div>

          <!-- Quick Stats -->
          <div class="stats">
            <div class="stat">
              <span class="stat-number">10K+</span>
              <span class="stat-label">URLs Shortened</span>
            </div>
            <div class="stat">
              <span class="stat-number">99.9%</span>
              <span class="stat-label">Uptime</span>
            </div>
            <div class="stat">
              <span class="stat-number">5M+</span>
              <span class="stat-label">Clicks Tracked</span>
            </div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="phone-mockup">
            <div class="phone-screen">
              <div class="app-ui">
                <div class="url-bar">https://example.com/very-long-url...</div>
                <div class="arrow">↓</div>
                <div class="short-url">short.ly/abc123</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="container">
        <div class="section-header">
          <h2>Why Choose Our URL Shortener?</h2>
          <p>Get more than just shorter links</p>
        </div>
        
        <div class="features-grid">
          <!-- Guest Features -->
          <div class="feature-card guest">
            <div class="feature-icon">
              <LinkIcon class="icon" />
            </div>
            <h3>Free Quick Shortening</h3>
            <p>Instantly shorten URLs without any registration. Perfect for one-time use.</p>
            <ul class="feature-list">
              <li>✓ Instant shortening</li>
              <li>✓ Reliable links</li>
              <li>✓ No registration needed</li>
            </ul>
          </div>

          <!-- Account Features -->
          <div class="feature-card premium">
            <div class="feature-badge">🚀 Account Benefits</div>
            <div class="feature-icon">
              <img :src="getStaticResourceUrl('icons/lock.svg')" alt="premium" class="icon" />
            </div>
            <h3>Comprehensive Link Analytics</h3>
            <p>Transform your short links into powerful marketing tools with detailed performance insights.</p>
            <ul class="feature-list">
              <li>📊 Real-time click statistics & trends</li>
              <li>🌍 Geographic location tracking</li>
              <li>📱 Device & browser analytics</li>
              <li>📈 Click-through rate optimization</li>
              <li>🔗 Referrer source tracking</li>
              <li>📅 Time-based performance reports</li>
              <li>🎯 Audience demographic insights</li>
            </ul>
            <div class="premium-highlight">
              <strong>Get 10x more insights than basic shortening!</strong>
            </div>
          </div>

        </div>
      </div>
    </section>
  </div>
</div>
</template>

<script>
import { utilService } from '@/services/utilService';
import LinkIcon from '../components/svgs/LinkIcon.vue';

export default {
  name: 'home-page',
  components: {
    LinkIcon
  },
  methods: {
    getStaticResourceUrl: utilService.getStaticResourceUrl,
  }
}
</script>

<style scoped>
@import '../assets/styles/home.scss';
</style>
