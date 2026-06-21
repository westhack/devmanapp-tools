<script setup lang="ts">
import { compareSync, hashSync } from 'bcryptjs';
import { useAppTheme } from '@/ui/theme/themes';
import { useCopy } from '@/composable/copy';

const appTheme = useAppTheme();

const input = ref('');
const saltCount = ref(10);
const hashed = computed(() => hashSync(input.value, saltCount.value));
const { copy } = useCopy({ source: hashed, text: 'Hashed string copied to the clipboard' });

const compareString = ref('');
const compareHash = ref('');
const compareMatch = computed(() => compareSync(compareString.value, compareHash.value));
</script>

<template>
  <c-card title="Hash">
    <c-input-text
      v-model:value="input"
      placeholder="Your string to bcrypt..."
      raw-text
      label="Your string: "
      label-position="left"
      label-align="right"
      label-width="120px"
      mb-2
    />
    <a-form-item label="Salt count: ">
      <a-input-number v-model:value="saltCount" placeholder="Salt rounds..." :max="100" :min="0" style="width: 100%" />
    </a-form-item>

    <c-input-text :value="hashed" readonly text-center />

    <div mt-5 flex justify-center>
      <c-button @click="copy()">
        Copy hash
      </c-button>
    </div>
  </c-card>

  <c-card title="Compare string with hash">
    <a-form :label-col="{ style: { width: '120px' } }">
      <a-form-item label="Your string: ">
        <c-input-text v-model:value="compareString" placeholder="Your string to compare..." raw-text />
      </a-form-item>
      <a-form-item label="Your hash: ">
        <c-input-text v-model:value="compareHash" placeholder="Your hash to compare..." raw-text />
      </a-form-item>
      <a-form-item label="Do they match ? ">
        <div class="compare-result" :class="{ positive: compareMatch }">
          {{ compareMatch ? 'Yes' : 'No' }}
        </div>
      </a-form-item>
    </a-form>
  </c-card>
</template>

<style lang="less" scoped>
.compare-result {
  color: v-bind('appTheme.error.color');

  &.positive {
    color: v-bind('appTheme.success.color');
  }
}
</style>

