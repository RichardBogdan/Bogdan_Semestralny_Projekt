<script setup>
import { useRoute, useRouter } from 'vue-router'
import ArticleForm from '@/components/ArticleForm.vue'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import { useArticlesStore } from '@/stores/articles'
import { useProfileStore } from '@/stores/profile'
import { availableImages } from '@/utils/images'

const route = useRoute()
const router = useRouter()
const articles = useArticlesStore()
const profile = useProfileStore()

const initialCategory = route.query.category || ''

const breadcrumb = [{ label: 'Blog', to: { name: 'blog' } }, { label: 'Nový článok' }]

function save(data) {
  const slug = articles.addArticle(data, profile.name)
  router.push({ name: 'blogArticle', params: { category: data.category, slug: slug } })
}
</script>

<template>
  <section>
    <BreadcrumbNav :items="breadcrumb" />
    <h1>Nový článok</h1>
    <p>Podeľte sa o vlastnú skúsenosť. Článok sa uloží vo vašom prehliadači a uvidíte ho medzi ostatnými.</p>
    <ArticleForm
      :categories="articles.categories"
      :images="availableImages"
      :initial-category="initialCategory"
      @submit="save"
    />
  </section>
</template>