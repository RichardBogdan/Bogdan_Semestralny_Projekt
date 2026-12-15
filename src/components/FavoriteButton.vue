<script setup>
defineProps({
  active: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle'])
</script>

<template>
  <button
    type="button"
    class="fav"
    :class="{ 'fav--active': active }"
    :aria-pressed="active"
    :aria-label="active ? 'Odstrániť z obľúbených' : 'Pridať do obľúbených'"
    @click="emit('toggle')"
  >
    {{ active ? '♥' : '♡' }}
  </button>
</template>

<style scoped>
.fav {
  width: 40px;
  height: 40px;
  border: 1px solid #d9d9e6;
  border-radius: 50%;
  background: #fff;
  color: #d6455d;
  font-size: 1.3rem;
  line-height: 1;
  cursor: pointer;
}

.fav:hover { background: #f3f3f9; }
.fav--active { background: #d6455d; color: #fff; border-color: #d6455d; }
.fav--active:hover { background: #bd3a50; }
</style>