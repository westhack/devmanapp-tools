import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context';
import { theme as antdTheme } from 'ant-design-vue';

export const lightAntdTheme: ThemeConfig = {
  algorithm: antdTheme.defaultAlgorithm,
  token: {
    colorPrimary: '#1ea54c',
  },
};

export const darkAntdTheme: ThemeConfig = {
  algorithm: antdTheme.darkAlgorithm,
  token: {
    colorPrimary: '#1ea54c',
    colorBgBase: '#1c1c1c',
    colorBgContainer: '#232323',
  },
};
