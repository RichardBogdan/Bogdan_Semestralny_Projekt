<script setup>
import { ref, computed } from 'vue'

defineProps({
  author: { type: String, required: true },
})

const emit = defineEmits(['submit'])

const text = ref('')
const isValid = computed(() => text.value.trim().length >= 3)

function onSubmit() {
  if (!isValid.value) return
  emit('submit', text.value.trim())
  text.value = ''
}
</script>

<template>
  <form class="comment-form" @submit.prevent="onSubmit">
    <label for="comment-text">Pridať komentár ako <strong>{{ author }}</strong></label>
    <textarea id="comment-text" v-model="text" rows="3" placeholder="Podeľte sa o svoju skúsenosť…"></textarea>
    <button class="btn" type="submit" :disabled="!isValid">Odoslať</button>
  </form>
</template>

<style scoped>
.comment-form { display: grid; gap: 0.5rem; justify-items: start; margin-bottom: 1.5rem; }
.comment-form textarea {
  width: 100%;
  padding: 0.6rem 0.9rem;
  border: 1px solid #d9d9e6;
  border-radius: 10px;
  font: inherit;
  resize: vertical;
}
</style>