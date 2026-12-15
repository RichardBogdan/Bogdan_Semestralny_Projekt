import { ref } from 'vue'
import { defineStore } from 'pinia'
import udaje from '@/udaje.json'

export const useArticlesStore = defineStore('articles', () => {
  const categories = ref(udaje)

  function getCategory(slug) {
    return categories.value.find((category) => category.slug === slug)
  }

  function getArticle(categorySlug, articleSlug) {
    const category = getCategory(categorySlug)
    if (!category) return undefined
    return category.articles.find((article) => article.slug === articleSlug)
  }

  return { categories, getCategory, getArticle }
})