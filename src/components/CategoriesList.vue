<template>
  <div class="container">
    <div>
      <v-row class="categories">
        <v-col v-for="(category, i) in categories" :key="i" class="category">
          <v-img :width="120" aspect-ratio="16/9" cover :src="category.image"></v-img>
          <p>{{category.name.toUpperCase()}}</p>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<style>
.categories {
  max-width: 800px;
  margin-top: 30px;
  margin-bottom: 30px;
}
.container {
  display: flex;
  justify-content: center;
}
.category {
    display: flex;
    flex-direction: column;
    align-items: center;
}
.category p {
    font-size: 13px;
    margin-top: 10px;
}
</style>

<script setup>
const categories = [
    {
        name: "New Arrivals",
        image: require('../assets/box-1.webp')
    },
    {
        name: "Best Sellers",
        image: require('../assets/box-2.webp')
    },
    {
        name: "Organza",
        image: require('../assets/box-3.webp')
    },
    {
        name: "Suit Sets",
        image: require('../assets/box-4.webp')
    },
    {
        name: "Dresses",
        image: require('../assets/box-5.webp')
    },
    {
        name: "Casual Wear",
        image: require('../assets/box-6.webp')
    },
    {
        name: "Co-ords",
        image: require('../assets/box-7.webp')
    },
    {
        name: "Maternity",
        image: require('../assets/box-8.webp')
    },
    {
        name: "Festive Wear",
        image: require('../assets/box-9.webp')
    },
    {
        name: "Resort Wear",
        image: require('../assets/box-10.webp')
    },
]
</script>