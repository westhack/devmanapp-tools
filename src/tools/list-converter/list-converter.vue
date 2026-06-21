<script setup lang="ts">
import { useStorage } from '@vueuse/core';
import { convert } from './list-converter.models';
import type { ConvertOptions } from './list-converter.types';

const sortOrderOptions = [
  {
    label: 'Sort ascending',
    value: 'asc',
    disabled: false,
  },
  {
    label: 'Sort descending',
    value: 'desc',
    disabled: false,
  },
];

const conversionConfig = useStorage<ConvertOptions>('list-converter:conversionConfig', {
  lowerCase: false,
  trimItems: true,
  removeDuplicates: true,
  keepLineBreaks: false,
  itemPrefix: '',
  itemSuffix: '',
  listPrefix: '',
  listSuffix: '',
  reverseList: false,
  sortList: null,
  separator: ', ',
});

function transformer(value: string) {
  return convert(value, conversionConfig.value);
}
</script>

<template>
  <div style="flex: 0 0 100%">
    <div style="margin: 0 auto; max-width: 600px">
      <c-card>
        <div flex>
          <a-form :label-col="{ span: 12 }" style="width: 100%; display: flex; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 250px;">
              <a-form-item label="Trim list items" mb-2>
                <a-switch v-model:checked="conversionConfig.trimItems" />
              </a-form-item>
              <a-form-item label="Remove duplicates" mb-2>
                <a-switch v-model:checked="conversionConfig.removeDuplicates" data-test-id="removeDuplicates" />
              </a-form-item>
              <a-form-item label="Convert to lowercase" mb-2>
                <a-switch v-model:checked="conversionConfig.lowerCase" />
              </a-form-item>
              <a-form-item label="Keep line breaks" mb-2>
                <a-switch v-model:checked="conversionConfig.keepLineBreaks" />
              </a-form-item>
            </div>
            <div style="flex: 1; min-width: 300px;">
              <c-select
                v-model:value="conversionConfig.sortList"
                label="Sort list"
                label-position="left"
                label-width="120px"
                label-align="right"
                mb-2
                :options="sortOrderOptions"
                w-full
                :disabled="conversionConfig.reverseList"
                data-test-id="sortList"
                placeholder="Sort alphabetically"
              />

              <c-input-text
                v-model:value="conversionConfig.separator"
                label="Separator"
                label-position="left"
                label-width="120px"
                label-align="right"
                mb-2
                placeholder=","
              />

              <a-form-item label="Wrap item" mb-2>
                <div flex gap-2>
                  <c-input-text
                    v-model:value="conversionConfig.itemPrefix"
                    placeholder="Item prefix"
                    test-id="itemPrefix"
                  />
                  <c-input-text
                    v-model:value="conversionConfig.itemSuffix"
                    placeholder="Item suffix"
                    test-id="itemSuffix"
                  />
                </div>
              </a-form-item>
              <a-form-item label="Wrap list" mb-2>
                <div flex gap-2>
                  <c-input-text
                    v-model:value="conversionConfig.listPrefix"
                    placeholder="List prefix"
                    test-id="listPrefix"
                  />
                  <c-input-text
                    v-model:value="conversionConfig.listSuffix"
                    placeholder="List suffix"
                    test-id="listSuffix"
                  />
                </div>
              </a-form-item>
            </div>
          </a-form>
        </div>
      </c-card>
    </div>
  </div>
  <format-transformer
    input-label="Your input data"
    input-placeholder="Paste your input data here..."
    output-label="Your transformed data"
    :transformer="transformer"
  />
</template>
