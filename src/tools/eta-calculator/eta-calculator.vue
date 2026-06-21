<script setup lang="ts">
import { computed, ref } from 'vue';
import { addMilliseconds, formatRelative } from 'date-fns';
import { enGB } from 'date-fns/locale';
// 1. 引入 dayjs
import dayjs, { Dayjs } from 'dayjs';
import { formatMsDuration } from './eta-calculator.service';

const unitCount = ref(3 * 62);
const unitPerTimeSpan = ref(3);
const timeSpan = ref(5);
const timeSpanUnitMultiplier = ref(60000);

// 2. 将初始值改为 dayjs 对象（给 a-date-picker 使用）
const startedAt = ref<Dayjs>(dayjs());

const durationMs = computed(() => {
  const timeSpanMs = timeSpan.value * timeSpanUnitMultiplier.value;
  return unitCount.value / (unitPerTimeSpan.value / timeSpanMs);
});

const endAt = computed(() => {
  // 3. 传给 date-fns 时，用 startedAt.value.toDate() 转回原生 Date 对象
  // 4. 同时把第二个参数 Date.now() 改为原生 new Date()，避免 date-fns 报错
  return formatRelative(
    addMilliseconds(startedAt.value.toDate(), durationMs.value),
    new Date(),
    { locale: enGB }
  );
});
</script>

<template>
  <div>
    <div text-justify op-70>
      With a concrete example, if you wash 5 plates in 3 minutes and you have 500 plates to wash, it will take you 5
      hours to wash them all.
    </div>
    <a-divider />
    <div flex gap-2>
      <a-form-item label="Amount of element to consume" flex-1>
        <a-input-number v-model:value="unitCount" :min="1" style="width: 100%" />
      </a-form-item>
      <a-form-item label="The consumption started at" flex-1>
        <a-date-picker v-model:value="startedAt" show-time type="datetime" style="width: 100%" />
      </a-form-item>
    </div>

    <p>Amount of unit consumed by time span</p>
    <div flex flex-col items-baseline gap-y-2 md:flex-row>
      <a-input-number v-model:value="unitPerTimeSpan" :min="1" style="width: 100%; max-width: 200px;" />
      <div flex items-baseline gap-2>
        <span ml-2>in</span>
        <a-input-number v-model:value="timeSpan" style="min-width: 130px; width: 100%;" :min="1" />
        <c-select
          v-model:value="timeSpanUnitMultiplier"
          min-w-130px
          :options="[
            { label: 'milliseconds', value: 1 },
            { label: 'seconds', value: 1000 },
            { label: 'minutes', value: 1000 * 60 },
            { label: 'hours', value: 1000 * 60 * 60 },
            { label: 'days', value: 1000 * 60 * 60 * 24 },
          ]"
        />
      </div>
    </div>

    <a-divider />
    <c-card mb-2>
      <a-statistic title="Total duration" :value="formatMsDuration(durationMs)" />
    </c-card>
    <c-card>
      <a-statistic title="It will end " :value="endAt" />
    </c-card>
  </div>
</template>

<style lang="less" scoped>
.n-input-number,
.n-date-picker {
  width: 100%;
}
</style>
