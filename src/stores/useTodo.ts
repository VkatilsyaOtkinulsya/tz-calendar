import { defineStore } from 'pinia';
import { computed, reactive, ref } from 'vue';

type AddTaskPayload = {
  title: string;
  description: string;
  completed: boolean;
};

type DeleteTaskPayload = {
  date: string;
  taskId: string;
};

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

/**
 * Composable function to manage todo tasks.
 *
 * Returns an object with the following properties:
 *   - todo: a reference to the todo tasks map.
 *   - addTask: a function to add a new task to the todo list.
 *   - readTodo: a function to read all tasks for a given date.
 *   - deleteTodo: a function to delete a task by its id and date.
 */
export const useTodo = defineStore(
  'todo',
  () => {
    const tasksByDate = reactive<Record<string, Task[]>>({});
    const isLoading = ref(false);
    const error = ref<string | null>(null);

    const tasksCount = computed(() => {
      const counts: Record<string, number> = {};
      for (const [date, tasks] of Object.entries(tasksByDate)) {
        counts[date] = tasks.length;
      }
      return counts;
    });

    const todo = computed(() => {
      const map = new Map<string, Task[]>();
      for (const [date, tasks] of Object.entries(tasksByDate)) {
        map.set(date, tasks);
      }
      return map;
    });

    function addTask(date: string, payload: AddTaskPayload) {
      try {
        isLoading.value = true;
        error.value = null;

        const existingTasks = tasksByDate[date] || [];
        const newTask: Task = {
          id: crypto.randomUUID(),
          ...payload,
        };

        tasksByDate[date] = [...existingTasks, newTask];
        console.log('Task added:', newTask);
      } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to add task';
        console.error('Error adding task:', err);
      } finally {
        isLoading.value = false;
      }
    }

    function readTodo(date: string): Task[] {
      return [...(tasksByDate[date] || [])];
    }

    function deleteTodo({ date, taskId }: DeleteTaskPayload) {
      try {
        error.value = null;
        const tasks = readTodo(date);
        const filtered = tasks.filter((task) => task.id !== taskId);

        if (filtered.length === 0) {
          delete tasksByDate[date];
        } else {
          tasksByDate[date] = filtered;
        }
      } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to delete task';
        console.error('Error deleting task:', err);
      }
    }

    function toggleTaskCompletion(date: string, taskId: string) {
      try {
        error.value = null;
        const tasks = readTodo(date);
        const updatedTasks = tasks.map((task) =>
          task.id === taskId ? { ...task, completed: !task.completed } : task,
        );

        if (updatedTasks.length === 0) {
          delete tasksByDate[date];
        } else {
          tasksByDate[date] = updatedTasks;
        }
      } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to toggle task completion';
        console.error('Error toggling task completion:', err);
      }
    }

    function clearAllTasks() {
      try {
        error.value = null;
        Object.keys(tasksByDate).forEach((date) => {
          delete tasksByDate[date];
        });
      } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to clear tasks';
        console.error('Error clearing tasks:', err);
      }
    }

    return {
      // State
      tasksByDate,
      todo,
      isLoading,
      error,

      // Computed
      tasksCount,

      // Actions
      addTask,
      readTodo,
      deleteTodo,
      toggleTaskCompletion,
      clearAllTasks,
    };
  },
  {
    persist: {
      key: 'calendar-todo',
      storage: localStorage,
      pick: ['tasksByDate'], // Only persist the main data, not computed properties
    },
  },
);
