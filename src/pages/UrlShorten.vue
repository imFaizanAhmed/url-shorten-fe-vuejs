<template>
  <div class="url-shortener">
    <div class="container">
      <div class="header">
        <h1>URL Shortener</h1>
        <p class="subtitle">Transform long URLs into short, shareable links</p>
      </div>

      <div class="shortener-form">
        <div class="input-container">
          <div class="input-wrapper" :class="{ error: errorMessage, success: isValidUrl && longUrl }">
            <input 
              id="longUrl"
              type="text" 
              v-model="longUrl" 
              placeholder="Enter your long URL here..."
              @input="validateUrl"
              @keyup.enter="shortenUrl"
              class="url-input"
            />
            <div class="input-icon">
              <img v-if="isValidUrl && longUrl" 
                :src="getStaticResourceUrl('icons/success.svg')" 
                alt="success" 
                class="icon" />
              <img v-else-if="errorMessage" 
                :src="getStaticResourceUrl('icons/error.svg')" 
                alt="error" 
                class="icon" />
              <img v-else 
                :src="getStaticResourceUrl('icons/link.svg')" 
                alt="links" 
                class="icon" />
            </div>
          </div>
          <button 
            id="shortenUrl"
            @click="shortenUrl" 
            :disabled="!isValidUrl || !longUrl || isLoading"
            class="shorten-btn"
          >
            <span v-if="isLoading" class="loading-spinner"></span>
            <span v-else>Shorten URL</span>
          </button>
        </div>
        
        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>
      </div>

      <div v-if="shortenedUrls.length > 0" class="results-section">
        <h2>Your Shortened URLs</h2>
        <div class="url-cards">
          <div 
            v-for="(urlPair, index) in shortenedUrls" 
            :key="index" 
            class="url-card"
          >
            <div class="original-url">
              <span class="label">Original:</span>
              <span class="url">{{ truncateUrl(urlPair.original) }}</span>
            </div>
            <div class="shortened-url">
              <span class="label">Shortened:</span>
              <div class="shortened-container">
                <span class="url short">{{ urlPair.shortened }}</span>
                <button 
                  @click="copyToClipboard(urlPair.shortened, index)"
                  class="copy-btn"
                  :class="{ copied: copiedIndex === index }"
                >
                  <img v-if="copiedIndex === index"
                    :src="getStaticResourceUrl('icons/copy.svg')"
                    alt="success" 
                    class="icon" />
                  <img v-else
                    :src="getStaticResourceUrl('icons/tick.svg')"
                    alt="success" 
                    class="icon" />
                  {{ copiedIndex === index ? 'Copied!' : 'Copy' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="features">
        <div class="feature">
          <div class="feature-icon">
            <img
              :src="getStaticResourceUrl('icons/lock.svg')"
              alt="secure" 
              class="icon" />
          </div>
          <h3>Secure</h3>
          <p>Your URLs are processed securely</p>
        </div>
        <div class="feature">
          <div class="feature-icon">
            <img
              :src="getStaticResourceUrl('icons/lock.svg')"
              alt="secure" 
              class="icon" />
          </div>
          <h3>Fast</h3>
          <p>Instant URL shortening</p>
        </div>
        <div class="feature">
          <div class="feature-icon">
            <img
              :src="getStaticResourceUrl('icons/share.svg')"
              alt="secure" 
              class="icon" />
          </div>
          <h3>Shareable</h3>
          <p>Easy to share on any platform</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { utilService } from '@/services/utilService';

export default {
  name: 'url-shorten',
  data() {
    return {
      longUrl: '',
      shortenedUrls: [],
      errorMessage: '',
      isLoading: false,
      copiedIndex: -1,
      isValidUrl: false,
    }
  },
  methods: {
    getStaticResourceUrl: utilService.getStaticResourceUrl,
    validateUrl() {
      this.errorMessage = '';
      
      if (!this.longUrl) {
        this.isValidUrl = false;
        return;
      }

      // Basic URL validation
      const urlRegex = new RegExp(
        /^(https?):\/\/([a-zA-Z0-9-]+\.)*([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d+)?(\/.*)?$/
      );
      // const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
      
      if (!urlRegex.test(this.longUrl)) {
        this.errorMessage = 'Please enter a valid URL';
        this.isValidUrl = false;
        return;
      }

      this.isValidUrl = true;
    },

    async shortenUrl() {
      if (!this.isValidUrl || !this.longUrl) return;

      this.isLoading = true;
      this.errorMessage = '';

      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock URL shortening - in real app, this would be an API call
        const shortId = Math.random().toString(36).substring(2, 8);
        const shortenedUrl = `https://short.ly/${shortId}`;

        // Add protocol if missing
        let processedUrl = this.longUrl;
        if (!processedUrl.startsWith('http://') && !processedUrl.startsWith('https://')) {
          processedUrl = 'https://' + processedUrl;
        }

        this.shortenedUrls.unshift({
          original: processedUrl,
          shortened: shortenedUrl,
          id: shortId,
          createdAt: new Date()
        });

        this.longUrl = '';
        this.isValidUrl = false;

      } catch (error) {
        this.errorMessage = 'Failed to shorten URL. Please try again.';
      } finally {
        this.isLoading = false;
      }
    },

    async copyToClipboard(url, index) {
      try {
        await navigator.clipboard.writeText(url);
        this.copiedIndex = index;
        setTimeout(() => {
          this.copiedIndex = -1;
        }, 2000);
      } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = url;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        this.copiedIndex = index;
        setTimeout(() => {
          this.copiedIndex = -1;
        }, 2000);
      }
    },

    truncateUrl(url, maxLength = 50) {
      if (url.length <= maxLength) return url;
      return url.substring(0, maxLength) + '...';
    }
  }
}
</script>

<style scoped>
@import '../assets/styles/urlShorten.scss';
</style>
