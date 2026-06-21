<script setup lang="ts">
import { useAppTheme } from '@/ui/theme/themes';

import InputCopyable from '../../components/InputCopyable.vue';
import { computeChmodOctalRepresentation, computeChmodSymbolicRepresentation } from './chmod-calculator.service';

import type { Group, Scope } from './chmod-calculator.types';

const theme = useAppTheme();

const scopes: { scope: Scope; title: string }[] = [
  { scope: 'read', title: 'Read (4)' },
  { scope: 'write', title: 'Write (2)' },
  { scope: 'execute', title: 'Execute (1)' },
];
const groups: Group[] = ['owner', 'group', 'public'];

const permissions = ref({
  owner: { read: false, write: false, execute: false },
  group: { read: false, write: false, execute: false },
  public: { read: false, write: false, execute: false },
});

const octal = computed(() => computeChmodOctalRepresentation({ permissions: permissions.value }));
const symbolic = computed(() => computeChmodSymbolicRepresentation({ permissions: permissions.value }));
</script>

<template>
  <div>
    <div class="ant-table ant-table-wrapper permission-table">
      <div class="ant-table-content">
        <table style="width: 100%; border-collapse: collapse;">
          <thead class="ant-table-thead">
            <tr>
              <th scope="col" />
              <th class="text-center" scope="col">
                Owner (u)
              </th>
              <th class="text-center" scope="col">
                Group (g)
              </th>
              <th class="text-center" scope="col">
                Public (o)
              </th>
            </tr>
          </thead>
          <tbody class="ant-table-tbody">
            <tr v-for="{ scope, title } of scopes" :key="scope">
              <td class="line-header">
                {{ title }}
              </td>
              <td v-for="group of groups" :key="group" class="text-center">
                <a-checkbox v-model:checked="permissions[group][scope]" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="octal-result">
      {{ octal }}
    </div>
    <div class="octal-result">
      {{ symbolic }}
    </div>

    <InputCopyable :value="`chmod ${octal} path`" readonly />
  </div>
</template>

<style lang="less" scoped>
.octal-result {
  text-align: center;
  font-size: 50px;
  font-family: monospace;
  color: v-bind('theme.primary.color');
  margin: 20px 0;
}
.permission-table {
  background: transparent;

  table {
    background: transparent;
  }

  td,
  th {
    padding: 15px;
    border-bottom: 1px solid rgba(128, 128, 128, 0.1);

    @media screen and (max-width: 600px) {
      padding: 5px;
    }
  }

  th {
    background: rgba(128, 128, 128, 0.05);
    font-weight: bold;
  }
}
.line-header {
  font-weight: bold;
  text-align: right;
  max-width: 80px;
}
.text-center {
  text-align: center;
}
</style>

