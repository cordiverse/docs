<template>
  <p class="diagram">
    <svg
      :viewBox="diagram.bounds.value.viewBox"
      :style="{ maxWidth: `${diagram.bounds.value.width}px`, margin: diagram.bounds.value.margin }"
    >
      <slot />
    </svg>
  </p>
</template>

<script setup lang="ts">

import { provide } from 'vue'
import { Diagram, DiagramProps } from './shared'

const props = withDefaults(defineProps<DiagramProps>(), {
  paddingX: 20,
  paddingY: 20,
  strokeWidth: 2,
  roundRadius: 10,
})

const diagram = new Diagram(props)

provide(Diagram.key, diagram)

</script>

<style lang="scss" scoped>

p {
  padding: 1px;
}

svg {
  margin: 0 auto;
}

</style>
