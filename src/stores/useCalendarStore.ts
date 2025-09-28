import { computed, readonly } from 'vue';
import { defineStore } from 'pinia';
import { ref } from 'vue';
import { getCalendarGrid } from '@/lib/calendar.ts';

export const useCalendarStore = defineStore('calendar', () => {
  const now = ref(new Date());

  const displayDate = ref(new Date());

  const currentMonth = computed(() => displayDate.value.getMonth());
  const currentYear = computed(() => displayDate.value.getFullYear());

  const calendarDates = computed(() => getCalendarGrid(displayDate.value));

  function goToPrevMonth() {
    displayDate.value = new Date(
      displayDate.value.getFullYear(),
      displayDate.value.getMonth() - 1,
      1,
    );
  }
  function goToNextMonth() {
    displayDate.value = new Date(
      displayDate.value.getFullYear(),
      displayDate.value.getMonth() + 1,
      1,
    );
  }

  return {
    now: readonly(now),
    displayDate: readonly(displayDate),
    currentMonth,
    currentYear,
    calendarDates,
    goToNextMonth,
    goToPrevMonth,
  };
});
