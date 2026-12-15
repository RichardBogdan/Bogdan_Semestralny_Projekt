<script setup>
import { computed } from 'vue'
import ArticleCard from '@/components/ArticleCard.vue'
import { useArticlesStore } from '@/stores/articles'
import { useFavoritesStore } from '@/stores/favorites'
import { useProfileStore } from '@/stores/profile'

const articles = useArticlesStore()
const favorites = useFavoritesStore()
const profile = useProfileStore()

const favoriteArticles = computed(() => {
  const list = []
  for (const key of favorites.keys) {
    const parts = key.split('/')
    const article = articles.getArticle(parts[0], parts[1])
    if (article) {
      list.push({ key: key, category: parts[0], article: article })
    }
  }
  return list
})

const preferredName = computed(() => {
  const category = articles.getCategory(profile.preferredCategory)
  return category ? category.name : 'nie je zvolená'
})
</script>

<template>
  <section>
    <h1>Profil: {{ profile.name }}</h1>
    <p>Obľúbená kategória: <strong>{{ preferredName }}</strong></p>
    <RouterLink :to="{ name: 'profileEdit' }" class="btn btn--light">Upraviť profil</RouterLink>

    <h2>Obľúbené články ({{ favorites.count }})</h2>
    <div v-if="favoriteArticles.length" class="card-grid">
      <ArticleCard
        v-for="item in favoriteArticles"
        :key="item.key"
        :article="item.article"
        :category="item.category"
      />
    </div>
    <p v-else class="muted">
      Zatiaľ nemáte žiadne obľúbené články. Nájdete ich v <RouterLink :to="{ name: 'blog' }">blogu</RouterLink>.
    </p>
  </section>
</template>