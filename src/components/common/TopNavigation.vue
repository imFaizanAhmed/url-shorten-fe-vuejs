<template>
    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-brand">
                <img :src="getStaticResourceUrl('icons/hoses-icon.svg')" alt="Vue logo" class="nav-logo">
                <span class="brand-text">URL Shortener</span>
            </div>
            <div class="nav-links">
                <router-link to="/" :class="{ active: $route.name === 'home' }" class="nav-link">
                    <HomeIcon />
                    Home
                </router-link>
                <router-link to="/shortener" :class="{ active: $route.name === 'shortener' }" class="nav-link">
                    <LinkIcon />
                    URL Shortener
                </router-link>
            </div>
        </div>
    </nav>
</template>

<script>
import HomeIcon from '../svgs/HomeIcon.vue';
import LinkIcon from '../svgs/LinkIcon.vue';
import { utilService } from '@/services/utilService';

export default {
    name: 'TopNavigation',
    components: {
        HomeIcon,
        LinkIcon
    },
    methods: {
        getStaticResourceUrl: utilService.getStaticResourceUrl
    }
}
</script>