<script setup>
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppNavigation from '@/components/AppNavigation.vue'
import AppFooter from './components/AppFooter.vue'
import { useArticlesStore } from '@/stores/articles'
import { useProfileStore } from '@/stores/profile'
import { getImage } from '@/utils/images'

const route = useRoute()
const articles = useArticlesStore()
const profile = useProfileStore()

const backgroundStyle = computed(() => {
  const category = articles.getCategory(route.params.category)
  const image = category ? category.bg_image : 'repeating_background_basic.jpg'
  return { backgroundImage: `url(${getImage(image)})` }
})
</script>

<template>
  <AppNavigation />
  <main class="page" :style="backgroundStyle">
    <div class="page__content">
      <RouterView />
    </div>
  </main>
  <AppFooter />
</template>

<style scoped>
.page {
  min-height: calc(100vh - 56px);
  background-repeat: repeat;
}

.page__content {
  width: 60%;
  min-height: calc(100vh - 56px);
  margin: 0 auto;
  padding: 1.5rem;
  background-color: #fff;
  border-left: 1px solid gray;
  border-right: 1px solid gray;
}

@media (max-width: 900px) {
  .page__content { width: 100%; border: none; }
}
</style>