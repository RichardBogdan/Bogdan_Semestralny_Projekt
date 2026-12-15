<script setup>
import { getImage } from '@/utils/images'

defineProps({
  blocks: { type: Array, required: true },
})
</script>

<template>
  <div class="content">
    <template v-for="(block, index) in blocks" :key="index">
      <p v-if="block.type === 'text'">{{ block.value }}</p>
      <figure v-else-if="block.type === 'image'">
        <img :src="getImage(block.value)" :alt="block.alt" loading="lazy" />
      </figure>
    </template>
  </div>
</template>

<style scoped>
figure { margin: 1.2rem 0; }
figure img { width: 100%; max-height: 420px; object-fit: cover; border-radius: 10px; }
</style>