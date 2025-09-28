import { ref } from 'vue';

const isSheetOpen = ref(false);
const isDialogOpen = ref(false);

const selectedTask = ref<Date | null>(null);

/**
 * A composable that provides a set of reactive references and functions for managing UI state.
 *
 * It includes reactive references for whether a sheet or dialog is open, and the currently selected task.
 * It also includes functions for opening and closing sheets and dialogs, and for setting the currently selected task.
 *
 * @return {Object} An object containing the reactive references and functions.
 */
export const useUI = () => {
  const openSheet = (task: Date) => {
    isSheetOpen.value = true;
    selectedTask.value = task;
  };

  const closeSheet = () => {
    isSheetOpen.value = false;
  };

  const openDialog = (task: Date) => {
    isDialogOpen.value = true;
    selectedTask.value = task;
  };
  const closeDialog = () => {
    isDialogOpen.value = false;
    selectedTask.value = null;
  };

  return {
    isSheetOpen,
    isDialogOpen,
    selectedTask,
    openSheet,
    closeSheet,
    openDialog,
    closeDialog,
  };
};
