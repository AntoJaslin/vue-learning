<template>
  <v-app>
    <AppNavbar />
    <v-main>
      <router-view />
    </v-main>
  </v-app>

</template>

<style>
@import "assets/settings.scss";

.navbar-top .v-toolbar__content {
  height: 35px !important;
}
.navbar-top .v-toolbar-title__placeholder {
  font-size: 14px !important;
  font-weight: 300;
  letter-spacing: 1px;
}

.navbar-bottom.v-toolbar {
  top: 35px !important;
}
.navbar .navbar-menu {
  display: flex;
  gap: 50px;
}
</style>

<script setup>
import { provide } from 'vue'
// import { ref, computed } from 'vue'
// import AppNavbar from "./components/AppNavbar.vue";
// import LoginPage from "./pages/auth/LoginPage.vue";
// import HomePage from './pages/home/HomePage.vue';
// import NotFound from './pages/NotFound.vue';

provide('testing', 'yes! we are testing')

</script>
