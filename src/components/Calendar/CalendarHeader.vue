<script setup lang="ts">
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';
import Button from '@/components/ui/button/Button.vue';
import { useCalendarHeader } from '@/composables/useCalendarHeader';
import { computed } from 'vue';

interface Props {
  currentYear: number;
  currentMonth: number;
}

defineEmits<{
  (e: 'prev-month'): void;
  (e: 'next-month'): void;
}>();

const props = defineProps<Props>();
const { weekdays } = useCalendarHeader(props.currentMonth);

const month = computed(() => {
  const { monthName } = useCalendarHeader(props.currentMonth);
  return monthName;
});
</script>

<template>
  <div class="w-[90%] mt-10">
    <div class="w-full flex flex-row justify-between items-center mb-5">
      <Button @click="$emit('prev-month')" variant="outline" size="icon">
        <ChevronLeft class="w-4 h-4" />
      </Button>
      <div class="uppercase from-neutral-600 overflow-hidden transform">
        {{ month }} {{ currentYear }}
      </div>
      <Button @click="$emit('next-month')" variant="outline" size="icon">
        <ChevronRight class="w-4 h-4" />
      </Button>
    </div>
    <div class="flex gap-2 text-cyan-100">
      <div
        v-for="(item, index) in weekdays"
        :key="index"
        class="w-full text-center pt-2 pb-2 rounded-sm bg-cyan-800"
      >
        {{ item }}
      </div>
    </div>
  </div>
</template>
