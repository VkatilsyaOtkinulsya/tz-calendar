import type { ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const useDates = () => {
  function getMonths(locale = 'ru-RU') {
    const format = new Intl.DateTimeFormat(locale, { month: 'long' });
    const months = [];

    for (let i = 0; i < 12; i++) {
      const date = new Date(2023, i, 1);
      months.push(format.format(date));
    }

    return months;
  }

  function getWeekdays(locale = 'ru-RU') {
    const format = new Intl.DateTimeFormat(locale, { weekday: 'long' });
    const days = [];

    for (let i = 1; i <= 7; i++) {
      const date = new Date(2023, 4, i);
      days.push(format.format(date));
    }

    return days;
  }

  return { getMonths, getWeekdays };
};
