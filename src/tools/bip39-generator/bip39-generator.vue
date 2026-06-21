<script setup lang="ts">
import {
  chineseSimplifiedWordList,
  chineseTraditionalWordList,
  czechWordList,
  englishWordList,
  entropyToMnemonic,
  frenchWordList,
  generateEntropy,
  italianWordList,
  japaneseWordList,
  koreanWordList,
  mnemonicToEntropy,
  portugueseWordList,
  spanishWordList,
} from '@it-tools/bip39';
import { Copy, Refresh } from '@vicons/tabler';

import { useCopy } from '@/composable/copy';
import { useValidation } from '@/composable/validation';
import { isNotThrowing } from '@/utils/boolean';
import { withDefaultOnError } from '@/utils/defaults';

const languages = {
  'English': englishWordList,
  'Chinese simplified': chineseSimplifiedWordList,
  'Chinese traditional': chineseTraditionalWordList,
  'Czech': czechWordList,
  'French': frenchWordList,
  'Italian': italianWordList,
  'Japanese': japaneseWordList,
  'Korean': koreanWordList,
  'Portuguese': portugueseWordList,
  'Spanish': spanishWordList,
};

const entropy = ref(generateEntropy());
const passphraseInput = ref('');

const language = ref<keyof typeof languages>('English');
const passphrase = computed({
  get() {
    return withDefaultOnError(() => entropyToMnemonic(entropy.value, languages[language.value]), passphraseInput.value);
  },
  set(value: string) {
    passphraseInput.value = value;
    entropy.value = withDefaultOnError(() => mnemonicToEntropy(value, languages[language.value]), '');
  },
});

const entropyValidation = useValidation({
  source: entropy,
  rules: [
    {
      validator: value => value === '' || (value.length <= 32 && value.length >= 16 && value.length % 4 === 0),
      message: 'Entropy length should be >= 16, <= 32 and be a multiple of 4',
    },
    {
      validator: value => /^[a-fA-F0-9]*$/.test(value),
      message: 'Entropy should be an hexadecimal string',
    },
  ],
});

const mnemonicValidation = useValidation({
  source: passphrase,
  rules: [
    {
      validator: value => isNotThrowing(() => mnemonicToEntropy(value, languages[language.value])),
      message: 'Invalid mnemonic',
    },
  ],
});

function refreshEntropy() {
  entropy.value = generateEntropy();
}

const { copy: copyEntropy } = useCopy({ source: entropy, text: 'Entropy copied to the clipboard' });
const { copy: copyPassphrase } = useCopy({ source: passphrase, text: 'Passphrase copied to the clipboard' });
</script>

<template>
  <div>
    <a-row :gutter="[12, 12]">
      <a-col :span="8">
        <c-select
          v-model:value="language"
          searchable
          label="Language:"
          :options="Object.keys(languages)"
        />
      </a-col>
      <a-col :span="16">
        <a-form-item
          label="Entropy (seed):"
          :help="entropyValidation.message"
          :validate-status="entropyValidation.status === 'error' ? 'error' : ''"
        >
          <a-input-group compact style="display: flex;">
            <c-input-text v-model:value="entropy" placeholder="Your string..." style="flex: 1" />

            <c-button @click="refreshEntropy()">
              <component :is="Refresh" style="width: 22px; height: 22px; vertical-align: middle;" />
            </c-button>
            <c-button @click="copyEntropy()">
              <component :is="Copy" style="width: 22px; height: 22px; vertical-align: middle;" />
            </c-button>
          </a-input-group>
        </a-form-item>
      </a-col>
    </a-row>
    <a-form-item
      label="Passphrase (mnemonic):"
      :help="mnemonicValidation.message"
      :validate-status="mnemonicValidation.status === 'error' ? 'error' : ''"
    >
      <a-input-group compact style="display: flex;">
        <c-input-text v-model:value="passphrase" placeholder="Your mnemonic..." raw-text style="flex: 1" />

        <c-button @click="copyPassphrase()">
          <component :is="Copy" style="width: 22px; height: 22px; vertical-align: middle;" />
        </c-button>
      </a-input-group>
    </a-form-item>
  </div>
</template>
