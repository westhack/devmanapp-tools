<script setup lang="ts">
import { useAppTheme } from '@/ui/theme/themes';
import type { Tool } from '@/tools/tools.types';

const props = defineProps<{ tool: Tool }>();
const { tool } = toRefs(props);

const theme = useAppTheme();
</script>

<template>
  <div class="menu-icon-item">
    <component :is="tool.icon" class="icon" />
    <div v-if="tool.isNew" class="badge" />
  </div>
</template>

<style lang="less" scoped>
.menu-icon-item {
  position: relative;
  display: flex;
  align-items: center;

  .icon {
    font-size: 20px;
    width: 20px;
    height: 20px;
  }

  .badge {
    position: absolute;
    background-color: v-bind('theme.primary.color');
    border-radius: 10px;
    line-height: 1;
    top: 3px;
    left: -6px;
    font-size: 10px;

    height: 6px;
    width: 6px;
  }
}
</style>

