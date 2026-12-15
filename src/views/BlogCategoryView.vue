<script setup>
import { ref, computed } from 'vue'
import ArticleCard from '@/components/ArticleCard.vue'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import SearchBar from '@/components/SearchBar.vue'
import { useArticlesStore } from '@/stores/articles'

const props = defineProps({
  category: { type: String, required: true }, 
})

const store = useArticlesStore()
const query = ref('')

const category = computed(() => store.getCategory(props.category))

const filteredArticles = computed(() => {
  const search = query.value.trim().toLowerCase()
  return category.value.articles.filter(
    (article) =>
      article.title.toLowerCase().includes(search) || article.description.toLowerCase().includes(search),
  )
})

const breadcrumb = computed(() => [{ label: 'Blog', to: { name: 'blog' } }, { label: category.value.name }])
</script>

<template>
  <section v-if="category">
    <BreadcrumbNav :items="breadcrumb" />
    <h1>{{ category.name }}</h1>
    <p>{{ category.description }}</p>

    <SearchBar v-model="query" placeholder="Hľadať v článkoch…" />

    <div v-if="filteredArticles.length" class="card-grid">
      <ArticleCard
        v-for="article in filteredArticles"
        :key="article.slug"
        :article="article"
        :category="category.slug"
      />
    </div>
    <p v-else class="muted no-results">Nenašli sa žiadne články pre „{{ query }}“.</p>
  </section>

  <section v-else>
    <h1>Kategória sa nenašla</h1>
    <RouterLink :to="{ name: 'blog' }">Späť na blog</RouterLink>
  </section>
</template>

<style scoped>
.no-results { margin-top: 1rem; }
</style>