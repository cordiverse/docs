# 生命周期

## 状态机 {#state-machine}

插件运行状态有以下可能值：

| 名称 | 值 | 描述 |
| ---- | -- | ---- |
| PENDING | 0 | 等待依赖 |
| LOADING | 1 | 正在启用 |
| ACTIVE | 2 | 启用完成 |
| FAILED | 3 | 启用或停用失败 |
| DISPOSED | 4 | 已被移除 |
| UNLOADING | 5 | 正在停用 |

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

下面是对各个状态及其转换关系的详细说明：

- 对于正常运行的插件，其状态可能会在 `PENDING` 和 `ACTIVE` 之间往返。
  - `PENDING` 是所有插件的初始状态，表示插件无法访问到所需的全部依赖。
  - `ACTIVE` 表示插件已经顺利启用完成。
  - 作用域会持续监听所有依赖的变动。一旦所有的依赖都可用 (或者插件没有依赖)，插件会经由 `LOADING` 进入 `ACTIVE` 状态。对于已经处于 `ACTIVE` 状态的插件，如果某些依赖变得不可用，插件会经由 `UNLOADING` 再次进入 `PENDING` 状态。
  - 除了依赖变动外，配置更新也可能导致插件的状态在 `PENDING` 和 `ACTIVE` 之间往返。

- 插件的 `LOADING` 和 `UNLOADING` 状态具有惰性。
  - 如果某个插件处于 `LOADING` 状态，此时某些依赖变得不可用，则该插件会在启用到下一个 [检查点](#TODO) 后再进入 `UNLOADING` 状态；如果在此期间依赖再次可用 (并且跟之前相同)，则插件将会在启用完成后正常进入 `ACTIVE` 状态。
  - 反之，如果某个插件处于 `UNLOADING` 状态，此时所有依赖变得可用，则该插件也会等待整个 `UNLOADING` 过程完成后再进入 `LOADING` 状态；如果在此期间依赖再次不可用，则插件将会在停用完成后正常进入 `PENDING` 状态。
  - 我们因此将 `LOADING` 和 `UNLOADING` 称为 **惰性状态 (Inert State)**，其他状态称为非惰性状态。当插件正处于某个方向上的惰性状态时，反方向的状态转移需要等到插件即将进入下一个非惰性状态时才被执行或丢弃。

- 当 `LOADING` 或 `UNLOADING` 执行过程中发生错误，插件会回收所有残存的副作用，随后进入 `FAILED` 状态。插件无法从此状态恢复到上述正常流程中。
- 当插件被 [移除](../../api/core/effect-scope.md#scope-dispose) 时，会先进行副作用回收，随后进入 `DISPOSED` 状态。
