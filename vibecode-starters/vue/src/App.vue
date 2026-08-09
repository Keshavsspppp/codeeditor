<script setup>
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <div class="app">
    <h1>Vue Starter</h1>
    <button @click="count++">count is {{ count }}</button>
    <p>Edit <code>src/App.vue</code> to get started.</p>
  </div>
</template>
