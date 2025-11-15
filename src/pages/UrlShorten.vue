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
              <LinkIcon />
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
import { apiService } from '@/services/apiService';
import LinkIcon from '../components/svgs/LinkIcon.vue';

export default {
  name: 'url-shorten',
  components: {
    LinkIcon
  },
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

      // Use the API service validation
      this.isValidUrl = apiService.isValidUrl(this.longUrl);
      
      if (!this.isValidUrl) {
        this.errorMessage = 'Please enter a valid URL (e.g., https://example.com)';
        return;
      }
    },

    async shortenUrl() {
      if (!this.isValidUrl || !this.longUrl) return;

      this.isLoading = true;
      this.errorMessage = '';

      // Normalize the URL (add protocol if missing) - move outside try block
      const normalizedUrl = apiService.normalizeUrl(this.longUrl);

      try {
        // Call the real API
        const response = await apiService.shortenUrl(normalizedUrl);

        // Add the new shortened URL to the list
        this.shortenedUrls.unshift({
          original: normalizedUrl,
          shortened: response.short_url,
          id: response.short_code,
          createdAt: new Date(),
          clicks: response.clicks || 0,
          expiresAt: new Date() + 24 * 60 * 60 * 1000 || null
        });

        // Clear the input
        this.longUrl = '';
        this.isValidUrl = false;

      } catch (error) {
        console.error('Error shortening URL:', error);
        
        // Show user-friendly error message
        if (error.message.includes('Network') || error.message.includes('fetch')) {
          this.errorMessage = 'Unable to connect to the server. Please check your internet connection and try again.';
        } else if (error.message.includes('Invalid URL')) {
          this.errorMessage = 'The URL you entered is not valid. Please check and try again.';
        } else {
          this.errorMessage = error.message || 'Failed to shorten URL. Please try again.';
        }
        
        // Fallback to mock data in development if API is not available
        if (process.env.NODE_ENV === 'development' && error.message.includes('fetch')) {
          console.warn('API not available, using mock data for development');
          await this.mockShortenUrl(normalizedUrl);
        }
      } finally {
        this.isLoading = false;
      }
    },

    // Fallback mock method for development
    async mockShortenUrl(url) {
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const shortId = Math.random().toString(36).substring(2, 8);
        const shortenedUrl = `https://short.ly/${shortId}`;

        this.shortenedUrls.unshift({
          original: url,
          shortened: shortenedUrl,
          id: shortId,
          createdAt: new Date(),
          clicks: 0,
          expiresAt: null
        });

        this.longUrl = '';
        this.isValidUrl = false;

      } catch (error) {
        this.errorMessage = 'Failed to shorten URL. Please try again.';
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
