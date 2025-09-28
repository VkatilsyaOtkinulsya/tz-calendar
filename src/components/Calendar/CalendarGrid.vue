<script setup lang="ts">
import CalendarDay from '@/components/Calendar/CalendarDay.vue';
import { PlusIcon } from 'lucide-vue-next';
import { useTodo } from '@/stores/useTodo';
import { formatDate } from '@/lib/formatDate.ts';

interface Props {
  now: Date;
  currentMonth: number;
  calendarDates: Date[];
  onDateClick: (date: Date) => void;
  onAddTask: (date: Date) => void;
}

interface Emits {
  (e: 'date-click'): void;
  (e: 'add-task'): void;
}

const { tasksByDate } = useTodo();

defineEmits<Emits>();
defineProps<Props>();
</script>

<template>
  <div class="w-[90%] grid grid-cols-7 grid-rows-6 gap-2">
    <CalendarDay
      v-for="item in calendarDates"
      :key="`${item.getDate()}-${item.getMonth()}-${item.getFullYear()}`"
      @click="onDateClick(item)"
      @add-task="onAddTask(item)"
      :day="item"
      :countTasks="tasksByDate[formatDate(item)]?.length || 0"
      :class="[
        now.toDateString() == item.toDateString() ? 'bg-emerald-100' : '',
        currentMonth === item.getMonth() ? '' : 'opacity-50',
      ]"
    >
      <template #icon> <PlusIcon :size="20" class="transition-all" /></template>
    </CalendarDay>
  </div>
</template>
