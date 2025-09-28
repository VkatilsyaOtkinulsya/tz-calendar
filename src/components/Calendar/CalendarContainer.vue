<script setup lang="ts">
import { useCalendar } from '@/composables/useCalendar';
import CalendarHeader from './CalendarHeader.vue';
import CalendarGrid from './CalendarGrid.vue';
import { useUI } from '@/composables/useUI';

const { now, currentMonth, currentYear, calendarDates, goToNextMonth, goToPrevMonth } =
  useCalendar();

const { openSheet, openDialog } = useUI();

const handleDateClick = (date: Date) => {
  openSheet(date);
};

const handleAddTask = (date: Date) => {
  openDialog(date);
};
</script>

<template>
  <CalendarHeader
    :currentYear
    :currentMonth
    @prev-month="goToPrevMonth"
    @next-month="goToNextMonth"
  />
  <CalendarGrid
    :now
    :currentMonth
    :calendarDates
    @date-click="handleDateClick"
    @add-task="handleAddTask"
  />
</template>
