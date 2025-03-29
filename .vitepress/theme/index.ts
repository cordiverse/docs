import { defineTheme } from '@cordisjs/vitepress/client'
import Diagram from './components/diagram.vue'
import DiagramLink from './components/diagram-link.vue'
import DiagramNode from './components/diagram-node.vue'

import './index.scss'

export default defineTheme({
  enhanceApp({ app }) {
    app.component('Diagram', Diagram)
    app.component('DiagramLink', DiagramLink)
    app.component('DiagramNode', DiagramNode)
  },
})
