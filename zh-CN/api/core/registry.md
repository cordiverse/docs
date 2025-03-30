# 插件 (Registry)

## 实例属性

### ctx.scope

- **类型:** [`EffectScope`](#effectscope)

当前上下文的所在的插件作用域。

## 实例方法

### ctx.plugin(plugin, config?)

- **plugin:** `Plugin` 要加载的插件
- **config:** `any` 插件配置
- **返回值:** [`EffectScope`](#effectscope) 插件作用域

加载一个插件。

### ctx.inject(inject, callback)

- **inject:** `Inject` 依赖的服务信息
- **callback:** `(ctx: Context) => any` 要加载的插件
- **返回值:** [`EffectScope`](#effectscope) 插件作用域

加载一个存在服务依赖的插件。实际上是下面写法的语法糖：

```ts
ctx.plugin({
  inject,
  apply: callback,
})
```

## 类：EffectScope {#effectscope}

### await scope

等待插件加载完成。

### scope.ctx

- **类型:** [`Context`](./context.md)

插件作用域下的根上下文。

### scope.config

- **类型:** `any`

插件配置。

### scope.status

- **类型:** `ScopeStatus`

插件加载状态。可能的取值如下：

- **PENDING:** 插件未加载

```ts
const enum ScopeStatus {
  PENDING = 0,
  LOADING = 1,
  ACTIVE = 2,
  FAILED = 3,
  DISPOSED = 4,
  UNLOADING = 5,
}
```

各个状态之间的转换关系如下图所示：

<diagram :node="{ width: 120, height: 60 }">
  <diagram-node id="loading" :x="0" :y="-80">LOADING</diagram-node>
  <diagram-node id="pending" :x="-160" :y="0">PENDING</diagram-node>
  <diagram-node id="active" :x="160" :y="0">ACTIVE</diagram-node>
  <diagram-node id="failed" :x="320" :y="0">FAILED</diagram-node>
  <diagram-node id="unloading" :x="0" :y="80">UNLOADING</diagram-node>
  <diagram-node id="disposed" :x="0" :y="180">DISPOSED</diagram-node>
  <diagram-link :path="[{ id: 'pending', position: 'top' }, { x: -160, y: -80 }, { id: 'loading', position: 'left' }]"/>
  <diagram-link :path="[{ id: 'loading', position: 'right' }, { x: 160, y: -80 }, { id: 'active', position: 'top' }]"/>
  <diagram-link :path="[{ id: 'active', position: 'bottom' }, { x: 160, y: 80 }, { id: 'unloading', position: 'right' }]"/>
  <diagram-link :path="[{ id: 'unloading', position: 'left' }, { x: -160, y: 80 }, { id: 'pending', position: 'bottom' }]"/>
  <diagram-link :path="[{ id: 'loading', position: 'bottom' }, { id: 'unloading', position: 'top' }]"/>
  <diagram-link :path="[{ id: 'unloading', position: 'top' }, { id: 'loading', position: 'bottom' }]"/>
  <diagram-link :path="[{ id: 'loading', position: 'right' }, { x: 320, y: -80 }, { id: 'failed', position: 'top' }]"/>
  <diagram-link :path="[{ id: 'unloading', position: 'right' }, { x: 320, y: 80 }, { id: 'failed', position: 'bottom' }]"/>
  <diagram-link :path="[{ id: 'unloading', position: 'bottom' }, { id: 'disposed', position: 'top' }]"/>
  <diagram-link :path="[{ id: 'pending', position: 'left' }, { x: -260, y: 0 }, { x: -260, y: 180 }, { id: 'disposed', position: 'left' }]"/>
  <diagram-link :path="[{ id: 'failed', position: 'right' }, { x: 420, y: 0 }, { x: 420, y: 180 }, { id: 'disposed', position: 'right' }]"/>
</diagram>

### scope.effect(callback, label?)

- **callback:** `() => Effect` 回调函数
- **label:** `string` 标签
- **返回值:** `Disposable & PromiseLike<Disposable>` 回收副作用

`callback` 的返回值类型如下：

```ts
type Disposable = () => void | Promise<void>
type Effect =
  | Disposable
  | Promise<Disposable>
  | Iterable<Disposable, void, void>
  | AsyncIterable<Disposable, void, void>
```

执行 `callback`，收集其产生的副作用。返回的函数可用于回收副作用。

### scope.update(config)

- **config:** `any` 新的插件配置

更新插件配置。如有必要，插件会重新加载。

会触发 [`internal/update`](./events.md#internal-update) 事件。

### scope.restart() <badge type="warning">实验性</badge>

回收副作用并重新加载插件。

### scope.dispose()

- **返回值:** `Promise<void>`

卸载插件，回收副作用。
