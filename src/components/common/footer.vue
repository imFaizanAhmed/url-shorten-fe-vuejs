<template>
    <footer class="footer">

        <div class="footer-bottom">
            <div class="footer-container">
                <div class="footer-brand">
                    <div class="footer-logo">
                        <img :src="getStaticResourceUrl('icons/hoses-icon.svg')" alt="URL Shortener Logo" class="footer-logo-img">
                        <span class="footer-brand-text">URL Shortener</span>
                    </div>
                    <p class="footer-description">
                        Fast, secure, and reliable URL shortening service. Transform your long URLs into short, shareable links.
                    </p>
                </div>
                <div class="footer-bottom-content">
                    <p class="footer-copyright">
                        © {{ currentYear }} URL Shortener. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    </footer>
</template>

<script>
import { utilService } from '@/services/utilService';

export default {
    name: 'Footer-Component',
    computed: {
        currentYear() {
            return new Date().getFullYear();
        }
    },
    methods: {
        getStaticResourceUrl: utilService.getStaticResourceUrl
    }
}
</script>

<style scoped>
@import '../../assets/styles/footer.scss';
</style>