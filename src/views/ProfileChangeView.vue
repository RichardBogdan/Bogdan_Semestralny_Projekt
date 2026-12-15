<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useArticlesStore } from '@/stores/articles'
import { useProfileStore } from '@/stores/profile'

const router = useRouter()
const articles = useArticlesStore()
const profile = useProfileStore()

const name = ref(profile.name)
const category = ref(profile.preferredCategory || '')

function save() {
  profile.save(name.value, category.value || null)
  router.push({ name: 'profile' })
}
</script>

<template>
  <section>
    <h1>Upraviť profil</h1>
    <form class="form" @submit.prevent="save">
      <label for="name">Vaše meno</label>
      <input id="name" v-model="name" type="text" maxlength="30" />

      <label for="category">Obľúbená kategória (zmení pozadie stránky)</label>
      <select id="category" v-model="category">
        <option value="">Žiadna</option>
        <option v-for="c in articles.categories" :key="c.slug" :value="c.slug">{{ c.name }}</option>
      </select>

      <div class="form__actions">
        <button type="submit" class="btn">Uložiť</button>
        <RouterLink :to="{ name: 'profile' }" class="btn btn--light">Zrušiť</RouterLink>
      </div>
    </form>
  </section>
</template>

<style scoped>
.form { display: grid; gap: 0.5rem; max-width: 420px; margin-top: 1rem; }
.form input,
.form select {
  padding: 0.6rem 0.9rem;
  border: 1px solid #d9d9e6;
  border-radius: 10px;
  font: inherit;
}
.form__actions { display: flex; gap: 0.6rem; margin-top: 0.8rem; }
</style>