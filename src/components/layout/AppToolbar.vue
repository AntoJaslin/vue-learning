<template>
  <v-app-bar color="primary">
    <v-app-bar-nav-icon variant="text" @click.stop="toggleDrawer"></v-app-bar-nav-icon>

    <v-toolbar-title class="cursor-pointer" @click="goToHome">Legion</v-toolbar-title>

    <template v-if="$vuetify.display.mdAndUp">
      <v-btn icon="mdi-magnify" variant="text"></v-btn>
      <v-btn v-if="!isLoggedIn()" to="/login" variant="text" icon>
        <v-icon>mdi-login</v-icon>
      </v-btn>
      <template v-if="isLoggedIn()">
        <v-btn to="/profile" variant="text" icon>
          <v-icon>mdi-account</v-icon>
          <v-tooltip activator="parent" location="bottom">Profile</v-tooltip>
        </v-btn>
        <v-btn variant="text" icon @click="logout">
          <v-icon>mdi-logout</v-icon>
        </v-btn>
      </template>
    </template>

    <!-- <v-btn icon="mdi-dots-vertical" variant="text"></v-btn> -->
  </v-app-bar>
</template>
<script setup>

import { isLoggedIn } from "@/shared/services/auth.service";
import { defineEmits } from "vue";
import { useRouter } from "vue-router";

const emit = defineEmits(["toggle-drawer"]);
const router = useRouter()

function toggleDrawer() {
  emit("toggle-drawer");
}

function goToHome() {
  // Navigates to the root path
  router.push('/');
}

function logout() {
  localStorage.removeItem('isAuthenticated');
  router.push('/login');
}

</script>