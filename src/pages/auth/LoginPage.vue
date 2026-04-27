<template>
  <v-sheet class="pa-12">
    <v-card class="mx-auto my-auto px-6 py-8 rounded-xl" max-width="544">
      <v-card-title class="text-center">Sign In</v-card-title>
      <v-card-subtitle class="text-center">Welcome back! Please enter your details.</v-card-subtitle>
      <v-form @submit.prevent="submitForm" class="mt-5">
        <FormInput
          type="email"
          label="Email"
          placeholder="Enter your Email ID"
          :validations="[value => isRequired(value, 'Email ID'), value => isEmail(value)]"
          :modelValue="form.email"
          @update:modelValue="form.email = $event"
        ></FormInput>

        <FormInput
          type="password"
          label="Password"
          placeholder="Enter your password"
          :validations="[value => isRequired(value, 'Password'), value => minLength(value, 6, 'Password')]"
          :modelValue="form.password"
          @update:modelValue="form.password = $event"
          :hasViewPasswordToggle="true"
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
import { ref, reactive } from "vue";
import { useRouter } from 'vue-router';
import FormInput from '../../shared/components/FormInput.vue';
import { isRequired, isEmail, minLength } from "../../shared/validators";
import { loginUser } from "@/shared/services/user.service";

const form = reactive({
  email: '',
  password: ''
})

const loading = ref(false);
const router = useRouter();

async function submitForm() {
  loading.value = true;
  try {
    await loginUser({
      email: form.email,
      password: form.password
    });
    localStorage.setItem('isAuthenticated', 'true');
    router.push('/home')
  } catch (error) {
    console.error("Error creating user:", error);
  } finally {
    loading.value = false;
  }
}

</script>