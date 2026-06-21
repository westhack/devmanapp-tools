<script setup lang="ts">
import { useAppTheme } from '@/ui/theme/themes';
import Memo from './regex-memo.content.md';

const appTheme = useAppTheme();
</script>

<template>
  <div>
    <Memo />
  </div>
</template>

<style lang="less" scoped>
::v-deep(pre) {
  margin: 0;
  padding: 15px 22px;
  background-color: v-bind('appTheme.default.color');
  border-radius: 4px;
  overflow: auto;
}
::v-deep(table) {
  border-collapse: collapse;
}
::v-deep(table), ::v-deep(td), ::v-deep(th) {
  border: 1px solid v-bind('appTheme.text.mutedColor');
  padding: 5px;
}
::v-deep(a) {
  color: v-bind('appTheme.primary.color');
}
</style>

