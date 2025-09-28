<script setup lang="ts">
import AddTaskDialog from '@/components/AddTaskDialog.vue';
import CalendarContainer from '@/components/Calendar/CalendarContainer.vue';
import TaskListPanel from '@/components/TaskListPanel.vue';
</script>

<template>
  <div class="w-full flex flex-col justify-center items-center">
    <CalendarContainer />
    <TaskListPanel />
    <AddTaskDialog />
  </div>
</template>
