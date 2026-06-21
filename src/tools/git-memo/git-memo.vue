<script setup lang="ts">
import { useAppTheme } from '@/ui/theme/themes';
import Memo from './git-memo.content.md';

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
</style>

