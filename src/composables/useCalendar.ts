import { useCalendarStore } from '@/stores/useCalendarStore';
import { storeToRefs } from 'pinia';

export const useCalendar = () => {
  const store = useCalendarStore();

  const { displayDate, currentMonth, currentYear, now, calendarDates } = storeToRefs(store);

  return {
    now,
    currentMonth,
    currentYear,
    displayDate,
    calendarDates,
    goToNextMonth: store.goToNextMonth,
    goToPrevMonth: store.goToPrevMonth,
  };
};
