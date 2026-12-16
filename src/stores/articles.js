import { computed } from 'vue'
import { defineStore } from 'pinia'
import udaje from '@/udaje.json'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { slugify } from '@/utils/slugify'

export const useArticlesStore = defineStore('articles', () => {
  const userArticles = useLocalStorage('user-articles', [])

  const categories = computed(() =>
    udaje.map((category) => {
      const own = userArticles.value.filter((article) => article.category === category.slug)
      return { ...category, articles: category.articles.concat(own) }
    }),
  )

  function getCategory(slug) {
    return categories.value.find((category) => category.slug === slug)
  }

  function getArticle(categorySlug, articleSlug) {
    const category = getCategory(categorySlug)
    if (!category) return undefined
    return category.articles.find((article) => article.slug === articleSlug)
  }

  function addArticle(data, author) {
    const baseSlug = slugify(data.title) || 'clanok'
    let slug = baseSlug
    let number = 2
    while (getArticle(data.category, slug)) {
      slug = baseSlug + '-' + number
      number++
    }

    const paragraphs = data.text
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line !== '')
    const content = paragraphs.map((paragraph) => ({ type: 'text', value: paragraph }))

    userArticles.value.push({
      slug: slug,
      title: data.title,
      image: data.image,
      description: data.description,
      content: content,
      category: data.category,
      author: author,
      own: true,
    })
    return slug
  }

  function removeArticle(categorySlug, articleSlug) {
    userArticles.value = userArticles.value.filter(
      (article) => !(article.category === categorySlug && article.slug === articleSlug),
    )
  }

  return { categories, userArticles, getCategory, getArticle, addArticle, removeArticle }
})