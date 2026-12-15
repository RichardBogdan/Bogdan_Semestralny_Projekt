<script setup>
import { getImage } from '@/utils/images'

defineProps({
  category: { type: Object, required: true },
})
</script>

<template>
  <RouterLink :to="{ name: 'blogCategory', params: { category: category.slug } }" class="category-card">
    <img :src="getImage(category.image)" :alt="category.name" loading="lazy" />
    <div class="category-card__body">
      <h3>{{ category.name }}</h3>
      <p class="muted">{{ category.description }}</p>
      <small>Počet článkov: {{ category.articles.length }}</small>
    </div>
  </RouterLink>
</template>

<style scoped>
.category-card {
  display: block;
  border: 1px solid #d9d9e6;
  border-radius: 10px;
  overflow: hidden;
  color: inherit;
  background: #fff;
}

.category-card:hover {
  text-decoration: none;
  border-color: #4b4b7a;
}

.category-card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
}

.category-card__body {
  padding: 0.8rem 1rem 1rem;
}
</style>