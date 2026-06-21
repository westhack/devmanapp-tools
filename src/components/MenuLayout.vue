<script setup lang="ts">
import { useStyleStore } from '@/stores/style.store';

const styleStore = useStyleStore();
const { isMenuCollapsed, isSmallScreen } = toRefs(styleStore);
const siderPosition = computed(() => (isSmallScreen.value ? 'absolute' : 'static'));
</script>

<template>
  <a-layout has-sider>
    <a-layout-sider
      breakpoint="lg"
      collapsed-width="0"
      :width="240"
      :collapsed="isMenuCollapsed"
      :trigger="null"
      :theme="styleStore.isDarkTheme ? 'dark' : 'light'"
      :style="{ position: siderPosition, zIndex: 100 }"
    >
      <slot name="sider" />
    </a-layout-sider>
    <a-layout class="content">
      <slot name="content" />
      <div v-show="isSmallScreen && !isMenuCollapsed" class="overlay" @click="isMenuCollapsed = true" />
    </a-layout>
  </a-layout>
</template>

<style lang="less" scoped>
.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #00000080;
  cursor: pointer;
  z-index: 50;
}

.content {
  height: 100vh;
  overflow-y: auto;
  padding: 26px;
}

.a-layout {
  height: 100vh;
}

.ant-layout-sider {
  height: 100vh;
  overflow-y: auto;
}
</style>

