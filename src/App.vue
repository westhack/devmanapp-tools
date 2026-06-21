<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router';
import { darkAntdTheme, lightAntdTheme } from './themes';
import { layouts } from './layouts';
import { useStyleStore } from './stores/style.store';

const route = useRoute();
const layout = computed(() => route?.meta?.layout ?? layouts.base);
const styleStore = useStyleStore();

const antdTheme = computed(() => (styleStore.isDarkTheme ? darkAntdTheme : lightAntdTheme));

const { locale } = useI18n();

syncRef(
  locale,
  useStorage('locale', locale),
);
</script>

<template>
  <a-config-provider :theme="antdTheme">
    <component :is="layout">
      <router-view />
    </component>
  </a-config-provider>
</template>

<style>
body {
  min-height: 100%;
  margin: 0;
  padding: 0;
}

html {
  height: 100%;
  margin: 0;
  padding: 0;
}

* {
  box-sizing: border-box;
}
</style>
