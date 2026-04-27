<template>
    <h3>Input label</h3>
    <div>
        <input id="input" type="text" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)"/>
    </div>
</template>
<style scoped>
    h3 {
        color: salmon;
    }
</style>
<script setup>
import { defineProps } from "vue";
const props = defineProps(['modelValue'])
</script>