<script lang="ts" setup>
import { useStyleStore } from '@/stores/style.store';
import { darkAntdTheme, lightAntdTheme } from '@/themes';
import type { Ref } from 'vue'
import { computed, onBeforeUnmount, onDeactivated, ref, unref, watch } from 'vue'
import VditorPreview from 'vditor/dist/method.min'
import { getTheme } from './getTheme'
import { onMountedOrActivated } from './hooks.ts'

const props = defineProps({
  value: { type: String },
  class: { type: String },
})
const viewerRef = ref<any>(null)
const vditorPreviewRef = ref(null) as Ref<VditorPreview>
const styleStore = useStyleStore();

const { locale } = useI18n();
const getDarkMode = computed(() => (styleStore.isDarkTheme ? darkAntdTheme : lightAntdTheme));

function init() {
  const viewerEl = unref(viewerRef) as any
  vditorPreviewRef.value = VditorPreview.preview(viewerEl, props.value, {
    mode: getTheme(getDarkMode.value, 'content'),
    theme: {
      // 设置内容主题
      current: getTheme(getDarkMode.value, 'content'),
    },
    hljs: {
      // 设置代码块主题
      style: getTheme(getDarkMode.value, 'code'),
    },
  })
}
watch(
  () => getDarkMode.value,
  (val) => {
    VditorPreview.setContentTheme(getTheme(val, 'content'))
    VditorPreview.setCodeTheme(getTheme(val, 'code'))
    init()
  },
)

watch(
  () => props.value,
  (v, oldValue) => {
    v !== oldValue && init()
  },
)

function destroy() {
  const vditorInstance = unref(vditorPreviewRef)
  if (!vditorInstance)
    return
  try {
    vditorInstance?.destroy?.()
  }
  catch (error) {}
  vditorPreviewRef.value = null
}

onMountedOrActivated(init)

onBeforeUnmount(destroy)
onDeactivated(destroy)
</script>

<template>
  <div id="markdownViewer" ref="viewerRef" :class="$props.class" />
</template>
