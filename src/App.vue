<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, type Component } from "vue";
import SiteHeader from "./components/Header.vue";
import Footer from "./components/Footer.vue";
import HomePage from "./pages/Homepage.vue";
import SplashScreen from "./components/SplashScreen.vue";
import AboutPage from "./pages/AboutPage.vue";
import ServicesPage from "./pages/ServicesPage.vue";
import GalleryPage from "./pages/GalleryPage.vue";
import CareersPage from "./pages/CareersPage.vue";
import ContactPage from "./pages/ContactPage.vue";
import { services } from "./data/services";
import "./pages/pages.css";

const pages: Record<string, Component> = {
  intro: HomePage,
  about: AboutPage,
  services: ServicesPage,
  gallery: GalleryPage,
  careers: CareersPage,
  contact: ContactPage,
};

const loading = ref(true);
const hash = ref(window.location.hash.slice(1));
const page = computed(() => pages[hash.value] ?? HomePage);

const onHashChange = () => {
  hash.value = window.location.hash.slice(1);
  window.scrollTo({ top: 0 });
};
onMounted(() => window.addEventListener("hashchange", onHashChange));
onUnmounted(() => window.removeEventListener("hashchange", onHashChange));

const navigate = (id: string) => {
  window.location.hash = id;
};
</script>

<template>
  <SplashScreen v-if="loading" @done="loading = false" />
  <template v-else>
    <SiteHeader :profile="services.profile" @navigate="navigate" />
    <main>
      <component :is="page" @navigate="navigate" />
    </main>
    <Footer :profile="services.profile" @navigate="navigate" />
  </template>
</template>
