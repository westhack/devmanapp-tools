<script setup lang="ts">
import type { QRCodeErrorCorrectionLevel } from 'qrcode';
import { useQRCode } from './useQRCode';
import { useDownloadFileFromBase64 } from '@/composable/downloadBase64';

const foreground = ref('#000000ff');
const background = ref('#ffffffff');
const errorCorrectionLevel = ref<QRCodeErrorCorrectionLevel>('medium');

const errorCorrectionLevels = ['low', 'medium', 'quartile', 'high'];

const text = ref('https://it-tools.tech');
const { qrcode } = useQRCode({
  text,
  color: {
    background,
    foreground,
  },
  errorCorrectionLevel,
  options: { width: 1024 },
});

const { download } = useDownloadFileFromBase64({ source: qrcode, filename: 'qr-code.png' });
</script>

<template>
  <c-card>
    <div grid grid-cols-1 gap-4 lg:grid-cols-3>
      <div lg:col-span-2>
        <c-input-text
          v-model:value="text"
          label-position="left"
          label-width="130px"
          label-align="right"
          label="Text:"
          multiline
          rows="1"
          autosize
          placeholder="Your link or text..."
          mb-6
        />
        <a-form :label-col="{ style: { width: '130px' } }">
          <a-form-item label="Foreground color:">
            <a-input v-model:value="foreground" type="color" style="width: 100px; padding: 0; border: none; height: 32px;" />
          </a-form-item>
          <a-form-item label="Background color:">
            <a-input v-model:value="background" type="color" style="width: 100px; padding: 0; border: none; height: 32px;" />
          </a-form-item>
          <c-select
            v-model:value="errorCorrectionLevel"
            label="Error resistance:"
            label-position="left"
            label-width="130px"
            label-align="right"
            :options="errorCorrectionLevels.map((value) => ({ label: value, value }))"
          />
        </a-form>
      </div>
      <div>
        <div flex flex-col items-center gap-3>
          <a-image :src="qrcode" width="200" />
          <c-button @click="download">
            Download qr-code
          </c-button>
        </div>
      </div>
    </div>
  </c-card>
</template>

