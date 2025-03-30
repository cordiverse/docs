<template>
  <g>
    <rect
      :x="bounds.left"
      :y="bounds.top"
      :width="bounds.width"
      :height="bounds.height"
      fill="none"
      stroke="currentcolor"
      :stroke-width="diagram.props.strokeWidth"
      :rx="diagram.props.roundRadius"
      :ry="diagram.props.roundRadius"
    />
    <foreignObject
      :x="bounds.left"
      :y="bounds.top"
      :width="bounds.width"
      :height="bounds.height"
    >
      <div
        xmlns="http://www.w3.org/1999/xhtml"
        class="cordis-node"
        v-bind="$attrs"
      >
        <slot/>
      </div>
    </foreignObject>
  </g>
</template>

<script setup lang="ts">

import { computed, inject, onScopeDispose } from 'vue'
import { NodeProps, Diagram } from './shared'

const props = defineProps<NodeProps>()

const diagram = inject(Diagram.key)!

onScopeDispose(diagram.addNode(props))

const bounds = computed(() => {
  const width = props.width ?? diagram.props.node.width ?? 0
  const height = props.height ?? diagram.props.node.height ?? 0
  return {
    left: props.x - width / 2,
    top: props.y - height / 2,
    right: props.x + width / 2,
    bottom: props.y + height / 2,
    width,
    height,
  }
})

</script>

<style scoped lang="scss">

.cordis-node {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 16px;
  border-radius: 10px;
}

</style>
