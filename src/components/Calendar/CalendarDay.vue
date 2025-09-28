<script setup lang="ts">
import { computed } from 'vue';

const { day, countTasks } = defineProps<{
  day: Date;
  countTasks: number;
}>();

interface Emits {
  (e: 'click', day: Date): void;
  (e: 'add-task', day: Date): void;
}

const emit = defineEmits<Emits>();

const count = computed(() => countTasks || 0);
</script>

<template>
  <div
    @click="emit('click', day)"
    class="w-full relative p-10 border rounded-sm border-emerald-300 text-center transition-all hover:bg-blue-100 cursor-pointer"
  >
    {{ day.getDate() }}

    <div class="absolute right-2 bottom-1 p-1 text-sm text-emerald-700">{{ count ?? 0 }}</div>
    <div
      @click.stop="emit('add-task', day)"
      class="absolute right-1 top-1 p-1 border border-emerald-500 bg-emerald-100 rounded-sm flex items-center justify-center transition-all opacity-70 hover:opacity-100"
    >
      <slot name="icon"></slot>
    </div>
  </div>
</template>
