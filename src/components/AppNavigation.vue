<script setup>
import { useFavoritesStore } from '@/stores/favorites'
import { getImage } from '@/utils/images'

const favorites = useFavoritesStore()
</script>

<template>
  <header class="nav">
    <nav class="nav__links" aria-label="Hlavná navigácia">
      <RouterLink :to="{ name: 'home' }">Domov</RouterLink>
      <RouterLink :to="{ name: 'blog' }">Blog</RouterLink>
      <RouterLink :to="{ name: 'about' }">O nás</RouterLink>
    </nav>

    <RouterLink :to="{ name: 'profile' }" class="nav__profile" aria-label="Profil">
      <img :src="getImage('user.png')" alt="" width="36" height="36" />
      <span v-if="favorites.count > 0" class="nav__badge">{{ favorites.count }}</span>
    </RouterLink>
  </header>
</template>

<style scoped>
.nav {
  width: 100%;
  height: 56px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1.5rem;
  background-color: rgb(119, 119, 168);
  border-bottom: 1px solid #555580;
}

.nav__links {
  display: flex;
  gap: 1.5rem;
}

.nav a {
  color: #111;
  font-weight: bold;
  padding: 4px 2px;
  border-bottom: 2px solid transparent;
}

.nav a:hover {
  text-decoration: none;
  border-bottom-color: #111;
}

.nav__links a.router-link-active {
  border-bottom-color: #111;
}

.nav__profile {
  position: relative;
  display: flex;
}

.nav__badge {
  position: absolute;
  top: -6px;
  right: -8px;
  min-width: 20px;
  padding: 0 5px;
  border-radius: 10px;
  background: #d6455d;
  color: #fff;
  font-size: 0.75rem;
  text-align: center;
}
</style>