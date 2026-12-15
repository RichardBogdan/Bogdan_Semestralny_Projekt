import { ref, watch } from 'vue'

export function useLocalStorage(key, defaultValue) {
  let initial = defaultValue
  try {
    const saved = localStorage.getItem(key)
    if (saved !== null) initial = JSON.parse(saved)
  } catch {
  }

  const state = ref(initial)

  watch(
    state,
    (value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch {
      }
    },
    { deep: true },
  )

  return state
}