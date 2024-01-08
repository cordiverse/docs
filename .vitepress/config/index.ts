import { defineConfig } from '@koishijs/vitepress'
import zhCN from './zh-CN.json'

export default defineConfig({
  title: 'Cordis',

  locales: {
    'zh-CN': zhCN,
  },

  themeConfig: {
    socialLinks: {
      github: 'https://github.com/cordisjs',
    },
  },
})
