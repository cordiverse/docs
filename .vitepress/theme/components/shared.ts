import { computed, InjectionKey, shallowReactive } from 'vue'

export interface NodeProps {
  id: string
  x: number
  y: number
  width?: number
  height?: number
}

interface LinkBase {
  id: string
  position: 'top' | 'bottom' | 'left' | 'right'
}

interface LinkPoint {
  x: number
  y: number
}

export interface LinkProps {
  path: (LinkBase | LinkPoint)[]
}

export interface DiagramProps {
  node: NodeProps
  strokeWidth?: number
  roundRadius?: number
}

const PADDING = 20
const MAX_SCALE = 0.875

export class Diagram {
  static key = Symbol('Diagram') as InjectionKey<Diagram>

  public nodes = shallowReactive<NodeProps[]>([])
  public links = shallowReactive<LinkProps[]>([])

  constructor(public props: DiagramProps) {}

  addNode(node: NodeProps) {
    this.nodes.push(node)
    return () => {
      const index = this.nodes.indexOf(node)
      if (index === -1) return
      this.nodes.splice(index, 1)
    }
  }

  addLink(link: LinkProps) {
    this.links.push(link)
    return () => {
      const index = this.links.indexOf(link)
      if (index === -1) return
      this.links.splice(index, 1)
    }
  }

  resolvePoint(point: LinkBase | LinkPoint) {
    if (!('id' in point)) return point
    const node = this.nodes.find((node) => node.id === point.id)!
    const width = node.width ?? this.props.node.width ?? 0
    const height = node.height ?? this.props.node.height ?? 0
    const x = node.x + (point.position === 'left' ? -width / 2 : point.position === 'right' ? width / 2 : 0)
    const y = node.y + (point.position === 'top' ? -height / 2 : point.position === 'bottom' ? height / 2 : 0)
    return { x, y }
  }

  bounds = computed(() => {
    let left = Infinity, top = Infinity
    let right = -Infinity, bottom = -Infinity
    for (const node of this.nodes) {
      const width = node.width ?? this.props.node.width
      const height = node.height ?? this.props.node.height
      if (!width || !height) continue
      left = Math.min(left, node.x - width / 2)
      top = Math.min(top, node.y - height / 2)
      right = Math.max(right, node.x + width / 2)
      bottom = Math.max(bottom, node.y + height / 2)
    }
    for (const link of this.links) {
      for (const point of link.path) {
        const { x, y } = this.resolvePoint(point)
        left = Math.min(left, x)
        top = Math.min(top, y)
        right = Math.max(right, x)
        bottom = Math.max(bottom, y)
      }
    }
    left -= PADDING
    top -= PADDING
    right += PADDING
    bottom += PADDING
    const width = right - left
    const height = bottom - top
    const show = width !== -Infinity && height !== -Infinity
    const viewBox = show ? `${left} ${top} ${width} ${height}` : '0 0 0 0'
    const innerStyle = {
      margin: `-${(PADDING / width * 100).toFixed(2)}% 0`,
    }
    const outerStyle = {
      maxWidth: `${width * MAX_SCALE}px`,
    }
    return { viewBox, innerStyle, outerStyle }
  })
}
