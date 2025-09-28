import { useDates } from '@/lib/utils';
import { computed } from 'vue';

export const useCalendarHeader = (
  currentMonth: number,
): { monthName: string; weekdays: string[] } => {
  const { getWeekdays, getMonths } = useDates();

  const weekdays = getWeekdays();
  const months = getMonths();

  const monthName = computed(() => months[currentMonth]);

  return { monthName: monthName.value, weekdays };
};
