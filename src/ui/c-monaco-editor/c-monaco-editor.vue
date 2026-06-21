<script setup lang="ts">
import * as monaco from 'monaco-editor';
import { useStyleStore } from '@/stores/style.store';

const props = withDefaults(
  defineProps<{
    modelValue: string
    language?: string
    options?: monaco.editor.IStandaloneEditorConstructionOptions
  }>(),
  {
    language: 'markdown',
    options: () => ({}),
  },
);

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
}>();

const { options, language, modelValue } = toRefs(props);

const editorContainer = ref<HTMLElement | null>(null);
let editor: monaco.editor.IStandaloneCodeEditor | null = null;

monaco.editor.defineTheme('it-tools-dark', {
  base: 'vs-dark',
  inherit: true,
  rules: [],
  colors: {
    'editor.background': '#00000000',
  },
});

monaco.editor.defineTheme('it-tools-light', {
  base: 'vs',
  inherit: true,
  rules: [],
  colors: {
    'editor.background': '#00000000',
  },
});

const styleStore = useStyleStore();

watch(
  () => styleStore.isDarkTheme,
  isDarkTheme => monaco.editor.setTheme(isDarkTheme ? 'it-tools-dark' : 'it-tools-light'),
  { immediate: true },
);

watch(
  () => options.value,
  options => editor?.updateOptions(options),
  { deep: true },
);

watch(
  () => modelValue.value,
  (value) => {
    if (editor && value !== editor.getValue()) {
      editor.setValue(value);
    }
  },
);

useResizeObserver(editorContainer, () => {
  editor?.layout();
});

onMounted(() => {
  if (!editorContainer.value) {
    return;
  }

  editor = monaco.editor.create(editorContainer.value, {
    value: modelValue.value,
    language: language.value,
    automaticLayout: true,
    minimap: {
      enabled: false,
    },
    ...options.value,
  });

  editor.onDidChangeModelContent(() => {
    const value = editor?.getValue() || '';
    emit('update:modelValue', value);
    emit('change', value);
  });
});

onUnmounted(() => {
  editor?.dispose();
});
</script>

<template>
  <div ref="editorContainer" class="c-monaco-editor" />
</template>

<style scoped lang="less">
.c-monaco-editor {
  width: 100%;
  height: 100%;
  min-height: 300px;
}
</style>
