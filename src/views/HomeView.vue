<script setup>
import CategoryCard from '@/components/CategoryCard.vue'
import { useArticlesStore } from '@/stores/articles'

const articles = useArticlesStore()
</script>

<template>
  <section>
    <h1>Rodičovstvo nekončí, keď dieťa vyrastie</h1>
    <p class="lead">
      Rady, skúsenosti a príbehy pre rodičov detí v každom veku, od prvých slov až po prvý odchod z domu.
    </p>
    <p>
      Každý vek prináša nové otázky. Kým jedného rodiča trápi, prečo dvojročné dieťa ešte málo rozpráva,
      iný rieši, ako sa porozprávať s tínedžerom, ktorý sa zatvára v izbe. Tretí sa zas učí pustiť dospelé
      dieťa do sveta. Na tomto blogu nájdete praktické rady a skúsenosti, ktoré vám pomôžu, a hlavne istotu,
      že v tom nie ste sami.
    </p>
  </section>

  <section>
    <h2>Vyberte si kategóriu</h2>
    <div class="card-grid">
      <CategoryCard v-for="category in articles.categories" :key="category.slug" :category="category" />
    </div>
  </section>

  <section>
    <h2>Ako blog funguje</h2>
    <p>
      Vyberte si kategóriu podľa veku vášho dieťaťa. Stránka sa prispôsobí a ukáže vám články, ktoré sa k nemu
      vzťahujú. Články, ktoré vás zaujali, si môžete uložiť do obľúbených, pridať k nim komentár a nájdete ich
      vo svojom profile.
    </p>
    <RouterLink :to="{ name: 'blog' }" class="btn">Začnite čítať</RouterLink>
  </section>
</template>

<style scoped>
.lead { font-size: 1.15rem; color: #666677; }
</style>