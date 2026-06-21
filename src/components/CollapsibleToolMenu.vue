<script setup lang="ts">
import { IconChevronRight } from '@tabler/icons-vue';
import { useStorage } from '@vueuse/core';
import { RouterLink, useRoute } from 'vue-router';
import { useAppTheme } from '@/ui/theme/themes';
import MenuIconItem from './MenuIconItem.vue';
import type { Tool, ToolCategory } from '@/tools/tools.types';

const props = withDefaults(defineProps<{ toolsByCategory?: ToolCategory[] }>(), { toolsByCategory: () => [] });
const { toolsByCategory } = toRefs(props);
const route = useRoute();

const makeLabel = (tool: Tool) => () => h(RouterLink, { to: tool.path }, { default: () => tool.name });
const makeIcon = (tool: Tool) => () => h(MenuIconItem, { tool });

const collapsedCategories = useStorage<Record<string, boolean>>(
  'menu-tool-option:collapsed-categories',
  {},
  undefined,
  {
    deep: true,
    serializer: {
      read: v => (v ? JSON.parse(v) : null),
      write: v => JSON.stringify(v),
    },
  },
);

function toggleCategoryCollapse({ name }: { name: string }) {
  collapsedCategories.value[name] = !collapsedCategories.value[name];
}

const menuOptions = computed(() =>
  toolsByCategory.value.map(({ name, components }) => ({
    name,
    isCollapsed: collapsedCategories.value[name],
    tools: components.map(tool => ({
      label: makeLabel(tool),
      icon: makeIcon(tool),
      key: tool.path,
      title: tool.name,
    })),
  })),
);

const theme = useAppTheme();
</script>

<template>
  <div v-for="{ name, tools, isCollapsed } of menuOptions" :key="name">
    <div ml-6px mt-12px flex cursor-pointer items-center op-60 @click="toggleCategoryCollapse({ name })">
      <span :class="{ 'rotate-0': isCollapsed, 'rotate-90': !isCollapsed }" text-16px lh-1 op-50 transition-transform>
        <component :is="IconChevronRight" style="width: 16px; height: 16px;" />
      </span>

      <span ml-8px text-13px>
        {{ name }}
      </span>
    </div>

    <div v-show="!isCollapsed" class="menu-wrapper">
      <div class="toggle-bar" @click="toggleCategoryCollapse({ name })" />

      <a-menu
        class="menu"
        :selected-keys="[route.path]"
        mode="inline"
        :inline-indent="8"
        theme="light"
      >
        <a-menu-item v-for="tool in tools" :key="tool.key">
          <template #icon>
            <component :is="tool.icon" />
          </template>
          <component :is="tool.label" />
        </a-menu-item>
      </a-menu>
    </div>
  </div>
</template>

<style scoped lang="less">
.menu-wrapper {
  display: flex;
  flex-direction: row;

  .menu {
    flex: 1;
    margin-bottom: 5px;
    background: transparent;
    border-inline-end: none !important;

    :deep(.ant-menu-item) {
      height: 32px;
      line-height: 32px;
      margin-block: 2px;
    }
  }

  .toggle-bar {
    width: 24px;
    opacity: 0.1;
    transition: opacity ease 0.2s;
    position: relative;
    cursor: pointer;

    &::before {
      width: 2px;
      height: 100%;
      content: ' ';
      background-color: v-bind('theme.text.mutedColor');
      border-radius: 2px;
      position: absolute;
      top: 0;
      left: 14px;
    }

    &:hover {
      opacity: 0.5;
    }
  }
}
</style>

