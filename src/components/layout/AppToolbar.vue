<template>
  <v-app-bar color="primary">
    <v-app-bar-nav-icon variant="text" @click.stop="toggleDrawer"></v-app-bar-nav-icon>

    <v-toolbar-title>Legion</v-toolbar-title>

    <template v-if="$vuetify.display.mdAndUp">
      <v-btn icon="mdi-magnify" variant="text"></v-btn>
      <v-btn to="/profile" variant="text" icon>
        <v-icon>mdi-account</v-icon>
        <v-tooltip activator="parent" location="bottom">Profile</v-tooltip>
      </v-btn>
    </template>

    <v-btn icon="mdi-dots-vertical" variant="text"></v-btn>
  </v-app-bar>
</template>
<script setup>
const emit = defineEmits(["toggle-drawer"]);

function toggleDrawer() {
  emit("toggle-drawer");
}
</script>