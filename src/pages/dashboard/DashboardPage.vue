<template>
  <!-- <Toolbar></Toolbar> -->

  <v-card class="rounded-0">
    <v-layout>
      <v-app-bar color="primary">
        <v-app-bar-nav-icon variant="text" @click.stop="drawer = !drawer"></v-app-bar-nav-icon>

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

      <v-navigation-drawer
        v-model="drawer"
        :location="$vuetify.display.mobile ? 'bottom' : undefined"
        temporary
      >
        <v-list :items="items"></v-list>
      </v-navigation-drawer>

      <v-main style="height: 100vh;">
        <AppAlert v-show="isCartAdded" type="success" title="Added To Cart" text="Product has beed added to cart!" />
        <v-card-text>The navigation drawer will appear from the bottom on smaller size screens. {{testingMsg}}</v-card-text>
        <AppCard @add-to-cart="onAddToCart" />
        <h3>Form</h3>
        <AppInput v-model="inputValue" />
      </v-main>
    </v-layout>
  </v-card>
</template>
<style scoped>
  h3 {
    color: royalblue;
  }
</style>
<script setup>
import { ref, watch } from "vue";
import { inject } from 'vue'
import AppCard from '@/components/AppCard.vue';
import AppAlert from "@/components/AppAlert.vue";
import AppInput from "@/components/form-controls/AppInput.vue";

console.log("App Card: ", AppCard)

const items = [
  {
    title: "Foo",
    value: "foo"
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
const testingMsg = inject('testing')
const isCartAdded = ref(false);
const inputValue = ref("");

console.log("Input value: ", inputValue)

watch(group, () => {
  drawer.value = false;
});

function onAddToCart() {
  isCartAdded.value = true;
}
</script>