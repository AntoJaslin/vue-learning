<template>
  <div>
    <v-text-field
      :v-model="value"
      :readonly="loading"
      :rules="[isRequired]"
      class="mb-2"
      :label="label"
      variant="outlined"
      :placeholder="placeholder"
      :type="type"
      clearable
    ></v-text-field>
  </div>
</template>
<script setup>
import { defineProps } from "vue";

const props = defineProps(["id", "label", "type", "value", "placeholder", "isRequired"]);

console.log("props: ", props)

// const isValid = computed(() => {
//   // Add validation logic based on the field type if needed
//   return props.value || !props.isRequired;
// });

// const errorMessage = computed(() => {
//   if (!isValid.value) {
//     return props.label + " is required";
//   }
//   return "";
// });
</script>