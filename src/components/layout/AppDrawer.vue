<template>
  <v-navigation-drawer
    v-model="model"
    :location="$vuetify.display.mobile ? 'bottom' : undefined"
    temporary
  >
    <v-list :items="navItems"></v-list>
  </v-navigation-drawer>
</template>
<script setup>

import { defineProps, defineEmits } from "vue";

const props = defineProps({
  navItems: Array,
  isDrawerOpen: Boolean
});

const emit = defineEmits(['update:isDrawerOpen'])

// Create a local ref and sync it with the prop via v-model
import { computed } from 'vue'

const model = computed({
  get: () => props.isDrawerOpen,
  set: (value) => emit('update:isDrawerOpen', value)
})

</script>