import { defineConfig } from '@cordisjs/vitepress'
import { transformerTwoslash } from '@shikijs/vitepress-twoslash'
import { createFileSystemTypesCache } from '@shikijs/vitepress-twoslash/cache-fs'
import zhCN from './zh-CN.json'

export default defineConfig({
  title: 'Cordis',

  locales: {
    'zh-CN': zhCN,
  },

  markdown: {
    math: true,
    codeTransformers: [
      transformerTwoslash({
        typesCache: createFileSystemTypesCache(),
      }),
    ],
    languages: ['js', 'jsx', 'ts', 'tsx'],
  },

  themeConfig: {
    socialLinks: {
      github: 'https://github.com/cordisjs',
    },
  },
})
