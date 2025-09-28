<script setup lang="ts">
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet/index';
import { useUI } from '@/composables/useUI';
import { useTodo } from '@/stores/useTodo';
import { formatDate } from '@/lib/formatDate';
import { computed } from 'vue';

import { Check, Trash2 } from 'lucide-vue-next';
import Button from '@/components/ui/button/Button.vue';

const { isSheetOpen, selectedTask, closeSheet } = useUI();
const { readTodo, deleteTodo, toggleTaskCompletion } = useTodo();

const tasksList = computed(() => {
  if (!selectedTask.value) return [];
  return readTodo(formatDate(selectedTask.value));
});

const selectedDateFormatted = computed(() => {
  if (!selectedTask.value) return '';
  return formatDate(selectedTask.value);
});

const handleOpenChange = (open: boolean) => {
  if (!open) {
    closeSheet();
  }
};

const handleDeleteTask = (taskId: string) => {
  if (selectedDateFormatted.value) {
    deleteTodo({
      date: selectedDateFormatted.value,
      taskId,
    });
  }
};
</script>

<template>
  <Sheet :open="isSheetOpen" @update:open="handleOpenChange">
    <SheetContent class="w-[400px] sm:w-[540px] h-auto p-3">
      <SheetHeader>
        <SheetTitle>Задачи {{ selectedDateFormatted }}</SheetTitle>
        <SheetDescription> Управляйте задачами на выбранную дату </SheetDescription>
      </SheetHeader>

      <div class="mt-3">
        <!-- Empty State -->
        <div v-if="tasksList.length === 0" class="text-center py-8 text-muted-foreground">
          <p>Нет задач для этого дня</p>
          <p class="text-sm">Нажмите кнопку + на дате календаря, чтобы добавить задачи.</p>
        </div>

        <!-- Tasks List -->
        <div v-else class="space-y-3">
          <div
            v-for="task in tasksList"
            :key="task.id"
            class="group flex items-start justify-between p-3 hover:bg-muted/50 transition-all duration-200 rounded-lg shadow-sm hover:shadow-md"
          >
            <div class="flex-1 min-w-0">
              <!-- Task Content -->
              <h4
                :class="[
                  'font-medium text-sm truncate',
                  task.completed && 'line-through text-muted-foreground',
                ]"
              >
                {{ task.title }}
              </h4>
              <p v-if="task.description" class="text-xs text-muted-foreground mt-1 line-clamp-2">
                {{ task.description }}
              </p>
            </div>

            <!-- Task Actions -->
            <div
              class="flex items-center gap-1 ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Button
                variant="ghost"
                size="sm"
                @click="toggleTaskCompletion(selectedDateFormatted, task.id)"
                class="h-8 w-8 p-0"
                :title="task.completed ? 'Mark as incomplete' : 'Mark as complete'"
              >
                <Check
                  :class="['h-4 w-4', task.completed ? 'text-green-600' : 'text-muted-foreground']"
                />
              </Button>

              <Button
                variant="ghost"
                size="sm"
                @click="handleDeleteTask(task.id)"
                class="h-8 w-8 p-0 text-destructive hover:text-destructive"
                title="Delete task"
              >
                <Trash2 class="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SheetContent>
  </Sheet>
</template>
