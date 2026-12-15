<script setup>
defineProps({
  items: { type: Array, required: true },
})
</script>

<template>
  <nav class="breadcrumb" aria-label="Omrvinková navigácia">
    <template v-for="(item, index) in items" :key="item.label">
      <RouterLink v-if="item.to" :to="item.to">{{ item.label }}</RouterLink>
      <span v-else aria-current="page">{{ item.label }}</span>
      <span v-if="index < items.length - 1" class="breadcrumb__sep" aria-hidden="true">/</span>
    </template>
  </nav>
</template>

<style scoped>
.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.breadcrumb__sep { color: #666677; }
</style>