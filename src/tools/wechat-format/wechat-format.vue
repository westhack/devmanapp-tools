<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { marked } from 'marked';
import { WxRenderer, defaultTheme, lupengTheme, themes } from './wechat-format.service';
import CMonacoEditor from '@/ui/c-monaco-editor/c-monaco-editor.vue';
import { useCopy } from '@/composable/copy';
import { MarkDown } from '@/components/Markdown/index.ts';

const { t } = useI18n();
const { copy } = useCopy();

const source = ref('');
const output = ref('');

// const themes = [
//   { label: 'Default', value: 'default', theme: defaultTheme },
//   { label: 'Lupeng', value: 'lupeng', theme: lupengTheme },
// ];

const fonts = [
  { label: '衬线', value: 'Optima-Regular, Optima, PingFangSC-light, PingFangTC-light, \'PingFang SC\', Cambria, Cochin, Georgia, Times, \'Times New Roman\', serif' },
  { label: '无衬线', value: 'Roboto, Oxygen, Ubuntu, Cantarell, PingFangSC-light, PingFangTC-light, \'Open Sans\', \'Helvetica Neue\', sans-serif' },
];

const sizes = [
  { label: '16px', value: '16px' },
  { label: '17px', value: '17px' },
  { label: '18px', value: '18px' },
];

const selectedTheme = ref('default');
const selectedFont = ref(fonts[0].value);
const selectedSize = ref('16px');

const renderer = computed(() => {
  const themeObj = themes.find(t => t.value === selectedTheme.value)?.theme || defaultTheme;
  return new WxRenderer({
    theme: themeObj,
    fonts: selectedFont.value,
    size: selectedSize.value,
  });
});

function refresh() {
  const wxRenderer = renderer.value;
  output.value = marked(source.value, { renderer: wxRenderer.getRenderer() as any });
  if (wxRenderer.hasFootnotes()) {
    output.value += wxRenderer.buildFootnotes();
  }
}

watch([source, selectedTheme, selectedFont, selectedSize], () => {
  refresh();
});

function copyToWechat() {
  const outputEl = document.getElementById('wechat-format-output');
  if (!outputEl) {
    return;
  }

  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(outputEl);
  selection?.removeAllRanges();
  selection?.addRange(range);

  try {
    const successful = document.execCommand('copy');
    if (successful) {
      message.success(t('tools.wechat-format.copied'));
    }
  }
  catch (err) {
    console.error('Copy failed', err);
  }
  selection?.removeAllRanges();
}

onMounted(() => {
  source.value = '# WeChat Format\n\nEdit your markdown here and see the preview on the right.';
});
</script>

<template>
  <div h-full flex flex-col>
    <div mb-4 flex flex-wrap items-center gap-4>
      <div flex items-center gap-2>
        <span text-sm>{{ t('tools.wechat-format.theme') }}</span>
        <a-select v-model:value="selectedTheme" :options="themes" w-40 />
      </div>

      <div flex items-center gap-2>
        <span text-sm>{{ t('tools.wechat-format.font') }}</span>
        <a-select v-model:value="selectedFont" :options="fonts" w-40 />
      </div>

      <div flex items-center gap-2>
        <span text-sm>{{ t('tools.wechat-format.size') }}</span>
        <a-select v-model:value="selectedSize" :options="sizes" w-40 />
      </div>

      <a-button type="primary" @click="copyToWechat">
        {{ t('tools.wechat-format.copy') }}
      </a-button>
    </div>

    <div min-h-0 flex flex-1 gap-4>
      <div flex-1 overflow-hidden border border-gray-200 rounded dark:border-gray-700>
        <MarkDown v-model:value="source" height="calc(100vh - 300px)"/>
      </div>

      <div flex-1 overflow-auto border border-gray-200 rounded bg-white p-4 dark:border-gray-700 dark:bg-gray-800>
        <div id="wechat-format-output" class="wechat-format-preview vditor-reset" v-html="output" />
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.wechat-format-preview {
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  color: #3f3f3f;
  line-height: 1.6;
}
</style>
<style>
/*wechat code block*/
.rich_media_content .code-snippet *, .rich_media_content .code-snippet__fix * {
  max-width: 1000% !important;
}
.code-snippet__fix {
  word-wrap: break-word !important;
  ont-size: 14px;
  margin: 10px 0;
  display: block;
  color: #333;
  position: relative;
  background-color: rgba(0,0,0,0.03);
  border: 1px solid #f0f0f0;
  border-radius: 2px;
  display: flex;
  line-height: 26px;
}
.code-snippet__fix .code-snippet__line-index {
  counter-reset: line;
  flex-shrink: 0;
  height: 100%;
  padding: 1em;
  list-style-type: none;
}
.code-snippet__fix .code-snippet__line-index li {
  list-style-type: none;
  text-align: right;
}
.code-snippet__fix .code-snippet__line-index li::before {
  min-width: 1.5em;
  text-align: right;
  left: -2.5em;
  counter-increment: line;
  content: counter(line);
  display: inline;
  color: rgba(0,0,0,0.15);
}
.code-snippet__fix pre {
  overflow-x: auto;
  padding: 1em;
  padding-left: 1em;
  padding-left: 0;
  white-space: normal;
  flex: 1;
  -webkit-overflow-scrolling: touch;
}
.code-snippet__fix code {
  text-align: left;
  font-size: 14px;
  display: block;
  white-space: pre;
  display: flex;
  position: relative;
  font-family: Consolas,"Liberation Mono",Menlo,Courier,monospace;
}
</style>
