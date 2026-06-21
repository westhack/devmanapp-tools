<script setup lang="ts">
import { types as extensionToMimeType, extensions as mimeTypeToExtension } from 'mime-types';

const mimeInfos = Object.entries(mimeTypeToExtension).map(([mimeType, extensions]) => ({ mimeType, extensions }));

const mimeToExtensionsOptions = Object.keys(mimeTypeToExtension).map(label => ({ label, value: label }));
const selectedMimeType = ref(undefined);

const extensionsFound = computed(() => (selectedMimeType.value ? mimeTypeToExtension[selectedMimeType.value] : []));

const extensionToMimeTypeOptions = Object.keys(extensionToMimeType).map((label) => {
  const extension = `.${label}`;

  return { label: extension, value: label };
});
const selectedExtension = ref(undefined);

const mimeTypeFound = computed(() => (selectedExtension.value ? extensionToMimeType[selectedExtension.value] : []));
</script>

<template>
  <c-card>
    <h2 style="margin-bottom: 0; font-size: 20px; font-weight: 600;">
      Mime type to extension
    </h2>
    <div style="opacity: 0.8">
      Know which file extensions are associated to a mime-type
    </div>
    <c-select
      v-model:value="selectedMimeType"
      searchable
      my-4
      :options="mimeToExtensionsOptions"
      placeholder="Select your mimetype here... (ex: application/pdf)"
    />

    <div v-if="extensionsFound.length > 0">
      Extensions of files with the <a-tag>
        {{ selectedMimeType }}
      </a-tag> mime-type:
      <div style="margin-top: 10px">
        <a-tag
          v-for="extension of extensionsFound"
          :key="extension"
          color="blue"
          style="margin-right: 10px"
        >
          .{{ extension }}
        </a-tag>
      </div>
    </div>
  </c-card>

  <c-card>
    <h2 style="margin-bottom: 0; font-size: 20px; font-weight: 600;">
      File extension to mime type
    </h2>
    <div style="opacity: 0.8">
      Know which mime type is associated to a file extension
    </div>
    <c-select
      v-model:value="selectedExtension"
      searchable
      my-4
      :options="extensionToMimeTypeOptions"
      placeholder="Select your mimetype here... (ex: application/pdf)"
    />

    <div v-if="selectedExtension">
      Mime type associated to the extension <a-tag>
        {{ selectedExtension }}
      </a-tag> file
      extension:
      <div style="margin-top: 10px">
        <a-tag color="blue" style="margin-right: 10px">
          {{ mimeTypeFound }}
        </a-tag>
      </div>
    </div>
  </c-card>

  <div class="ant-table ant-table-wrapper">
    <div class="ant-table-content">
      <table style="width: 100%; border-collapse: collapse;">
        <thead class="ant-table-thead">
          <tr>
            <th>Mime types</th>
            <th>Extensions</th>
          </tr>
        </thead>
        <tbody class="ant-table-tbody">
          <tr v-for="{ mimeType, extensions } of mimeInfos" :key="mimeType">
            <td>{{ mimeType }}</td>
            <td>
              <a-tag v-for="extension of extensions" :key="extension" style="margin-right: 10px">
                .{{ extension }}
              </a-tag>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
