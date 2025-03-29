<template>
  <svg :viewBox="diagram.bounds.value.viewBox" class="cordis-diagram">
    <slot />
  </svg>
</template>

<script setup lang="ts">

import { provide } from 'vue'
import { Diagram, DiagramProps } from './shared'

const props = withDefaults(defineProps<DiagramProps>(), {
  strokeWidth: 2,
})

const diagram = new Diagram(props)

provide(Diagram.key, diagram)

</script>
