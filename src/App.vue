<script setup lang="ts">
import AppFooter from "./components/AppFooter.vue";
import "./main.css"
import AppHeader from "@/components/AppHeader.vue";
</script>

<template>
  <AppHeader />
  <router-view />
  <AppFooter />
</template>

<style scoped></style>
