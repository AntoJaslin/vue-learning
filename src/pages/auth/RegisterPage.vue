<template>
  <v-sheet class="pa-12">
    <v-card class="mx-auto my-auto px-6 py-8 rounded-xl" max-width="544">
      <v-card-title class="text-center">Sign Up</v-card-title>
      <v-card-subtitle class="text-center">Create your account! Please enter your details.</v-card-subtitle>
      <v-form @submit="submitForm" class="mt-5">
        <FormInput
          type="text"
          label="Firstname"
          placeholder="Enter your Firstname"
          :validations="[value => isRequired(value, 'Firstname')]"
          :modelValue="form.firstname"
          @update:modelValue="form.firstname = $event"
        ></FormInput>

        <FormInput
          type="text"
          label="Lastname"
          placeholder="Enter your Lastname"
          :validations="[value => isRequired(value, 'Lastname')]"
          :modelValue="form.lastname"
          @update:modelValue="form.lastname = $event"
        ></FormInput>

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

        <FormInput
          type="password"
          label="Confirm Password"
          placeholder="Confirm your password"
          :validations="[value => isRequired(value, 'Confirm Password'), value => minLength(value, 6, 'confirmPassword'), value => isPasswordMatch(value, form.password)]"
          :modelValue="form.confirmPassword"
          @update:modelValue="form.confirmPassword = $event"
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
import { ref, reactive } from "vue";
import FormInput from "../../shared/components/FormInput.vue";
import { isRequired, isEmail, isPasswordMatch, minLength } from "../../shared/validators";
import { createUser } from "@/shared/services/user.service";
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

const form = reactive({
  firstname: '',
  lastname: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const loading = ref(false);
const router = useRouter();

async function submitForm($e) {
  $e.preventDefault();
  loading.value = true;
  try {
    await createUser({
      firstname: form.firstname,
      lastname: form.lastname,
      email: form.email,
      password: form.password
    });
    router.push('/login')
  } catch (error) {
    console.error("Error creating user:", error);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  console.log('Runs like ngOnInit: ', loading.value);
  // API calls
  // initialization logic
})

</script>