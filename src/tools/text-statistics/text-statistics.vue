<script setup lang="ts">
import { getStringSizeInBytes } from './text-statistics.service';
import { formatBytes } from '@/utils/convert';

const text = ref('');
</script>

<template>
  <c-card>
    <c-input-text v-model:value="text" multiline placeholder="Your text..." rows="5" />

    <div mt-5 flex>
      <a-statistic title="Character count" :value="text.length" style="flex: 1" />
      <a-statistic title="Word count" :value="text === '' ? 0 : text.split(/\s+/).length" style="flex: 1" />
      <a-statistic title="Line count" :value="text === '' ? 0 : text.split(/\r\n|\r|\n/).length" style="flex: 1" />
      <a-statistic title="Byte size" :value="formatBytes(getStringSizeInBytes(text))" style="flex: 1" />
    </div>
  </c-card>
</template>
