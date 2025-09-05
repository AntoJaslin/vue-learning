<template>
  <v-app class="navbar">
    <v-app-bar color="grey-darken-4" class="text-center navbar-top">
      <v-app-bar-title
        color="grey-lighten-4"
      >FREE shipping on all prepaid orders above Rs. 800 for topwear</v-app-bar-title>
    </v-app-bar>
    <v-app-bar class="navbar-bottom">
      <template v-slot:prepend>LOGO</template>
      <div class="navbar-menu">
        <div>Home</div>
        <div>New</div>
        <div>Shop</div>
        <div>Track Order</div>
        <div>Store Locator</div>
        <div>Franchise Enquiry</div>
        <div>Sale</div>
      </div>
      <template v-slot:append>
        <v-btn icon="mdi-magnify"></v-btn>
        <v-btn icon="mdi-account-outline"></v-btn>
        <v-btn icon="mdi-cart-outline"></v-btn>
      </template>
    </v-app-bar>
    <v-main>
      <v-carousel :show-arrows="false">
        <v-carousel-item v-for="(item,i) in items" :key="i" :src="item.src" cover></v-carousel-item>
      </v-carousel>
      <Categories />
      <Products />
    </v-main>
  </v-app>
</template>

<style>
main {
  padding-top: 100px !important;
}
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
.navbar-bottom .navbar-menu {
  display: flex;
  gap: 50px;
}
</style>

<script setup>
import Categories from "./components/CategoriesList.vue";
import Products from "./components/ProductsList.vue";

const items = [
  {
    src: "https://cdn.vuetifyjs.com/images/carousel/squirrel.jpg"
  },
  {
    src: "https://cdn.vuetifyjs.com/images/carousel/sky.jpg"
  },
  {
    src: "https://cdn.vuetifyjs.com/images/carousel/bird.jpg"
  },
  {
    src: "https://cdn.vuetifyjs.com/images/carousel/planet.jpg"
  }
];
</script>
