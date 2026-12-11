<script setup>
</script>

<template>
  <main class="page">
    <div class="mainArea">
      <RouterView />
    </div>
  </main>
</template>

<style scoped>
.page {
  background-repeat: repeat;
}

.mainArea {
  width: 60%;
  height: 200px;
  margin: 0 auto;
  background-color: white;
}
</style>