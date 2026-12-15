<script setup>
import { computed } from 'vue'
import FavoriteButton from '@/components/FavoriteButton.vue'
import { useFavoritesStore } from '@/stores/favorites'
import { getImage } from '@/utils/images'

const props = defineProps({
  article: { type: Object, required: true },
  category: { type: String, required: true }, 
})

const favorites = useFavoritesStore()
const key = computed(() => `${props.category}/${props.article.slug}`)
</script>

<template>
  <article class="article-card">
    <RouterLink
      :to="{ name: 'blogArticle', params: { category, slug: article.slug } }"
      class="article-card__link"
    >
      <img :src="getImage(article.image)" :alt="article.title" loading="lazy" />
      <div class="article-card__body">
        <h3>{{ article.title }}</h3>
        <p class="muted">{{ article.description }}</p>
      </div>
    </RouterLink>

    <div class="article-card__fav">
      <FavoriteButton :active="favorites.isFavorite(key)" @toggle="favorites.toggle(key)" />
    </div>
  </article>
</template>

<style scoped>
.article-card {
  position: relative;
  border: 1px solid #d9d9e6;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
}

.article-card__link { display: block; color: inherit; }
.article-card__link:hover { text-decoration: none; }
.article-card:hover { border-color: #4b4b7a; }

.article-card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
}

.article-card__body { padding: 0.8rem 1rem 1rem; }

.article-card__fav {
  position: absolute;
  top: 8px;
  right: 8px;
}
</style>