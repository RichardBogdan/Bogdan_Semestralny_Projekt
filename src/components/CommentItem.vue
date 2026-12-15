<script setup>
import { computed } from 'vue'

const props = defineProps({
  comment: { type: Object, required: true },
})

const emit = defineEmits(['remove'])

const formattedDate = computed(() => new Date(props.comment.date).toLocaleDateString('sk-SK'))
</script>

<template>
  <li class="comment">
    <div class="comment__head">
      <strong>{{ comment.author }}</strong>
      <small class="muted">{{ formattedDate }}</small>
      <button type="button" class="comment__remove" @click="emit('remove', comment.id)">Zmazať</button>
    </div>
    <p>{{ comment.text }}</p>
  </li>
</template>

<style scoped>
.comment {
  list-style: none;
  padding: 0.8rem 1rem;
  margin-bottom: 0.8rem;
  border: 1px solid #d9d9e6;
  border-radius: 10px;
  background: #f3f3f9;
}

.comment p { margin: 0.3rem 0 0; }
.comment__head { display: flex; gap: 0.8rem; align-items: baseline; }

.comment__remove {
  margin-left: auto;
  border: none;
  background: none;
  color: #d6455d;
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
}
</style>