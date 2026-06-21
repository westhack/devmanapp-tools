import { Writing } from '@vicons/tabler';
import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';

export const tool = defineTool({
  name: translate('tools.wechat-format.title'),
  path: '/wechat-format',
  description: translate('tools.wechat-format.description'),
  keywords: ['wechat', 'format', 'markdown', 'converter'],
  component: () => import('./wechat-format.vue'),
  icon: Writing,
  createdAt: new Date('2026-06-20'),
});
