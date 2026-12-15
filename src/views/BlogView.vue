<script setup>
import CategoryCard from '@/components/CategoryCard.vue'
import { useArticlesStore } from '@/stores/articles'

const articles = useArticlesStore()
</script>

<template>
  <section>
    <h1>Blog</h1>
    <p>Pre koho hľadáte rady? Vyberte vekovú kategóriu.</p>
    <div class="card-grid">
      <CategoryCard v-for="category in articles.categories" :key="category.slug" :category="category" />
    </div>
  </section>
</template>