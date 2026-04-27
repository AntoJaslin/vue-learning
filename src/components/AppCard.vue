<template>
  <v-card :color="color" :variant="variant" class="mx-auto">
    <v-card-item>
      <div>
        <div class="text-overline mb-1">{{ variant }}</div>
        <div class="text-h6 mb-1">Headline</div>
        <div class="text-caption">Greyhound divisely hello coldly fonwderfully</div>
      </div>
    </v-card-item>

    <v-card-actions>
      <v-btn @click="$emit('add-to-cart')">Button</v-btn>
    </v-card-actions>
  </v-card>
</template>
<script setup>
import { ref } from "vue";
import { defineEmits } from "vue";

const variants = ["elevated", "flat", "tonal", "outlined"];
const color = ref("indigo");
const emits = defineEmits(["add-to-cart"]);
</script>