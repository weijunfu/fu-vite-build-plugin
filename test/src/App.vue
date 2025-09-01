<script setup lang="ts">

</script>

<template>
  <h2>打包测试项目</h2>
</template>

<style scoped>
:root {
  --bg-deg: 45deg;
}
h2 {
  
  background: linear-gradient(var(--bg-deg), #FF4E50, #F9D423, #FF4E50, #F9D423, #FF4E50);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  font-size: 4rem;
  animation: ani .3s linear infinite;
}

@keyframes ani {
  from {
    --bg-deg: 45deg;
  }

  to {
    --bg-deg: 135deg;
  }
}
</style>
