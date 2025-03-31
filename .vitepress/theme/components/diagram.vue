<template>
  <p class="diagram">
    <span class="diagram-wrapper" :style="diagram.bounds.value.outerStyle">
      <svg
        :viewBox="diagram.bounds.value.viewBox"
        :style="diagram.bounds.value.innerStyle"
      >
        <slot />
      </svg>
    </span>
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

.diagram {
  display: flex;
  justify-content: center;
  margin: 1.25rem 0;
}

.diagram-wrapper {
  width: 100%;
  display: block;
}

svg {
  margin: 0 auto;
}

</style>
