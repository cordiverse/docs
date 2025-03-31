import { defineTheme } from '@cordisjs/vitepress/client'
import TwoslashFloatingVue from '@shikijs/vitepress-twoslash/client'
import Diagram from './components/diagram.vue'
import DiagramLink from './components/diagram-link.vue'
import DiagramNode from './components/diagram-node.vue'

import '@shikijs/vitepress-twoslash/style.css'
import './index.scss'

export default defineTheme({
  enhanceApp({ app }) {
    app.use(TwoslashFloatingVue)
    app.component('Diagram', Diagram)
    app.component('DiagramLink', DiagramLink)
    app.component('DiagramNode', DiagramNode)
  },
})
