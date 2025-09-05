<template>
  <v-sheet class="pa-12">
    <v-card class="mx-auto my-auto px-6 py-8 rounded-xl" max-width="544">
      <v-card-title class="text-center">Sign In</v-card-title>
      <v-card-subtitle class="text-center">Welcome back! Please enter your details.</v-card-subtitle>
      <v-form v-model="form" @submit.prevent="onSubmit" class="mt-5">
        <FormInput
        type="text"
        label="Email"
        placeholder="Enter your Email ID"
        isRequired="Email ID is required"></FormInput>

        <FormInput
        type="password"
        label="Password"
        placeholder="Enter your password"
        isRequired="Password is required"></FormInput>

        <br />

        <v-btn
          :disabled="!form"
          :loading="loading"
          class="rounded-lg"
          color="success"
          size="large"
          type="submit"
          variant="elevated"
          block
        >Sign In</v-btn>
      </v-form>
       <v-card-text class="text-right">Don't have an account? <router-link to="/register" class="text-decoration-none">Sign Up</router-link></v-card-text>
    </v-card>
  </v-sheet>
</template>

<style>
.v-sheet {
  height: 100%;
  background-color: #f0f9ff;
}
.v-sheet .v-card {
  border: 2px solid #0b6fdd;
}
.v-form .v-btn {
  background-color: #7babef !important;
}
</style>

<script setup>
import { ref } from "vue";
import { useRouter } from 'vue-router';
import FormInput from '../../shared/components/FormInput.vue';

const form = ref(false);
const router = useRouter();
// const email = ref(null);
// const password = ref(null);
const loading = ref(false);

function onSubmit() {
  if (!form.value) return;
  loading.value = true;
  setTimeout(() => (loading.value = false), 2000);
  router.push('/home');
}
// function required(v) {
//   return !!v || "Field is required";
// }
</script>