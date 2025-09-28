export const getCalendarGrid = (date: Date): Date[] => {
  const firstDay = date;
  let startDay = firstDay.getDay();

  startDay = startDay === 0 ? 6 : startDay - 1;

  const startDate = new Date(firstDay.getFullYear(), firstDay.getMonth(), 1 - startDay);

  const dates: Date[] = [];
  for (let i = 0; i < 42; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    dates.push(currentDate);
  }

  return dates;
};
