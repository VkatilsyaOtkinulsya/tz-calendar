<script setup lang="ts">
import { useUI } from '@/composables/useUI';
import {
  DialogContent,
  Dialog,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog/index';
import { FormItem, FormControl, FormField, FormLabel } from './ui/form/index';
import Button from './ui/button/Button.vue';
import Input from './ui/input/Input.vue';
import { Textarea } from './ui/textarea/index.ts';

import { useForm } from 'vee-validate';
import { useTodo } from '@/stores/useTodo';
import { formatDate } from '@/lib/formatDate.ts';
import { taskFormSchema, type TaskFormData } from '@/lib/validation';
import { toTypedSchema } from '@vee-validate/zod';

const { isDialogOpen, selectedTask, closeDialog } = useUI();
const { addTask } = useTodo();

const form = useForm({
  validationSchema: toTypedSchema(taskFormSchema),
  initialValues: {
    title: '',
    description: '',
  },
});

const handleOpenChange = (open: boolean) => {
  if (!open) {
    closeDialog();
    form.resetForm();
  }
};

const onSubmit = form.handleSubmit((values) => {
  const typedValues = values as TaskFormData;
  if (selectedTask.value == null) throw Error('date is null');

  addTask(formatDate(selectedTask.value), {
    ...typedValues,
    description: typedValues.description || '',
    completed: false,
  });
  selectedTask.value = null;
  closeDialog();
});
</script>

<template>
  <Dialog
    class="sm:max-w-[425px] max-h-[600px]"
    :open="isDialogOpen"
    @update:open="handleOpenChange"
  >
    <DialogContent class="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Добавить задачу</DialogTitle>
      </DialogHeader>
      <DialogDescription>
        Какие у вас планы на сегодня? Планируйте свой необходимый минимум
      </DialogDescription>

      <form id="dialogForm" action="dialogForm" @submit="onSubmit">
        <FormField v-slot="{ componentField }" name="title">
          <FormItem
            ><FormLabel>Название</FormLabel>
            <FormControl>
              <Input class="mb-5" type="text" placeholder="Задача" v-bind="componentField" />
            </FormControl>
          </FormItem>
        </FormField>
        <FormField v-slot="{ componentField }" name="description">
          <FormItem>
            <FormLabel>Описание</FormLabel>
            <FormControl>
              <Textarea
                placeholder="Напишите здесь детали или декомпозируйте"
                v-bind="componentField"
              />
            </FormControl>
          </FormItem>
        </FormField>
      </form>

      <DialogFooter>
        <Button type="submit" form="dialogForm"> Создать </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
