<script setup lang="ts">
import { useTemplateRefsList, useVModel } from '@vueuse/core';
import { nextTick } from 'vue';
import { IconTrash, IconPlus } from '@tabler/icons-vue';

const props = defineProps<{ values: (number | null)[] }>();

const emit = defineEmits(['update:values']);

const refs = useTemplateRefsList<any>();

const values = useVModel(props, 'values', emit);

async function addValue() {
  values.value.push(null);
  await nextTick();
  refs.value.at(-1)?.focus();
}

function onInputEnter(index: number) {
  if (index === values.value.length - 1) {
    addValue();
    return;
  }

  refs.value.at(index + 1)?.focus();
}
</script>

<template>
  <div>
    <div v-for="(value, index) of values" :key="index" mb-2 flex flex-nowrap gap-2>
      <a-input-number
        :ref="refs.set"
        v-model:value="values[index]"
        :controls="false"
        placeholder="Set your measure..."
        autofocus
        style="width: 100%"
        @keydown.enter="onInputEnter(index)"
      />
      <c-tooltip tooltip="Delete this value">
        <c-button circle variant="text" @click="values.splice(index, 1)">
          <component :is="IconTrash" style="width: 18px; height: 18px;" op-60 />
        </c-button>
      </c-tooltip>
    </div>

    <c-button @click="addValue">
      <component :is="IconPlus" style="width: 18px; height: 18px;" mr-2 op-60 />
      Add a measure
    </c-button>
  </div>
</template>

