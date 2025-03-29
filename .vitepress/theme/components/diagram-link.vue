<template>
  <g>
    <path
      :d="path"
      fill="none"
      stroke="currentcolor"
      :stroke-width="diagram.props.strokeWidth"
    />
  </g>
</template>

<script setup lang="ts">

import { computed, inject, onScopeDispose } from 'vue'
import { LinkProps, Diagram } from './shared'

const props = defineProps<LinkProps>()

const diagram = inject(Diagram.key)!

onScopeDispose(diagram.addLink(props))

// M 348 51 L 438 51 Q 448 51 448 61 L 448 92.76

const path = computed(() => {
  const points = props.path.map(point => diagram.resolvePoint(point))
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length; i++) {
    const point = points[i]
    d += ` L ${point.x} ${point.y}`
  }
  return d
})

</script>

<style scoped lang="scss">

</style>
