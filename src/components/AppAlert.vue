<template>
  <v-alert
    :text="text"
    :title="title"
    :type="type"
  ></v-alert>
</template>
<script setup>
import { defineProps } from "vue";
  const props = defineProps({
    text: {
      type: String
    },
    title: {
      type: String
    },
    type: {
      type: String
    }
  });
</script>