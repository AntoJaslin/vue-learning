<template>
  <v-card class="rounded-0">
    <v-layout>
      <AppToolbar @toggle-drawer="drawer = !drawer" />
      <AppDrawer :navItems="items" :isDrawerOpen="drawer"></AppDrawer>
      <v-main style="height: 100vh;">
        <router-view />
      </v-main>
    </v-layout>
  </v-card>
</template>
<script setup>
// import AppToolbar from './AppToolbar.vue';
// import AppDrawer from './AppDrawer.vue';

import { ref, watch } from "vue";

const items = [
  {
    title: "Minutes",
    value: "minutes"
  },
  {
    title: "Bar",
    value: "bar"
  },
  {
    title: "Fizz",
    value: "fizz"
  },
  {
    title: "Buzz",
    value: "buzz"
  }
];

const drawer = ref(false);
const group = ref(null);

watch(group, () => {
  drawer.value = false;
});
</script>