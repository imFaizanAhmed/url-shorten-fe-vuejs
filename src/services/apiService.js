/**
 * API Service for URL Shortener Frontend
 * Handles all API communications with the backend
 */

class ApiService {
    constructor() {
        // IMPORTANT: For CORS to work properly in development:
        // - Development: Use empty baseURL so requests go through Vue dev server proxy (/api/shorten)
        // - Production: Use full backend URL for direct API calls
        this.baseURL = process.env.NODE_ENV === 'production' 
            ? (process.env.VUE_APP_API_BASE_URL || 'http://localhost:8080/')
            : '';
        this.shortenEndpoint =  '/shorten';
        this.redirectEndpoint = '/redirect';
        this.apiKey = null;
    }

    /**
     * Get the full API URL
     * @param {string} endpoint - The API endpoint
     * @returns {string} - Complete API URL
     */
    getApiUrl(endpoint) {
        return `${this.baseURL}${endpoint}`;
    }

    /**
     * Get default headers for API requests
     * @returns {object} - Request headers
     */
    getHeaders() {
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        };

        if (this.apiKey) {
            headers['Authorization'] = `Bearer ${this.apiKey}`;
        }

        return headers;
    }

    /**
     * Handle API response
     * @param {Response} response - Fetch response object
     * @returns {object} - Parsed response data
     */
    async handleResponse(response) {
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ message: 'Network error' }));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }

        return await response.json();
    }

    /**
     * Shorten a URL
     * @param {string} longUrl - The original URL to shorten
     * @returns {Promise<object>} - Shortened URL data
     */
    async shortenUrl(longUrl) {
        try {
            const url = this.getApiUrl(`/api${this.shortenEndpoint}`);
            
            const response = await fetch(url, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify({
                    long_url: longUrl
                })
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('Error shortening URL:', error);
            throw new Error(`Failed to shorten URL: ${error.message}`);
        }
    }

    /**
     * Get URL statistics (if backend supports it)
     * @param {string} shortId - The short URL ID
     * @returns {Promise<object>} - URL statistics
     */
    async getUrlStats(shortId) {
        try {
            const url = this.getApiUrl(`/api/stats/${shortId}`);
            
            const response = await fetch(url, {
                method: 'GET',
                headers: this.getHeaders()
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('Error fetching URL stats:', error);
            throw new Error(`Failed to fetch URL statistics: ${error.message}`);
        }
    }

    /**
     * Get all URLs for a user (if authentication is implemented)
     * @returns {Promise<Array>} - Array of URL objects
     */
    async getUserUrls() {
        try {
            const url = this.getApiUrl('/api/urls');
            
            const response = await fetch(url, {
                method: 'GET',
                headers: this.getHeaders()
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('Error fetching user URLs:', error);
            throw new Error(`Failed to fetch URLs: ${error.message}`);
        }
    }

    /**
     * Delete a shortened URL (if backend supports it)
     * @param {string} shortId - The short URL ID to delete
     * @returns {Promise<object>} - Deletion confirmation
     */
    async deleteUrl(shortId) {
        try {
            const url = this.getApiUrl(`/api/urls/${shortId}`);
            
            const response = await fetch(url, {
                method: 'DELETE',
                headers: this.getHeaders()
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('Error deleting URL:', error);
            throw new Error(`Failed to delete URL: ${error.message}`);
        }
    }

    /**
     * Validate URL format
     * @param {string} url - URL to validate
     * @returns {boolean} - Whether URL is valid
     */
    isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            // Try with https prefix
            try {
                new URL(`https://${url}`);
                return true;
            } catch {
                return false;
            }
        }
    }

    /**
     * Normalize URL (add protocol if missing)
     * @param {string} url - URL to normalize
     * @returns {string} - Normalized URL
     */
    normalizeUrl(url) {
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            return `https://${url}`;
        }
        return url;
    }
}

// Create and export a singleton instance
export const apiService = new ApiService();

// Export the class for testing purposes
export { ApiService };
