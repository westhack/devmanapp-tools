<script setup lang="ts">
import { generateLoremIpsum } from './lorem-ipsum-generator.service';
import { useCopy } from '@/composable/copy';
import { randIntFromInterval } from '@/utils/random';
import { computedRefreshable } from '@/composable/computedRefreshable';

const paragraphs = ref(1);
const sentences = ref([3, 8]);
const words = ref([8, 15]);
const startWithLoremIpsum = ref(true);
const asHTML = ref(false);

const [loremIpsumText, refreshLoremIpsum] = computedRefreshable(() =>
  generateLoremIpsum({
    paragraphCount: paragraphs.value,
    asHTML: asHTML.value,
    sentencePerParagraph: randIntFromInterval(sentences.value[0], sentences.value[1]),
    wordCount: randIntFromInterval(words.value[0], words.value[1]),
    startWithLoremIpsum: startWithLoremIpsum.value,
  }),
);

const { copy } = useCopy({ source: loremIpsumText, text: 'Lorem ipsum copied to the clipboard' });
</script>

<template>
  <c-card>
    <a-form :label-col="{ style: { width: '200px' } }">
      <a-form-item label="Paragraphs">
        <a-slider v-model:value="paragraphs" :step="1" :min="1" :max="20" />
      </a-form-item>
      <a-form-item label="Sentences per paragraph">
        <a-slider v-model:value="sentences" range :step="1" :min="1" :max="50" />
      </a-form-item>
      <a-form-item label="Words per sentence">
        <a-slider v-model:value="words" range :step="1" :min="1" :max="50" />
      </a-form-item>
      <a-form-item label="Start with lorem ipsum ?">
        <a-switch v-model:checked="startWithLoremIpsum" />
      </a-form-item>
      <a-form-item label="As html ?">
        <a-switch v-model:checked="asHTML" />
      </a-form-item>
    </a-form>

    <c-input-text :value="loremIpsumText" multiline placeholder="Your lorem ipsum..." readonly mt-5 rows="5" />

    <div mt-5 flex justify-center gap-3>
      <c-button autofocus @click="copy()">
        Copy
      </c-button>
      <c-button @click="refreshLoremIpsum">
        Refresh
      </c-button>
    </div>
  </c-card>
</template>
