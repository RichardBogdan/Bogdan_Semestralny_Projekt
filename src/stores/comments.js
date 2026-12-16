import { defineStore } from 'pinia'
import { useLocalStorage } from '@/composables/useLocalStorage'

export const useCommentsStore = defineStore('comments', () => {
  const byArticle = useLocalStorage('comments', {})

  function getComments(articleKey) {
    return byArticle.value[articleKey] || []
  }

  function addComment(articleKey, author, text) {
    const comment = { id: Date.now(), author: author, text: text, date: new Date().toISOString() }
    if (!byArticle.value[articleKey]) {
      byArticle.value[articleKey] = [] 
    }
    byArticle.value[articleKey].push(comment)
  }

  function removeComment(articleKey, id) {
    byArticle.value[articleKey] = getComments(articleKey).filter((c) => c.id !== id)
  }

  function removeArticleComments(articleKey) {
    byArticle.value[articleKey] = []
  }

  return { byArticle, getComments, addComment, removeComment, removeArticleComments }
})