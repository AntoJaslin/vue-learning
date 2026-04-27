<template>
  <div>
    <v-text-field
      :readonly="loading"
      :rules="validations"
      class="mb-2"
      :label="label"
      variant="outlined"
      :placeholder="placeholder"
      :type="viewPassword ? 'text' : type"
      clearable
      :append-inner-icon="hasViewPasswordToggle ? (viewPassword ? 'mdi-eye' : 'mdi-eye-off') : ''"
      @click:append-inner="toggleViewPassword"
      :model-value="modelValue"
      @update:modelValue="emit('update:modelValue', $event)"
    ></v-text-field>
  </div>
</template>
<script setup>
import { defineProps, defineEmits } from "vue";
import { ref } from "vue";

const props = defineProps(["id", "label", "type", "value", "placeholder", "validations", "hasViewPasswordToggle", "modelValue"]);
const emit = defineEmits(['update:modelValue'])

const viewPassword = ref(false)

function toggleViewPassword () {
  viewPassword.value = !viewPassword.value
}

</script>