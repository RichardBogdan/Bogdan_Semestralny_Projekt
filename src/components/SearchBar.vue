<script setup>
defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Hľadať…' },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <input
    class="search"
    type="search"
    :value="modelValue"
    :placeholder="placeholder"
    :aria-label="placeholder"
    @input="emit('update:modelValue', $event.target.value)"
  />
</template>

<style scoped>
.search {
  width: 100%;
  padding: 0.6rem 0.9rem;
  border: 1px solid #d9d9e6;
  border-radius: 10px;
  font: inherit;
}
</style>