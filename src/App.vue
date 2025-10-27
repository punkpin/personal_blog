<script setup>
import { RouterView } from 'vue-router'
// 你可能不需要任何组件导入，只需要 RouterView
</script>

<template>
  <RouterView />
</template>

<style>
/* 可以在这里设置一些全局的基本样式 */
/* 移除默认的边距和内边距 */
body {
  margin: 0;
  padding: 0;
  font-family: Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* 确保根元素也全高 */
#app {
  min-height: 100vh;
}
</style>