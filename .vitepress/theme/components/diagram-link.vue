<template>
  <g>
    <path
      :d="path"
      fill="none"
      stroke="currentcolor"
      :stroke-width="diagram.props.strokeWidth"
    />
    <path
      class="arrowhead"
      :d="arrow"
      fill="currentcolor"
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

const path = computed(() => {
  const points = props.path.map(point => diagram.resolvePoint(point))
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length - 1; i++) {
    const curr = points[i]
    const next = points[i + 1]
    const prev = points[i - 1]
    const radius = diagram.props.roundRadius
    const prevLength = Math.sqrt((curr.x - prev.x) ** 2 + (curr.y - prev.y) ** 2)
    const prevX = curr.x + (prev.x - curr.x) * radius / prevLength
    const prevY = curr.y + (prev.y - curr.y) * radius / prevLength
    const nextLength = Math.sqrt((curr.x - next.x) ** 2 + (curr.y - next.y) ** 2)
    const nextX = curr.x + (next.x - curr.x) * radius / nextLength
    const nextY = curr.y + (next.y - curr.y) * radius / nextLength
    d += ` L ${prevX} ${prevY} Q ${curr.x} ${curr.y} ${nextX} ${nextY}`
  }
  const last = points[points.length - 1]
  const prev = points[points.length - 2]
  const length = Math.sqrt((last.x - prev.x) ** 2 + (last.y - prev.y) ** 2)
  const lastX = last.x + (prev.x - last.x) * ARROW_LENGTH_1 / length
  const lastY = last.y + (prev.y - last.y) * ARROW_LENGTH_1 / length
  d += ` L ${lastX} ${lastY}`
  return d
})

// M 225 51 L 217 55 L 219 51 L 217 47 Z

const ARROW_LENGTH_1 = 8
const ARROW_LENGTH_2 = 12
const ARROW_WIDTH = 6

const arrow = computed(() => {
  const points = props.path.map(point => diagram.resolvePoint(point))
  const last = points[points.length - 1]
  const prev = points[points.length - 2]
  const length = Math.sqrt((last.x - prev.x) ** 2 + (last.y - prev.y) ** 2)
  const x2 = last.x + (prev.x - last.x) * ARROW_LENGTH_1 / length
  const y2 = last.y + (prev.y - last.y) * ARROW_LENGTH_1 / length
  const x1 = last.x + ((prev.x - last.x) * ARROW_LENGTH_2 + (prev.y - last.y) * ARROW_WIDTH) / length
  const y1 = last.y + ((prev.y - last.y) * ARROW_LENGTH_2 - (prev.x - last.x) * ARROW_WIDTH) / length
  const x3 = last.x + ((prev.x - last.x) * ARROW_LENGTH_2 - (prev.y - last.y) * ARROW_WIDTH) / length
  const y3 = last.y + ((prev.y - last.y) * ARROW_LENGTH_2 + (prev.x - last.x) * ARROW_WIDTH) / length
  return `M ${last.x} ${last.y} L ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} Z`
})

</script>

<style scoped lang="scss">

</style>
