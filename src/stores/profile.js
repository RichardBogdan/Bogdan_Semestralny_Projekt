import { defineStore } from 'pinia'
import { useLocalStorage } from '@/composables/useLocalStorage'

export const useProfileStore = defineStore('profile', () => {
  const name = useLocalStorage('profile-name', 'Rodič')
  const preferredCategory = useLocalStorage('profile-category', null) 

  function save(newName, newCategory) {
    name.value = newName.trim() || 'Rodič'
    preferredCategory.value = newCategory
  }

  return { name, preferredCategory, save }
})