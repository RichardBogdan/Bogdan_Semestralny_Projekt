<template>
  <section>
    <h1>Stránka sa nenašla (404)</h1>
    <p>Takú adresu na blogu nemáme. Možno bol článok odstránený alebo je v adrese preklep.</p>
    <RouterLink :to="{ name: 'home' }" class="btn">Späť na úvod</RouterLink>
  </section>
</template>