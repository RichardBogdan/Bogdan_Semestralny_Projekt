<script setup>
import { ref, computed } from 'vue'
import { getImage } from '@/utils/images'

const props = defineProps({
  categories: { type: Array, required: true },
  images: { type: Array, required: true }, 
  initialCategory: { type: String, default: '' },
})

const emit = defineEmits(['submit'])

const category = ref(props.initialCategory)
const title = ref('')
const description = ref('')
const image = ref(props.images.length ? props.images[0].file : '')
const text = ref('')

const isValid = computed(
  () =>
    category.value !== '' &&
    title.value.trim().length >= 3 &&
    description.value.trim().length >= 3 &&
    text.value.trim().length >= 20,
)

function onSubmit() {
  if (!isValid.value) return
  emit('submit', {
    category: category.value,
    title: title.value.trim(),
    description: description.value.trim(),
    image: image.value,
    text: text.value,
  })
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <label for="article-category">Kategória</label>
    <select id="article-category" v-model="category">
      <option value="" disabled>Vyberte kategóriu</option>
      <option v-for="c in categories" :key="c.slug" :value="c.slug">{{ c.name }}</option>
    </select>

    <label for="article-title">Nadpis</label>
    <input id="article-title" v-model="title" type="text" maxlength="60" />

    <label for="article-description">Krátky popis (zobrazí sa na karte)</label>
    <input id="article-description" v-model="description" type="text" maxlength="150" />

    <label for="article-image">Fotka</label>
    <select id="article-image" v-model="image">
      <option v-for="img in images" :key="img.file" :value="img.file">{{ img.label }}</option>
    </select>
    <img v-if="image" class="form__preview" :src="getImage(image)" alt="Náhľad vybranej fotky" />

    <label for="article-text">Text článku (každý nový riadok je nový odstavec)</label>
    <textarea id="article-text" v-model="text" rows="8"></textarea>

    <div class="form__actions">
      <button type="submit" class="btn" :disabled="!isValid">Zverejniť článok</button>
      <RouterLink :to="{ name: 'blog' }" class="btn btn--light">Zrušiť</RouterLink>
    </div>
  </form>
</template>

<style scoped>
.form { display: grid; gap: 0.5rem; max-width: 560px; margin-top: 1rem; }
.form input,
.form select,
.form textarea {
  padding: 0.6rem 0.9rem;
  border: 1px solid #d9d9e6;
  border-radius: 10px;
  font: inherit;
}
.form textarea { resize: vertical; }
.form__preview { width: 100%; max-height: 220px; object-fit: cover; border-radius: 10px; }
.form__actions { display: flex; gap: 0.6rem; margin-top: 0.8rem; }
</style>