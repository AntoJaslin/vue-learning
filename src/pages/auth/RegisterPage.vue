<template>
  <v-sheet class="pa-12">
    <v-card class="mx-auto my-auto px-6 py-8 rounded-xl" max-width="544">
      <v-card-title class="text-center">Sign Up</v-card-title>
      <v-card-subtitle class="text-center">Create your account! Please enter your details.</v-card-subtitle>
      <v-form v-model="form" @submit.prevent="onSubmit" class="mt-5">
        <FormInput
          type="text"
          label="Username"
          placeholder="Enter your Username"
          isRequired="Username is required"
        ></FormInput>

        <FormInput
          type="text"
          label="Email"
          placeholder="Enter your Email ID"
          isRequired="Email ID is required"
        ></FormInput>

        <FormInput
          type="password"
          label="Password"
          placeholder="Enter your password"
          isRequired="Password is required"
        ></FormInput>

        <FormInput
          type="password"
          label="Confirm Password"
          placeholder="Confirm your password"
          isRequired="Confirm Password is required"
        ></FormInput>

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
        >Sign Up</v-btn>
      </v-form>
      <v-card-text class="text-right">
        Already have an account?
        <router-link to="/login" class="text-decoration-none">Sign In</router-link>
      </v-card-text>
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
import FormInput from "../../shared/components/FormInput.vue";

const form = ref(false);
// const email = ref(null);
// const password = ref(null);
const loading = ref(false);

function onSubmit() {
  if (!form.value) return;
  loading.value = true;
  setTimeout(() => (loading.value = false), 2000);
}
// function required(v) {
//   return !!v || "Field is required";
// }
</script>