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
                  <svg v-if="copiedIndex === index" class="icon" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  <svg v-else class="icon" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z"></path>
                    <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z"></path>
                  </svg>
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
            <svg class="icon" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd" />
            </svg>
          </div>
          <h3>Secure</h3>
          <p>Your URLs are processed securely</p>
        </div>
        <div class="feature">
          <div class="feature-icon">
            <svg class="icon" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clip-rule="evenodd" />
            </svg>
          </div>
          <h3>Fast</h3>
          <p>Instant URL shortening</p>
        </div>
        <div class="feature">
          <div class="feature-icon">
            <svg class="icon" viewBox="0 0 20 20" fill="currentColor">
              <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z"></path>
            </svg>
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
