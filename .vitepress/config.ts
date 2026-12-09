import { fileURLToPath } from 'node:url'
import { defineSite } from '@cordisjs/docs-theme'

export default defineSite(fileURLToPath(new URL('..', import.meta.url)))
