<script setup lang="ts">
import type { UAParser } from 'ua-parser-js';
import type { UserAgentResultSection } from './user-agent-parser.types';

const props = defineProps<{
  userAgentInfo?: UAParser.IResult
  sections: UserAgentResultSection[]
}>();
const { userAgentInfo, sections } = toRefs(props);
</script>

<template>
  <div>
    <a-row :gutter="[12, 8]">
      <a-col v-for="{ heading, icon, content } in sections" :key="heading" :xs="24" :sm="12">
        <c-card h-full>
          <div flex items-center gap-3>
            <component :is="icon" :size="30" :style="{ opacity: 0.8 }" />
            <span text-lg>{{ heading }}</span>
          </div>

          <div mt-5 flex gap-2>
            <span v-for="{ label, getValue } in content" :key="label">
              <c-tooltip v-if="getValue(userAgentInfo)" :tooltip="label">
                <a-tag color="success" size="large" round>
                  {{ getValue(userAgentInfo) }}
                </a-tag>
              </c-tooltip>
            </span>
          </div>
          <div flex flex-col>
            <span v-for="{ label, getValue, undefinedFallback } in content" :key="label">
              <span v-if="getValue(userAgentInfo) === undefined" op-70>{{ undefinedFallback }}</span>
            </span>
          </div>
        </c-card>
      </a-col>
    </a-row>
  </div>
</template>
