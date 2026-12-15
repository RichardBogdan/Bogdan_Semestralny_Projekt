import { computed } from 'vue'
import { defineStore } from 'pinia'
import { useLocalStorage } from '@/composables/useLocalStorage'

export const useFavoritesStore = defineStore('favorites', () => {
  const keys = useLocalStorage('favorites', [])
  const count = computed(() => keys.value.length)

  function isFavorite(key) {
    return keys.value.includes(key)
  }

  function toggle(key) {
    if (isFavorite(key)) {
      keys.value = keys.value.filter((k) => k !== key) 
    } else {
      keys.value.push(key) 
    }
  }

  return { keys, count, isFavorite, toggle }
})