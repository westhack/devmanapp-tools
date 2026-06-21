<script setup lang="ts">
import TextareaCopyable from '@/components/TextareaCopyable.vue';
import { useCopy } from '@/composable/copy';
import { useDownloadFileFromBase64 } from '@/composable/downloadBase64';
import { textToBase64 } from '@/utils/base64';

const width = ref(600);
const height = ref(350);
const fontSize = ref(26);
const bgColor = ref('#cccccc');
const fgColor = ref('#333333');
const useExactSize = ref(true);
const customText = ref('');
const svgString = computed(() => {
  const w = width.value;
  const h = height.value;
  const text = customText.value.length > 0 ? customText.value : `${w}x${h}`;
  const size = useExactSize.value ? ` width="${w}" height="${h}"` : '';

  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${size}>
  <rect width="${w}" height="${h}" fill="${bgColor.value}"></rect>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="monospace" font-size="${fontSize.value}px" fill="${fgColor.value}">${text}</text>   
</svg>
  `.trim();
});
const base64 = computed(() => `data:image/svg+xml;base64,${textToBase64(svgString.value)}`);

const { copy: copySVG } = useCopy({ source: svgString });
const { copy: copyBase64 } = useCopy({ source: base64 });
const { download } = useDownloadFileFromBase64({ source: base64 });
</script>

<template>
  <div>
    <a-form :label-col="{ style: { width: '100px' } }" layout="horizontal">
      <div flex gap-3>
        <a-form-item label="Width (in px)" style="flex: 1">
          <a-input-number v-model:value="width" placeholder="SVG width..." :min="1" style="width: 100%" />
        </a-form-item>
        <a-form-item label="Background" style="flex: 1">
          <a-input v-model:value="bgColor" type="color" style="width: 100%; padding: 0; border: none; height: 32px;" />
        </a-form-item>
      </div>
      <div flex gap-3>
        <a-form-item label="Height (in px)" style="flex: 1">
          <a-input-number v-model:value="height" placeholder="SVG height..." :min="1" style="width: 100%" />
        </a-form-item>
        <a-form-item label="Text color" style="flex: 1">
          <a-input v-model:value="fgColor" type="color" style="width: 100%; padding: 0; border: none; height: 32px;" />
        </a-form-item>
      </div>
      <div flex gap-3>
        <a-form-item label="Font size" style="flex: 1">
          <a-input-number v-model:value="fontSize" placeholder="Font size..." :min="1" style="width: 100%" />
        </a-form-item>

        <c-input-text
          v-model:value="customText"
          label="Custom text"
          :placeholder="`Default is ${width}x${height}`"
          label-position="left"
          label-width="100px"
          label-align="right"
          flex-1
        />
      </div>
      <a-form-item label="Use exact size">
        <a-switch v-model:checked="useExactSize" />
      </a-form-item>
    </a-form>
<div style="width: 500px">
    <a-form-item label="SVG HTML element" :label-col="{ span: 24 }">
      <TextareaCopyable :value="svgString" copy-placement="none" />
    </a-form-item>
    <a-form-item label="SVG in Base64" :label-col="{ span: 24 }">
      <TextareaCopyable :value="base64" copy-placement="none" />
    </a-form-item>
</div>
    <div flex justify-center gap-3>
      <c-button @click="copySVG()">
        Copy svg
      </c-button>
      <c-button @click="copyBase64()">
        Copy base64
      </c-button>
      <c-button @click="download()">
        Download svg
      </c-button>
    </div>
  </div>

  <img :src="base64" alt="Image">
</template>


<style lang="less" scoped>
.n-input-number {
  width: 100%;
}
</style>
