<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import ArticleContent from '@/components/ArticleContent.vue'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import CommentForm from '@/components/CommentForm.vue'
import CommentItem from '@/components/CommentItem.vue'
import FavoriteButton from '@/components/FavoriteButton.vue'
import { useArticlesStore } from '@/stores/articles'
import { useCommentsStore } from '@/stores/comments'
import { useFavoritesStore } from '@/stores/favorites'
import { useProfileStore } from '@/stores/profile'
import { getImage } from '@/utils/images'

const props = defineProps({
  category: { type: String, required: true },
  slug: { type: String, required: true },
})

const router = useRouter()
const articles = useArticlesStore()
const favorites = useFavoritesStore()
const commentsStore = useCommentsStore()
const profile = useProfileStore()

const category = computed(() => articles.getCategory(props.category))
const article = computed(() => articles.getArticle(props.category, props.slug))
const key = computed(() => `${props.category}/${props.slug}`)
const comments = computed(() => commentsStore.getComments(key.value))

const breadcrumb = computed(() => [
  { label: 'Blog', to: { name: 'blog' } },
  { label: category.value.name, to: { name: 'blogCategory', params: { category: props.category } } },
  { label: article.value.title },
])

function removeArticle() {
  if (!window.confirm('Naozaj chcete zmazať tento článok?')) return
  if (favorites.isFavorite(key.value)) favorites.toggle(key.value)
  commentsStore.removeArticleComments(key.value)
  articles.removeArticle(props.category, props.slug)
  router.push({ name: 'blogCategory', params: { category: props.category } })
}

function addComment(text) {
  commentsStore.addComment(key.value, profile.name, text)
}
</script>

<template>
  <article v-if="article">
    <BreadcrumbNav :items="breadcrumb" />

    <header class="article-head">
      <h1>{{ article.title }}</h1>
      <FavoriteButton :active="favorites.isFavorite(key)" @toggle="favorites.toggle(key)" />
    </header>

    <img class="hero" :src="getImage(article.image)" :alt="article.title" />
    <p class="muted">{{ article.description }}</p>
    <p v-if="article.author" class="muted">Autor: {{ article.author }}</p>

    <ArticleContent :blocks="article.content" />

    <button v-if="article.own" type="button" class="btn btn--light delete-btn" @click="removeArticle">
      Zmazať článok
    </button>

    <section class="comments">
      <h2>Komentáre ({{ comments.length }})</h2>
      <CommentForm :author="profile.name" @submit="addComment" />
      <ul v-if="comments.length">
        <CommentItem
          v-for="comment in comments"
          :key="comment.id"
          :comment="comment"
          @remove="commentsStore.removeComment(key, $event)"
        />
      </ul>
      <p v-else class="muted">Zatiaľ tu nie je žiadny komentár. Buďte prvý.</p>
    </section>
  </article>

  <section v-else>
    <h1>Článok sa nenašiel</h1>
    <RouterLink :to="{ name: 'blog' }">Späť na blog</RouterLink>
  </section>
</template>

<style scoped>
.article-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; }
.hero { width: 100%; max-height: 360px; object-fit: cover; border-radius: 10px; margin: 0.5rem 0 1rem; }
.delete-btn { margin-top: 1rem; }
.comments { margin-top: 2rem; border-top: 1px solid #d9d9e6; padding-top: 0.5rem; }
</style>