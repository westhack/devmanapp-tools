<script setup lang="ts">
import { IconPlus, IconX } from '@tabler/icons-vue';
import { generateMeta } from '@it-tools/oggen';
import _ from 'lodash';
import { image, ogSchemas, twitter, website } from './og-schemas';
import type { OGSchemaType, OGSchemaTypeElementSelect } from './OGSchemaType.type';
import TextareaCopyable from '@/components/TextareaCopyable.vue';

// Since type guards do not work in template

const metadata = ref<{ type: string; [k: string]: any }>({
  'type': 'website',
  'twitter:card': 'summary_large_image',
});

watch(
  () => ref(metadata.value.type),
  (_ignored, prevSection) => {
    const section = ogSchemas[prevSection.value];

    if (!section) {
      return;
    }

    section.elements.forEach(({ key }) => {
      metadata.value[key] = '';
    });
  },
);

const sections = computed(() => {
  const secs: OGSchemaType[] = [website, image, twitter];
  const additionalSchema = ogSchemas[metadata.value.type];

  if (additionalSchema) {
    secs.push(additionalSchema);
  }

  return secs;
});

const metaTags = computed(() => {
  const twitterMeta = _.chain(metadata.value)
    .pickBy((_value, k) => k.startsWith('twitter:'))
    .mapKeys((_value, k) => k.replace(/^twitter:/, ''))
    .value();

  const otherMeta = _.pickBy(metadata.value, (_value, k) => !k.startsWith('twitter:'));

  return generateMeta({ ...otherMeta, twitter: twitterMeta }, { generateTwitterCompatibleMeta: true });
});
</script>

<template>
  <div>
    <div v-for="{ name, elements } of sections" :key="name" style="margin-bottom: 15px">
      <div mb-5px font-bold>
        {{ name }}
      </div>

      <div v-for="{ key, type, label, placeholder, ...element } of elements" :key="key" mb-2>
        <div flex items-center gap-2>
          <div style="flex: 0 0 110px; text-align: right; padding-right: 12px; font-size: 13px; opacity: 0.8;">
            {{ label }}
          </div>

          <c-input-text v-if="type === 'input'" v-model:value="metadata[key]" :placeholder="placeholder" clearable />

          <div v-else-if="type === 'input-multiple'" flex-1>
            <div v-for="(val, i) in metadata[key]" :key="i" mb-1 flex gap-2>
              <c-input-text v-model:value="metadata[key][i]" :placeholder="placeholder" />
              <c-button
                v-if="metadata[key].length > 1"
                circle
                variant="text"
                @click="metadata[key].splice(i, 1)"
              >
                <component :is="IconX" style="width: 1.2em; height: 1.2em;" />
              </c-button>
            </div>
            <c-button variant="text" size="small" @click="metadata[key].push('')">
              <component :is="IconPlus" style="width: 1.2em; height: 1.2em;" mr-1 /> Add more
            </c-button>
          </div>

          <c-select
            v-else-if="type === 'select'"
            v-model:value="metadata[key]"
            w-full
            :placeholder="placeholder"
            :options="(element as OGSchemaTypeElementSelect).options"
          />
        </div>
      </div>
    </div>
  </div>
  <div>
    <a-form-item label="Your meta tags" :label-col="{ span: 24 }">
      <TextareaCopyable :value="metaTags" language="html" />
    </a-form-item>
  </div>
</template>

<style lang="less" scoped>
::v-deep(.ant-form-item-label) {
  padding-bottom: 4px;
}
</style>

