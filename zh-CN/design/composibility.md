# 可组合性与插件系统

## 组合

常言道：编程的本质就是组合。当我们把

组合可以分为静态组合和动态组合。

  - 静态组合：编译期组合，例如函数和模块。
  - 动态组合：运行期组合，例如热更新和插件系统。

- 组合是一种底层的开发范式。
  - 一门编程语言或者应用框架越多使用这种范式，就称它的可组合性越好。
  - 静态组合是逻辑的组合；动态组合为可组合性引入了新的评价维度和挑战。

- 可组合性分为三种：
  - 逻辑可组合性 (logical composibility)
  - 时间可组合性 (temporal composibility)：能否灵活、安全地控制组合的运行时序？
  - 空间可组合性 (spatial composibility)：能否灵活、安全地管理组合的依赖关系？

<div class="composibility-grid">
  <div>
    <span class="title">静态组合</span>
    <span class="description">Static Composition</span>
  </div>
  <div class="grid-col-span-2">
    <span class="title">动态组合</span>
    <span class="description">Dynamic Composition</span>
  </div>
  <div>
    <span class="title">逻辑可组合性</span>
    <span class="description">Logical Composibility</span>
  </div>
  <div>
    <span class="title">时间可组合性</span>
    <span class="description">Temporal Composibility</span>
  </div>
  <div>
    <span class="title">空间可组合性</span>
    <span class="description">Spacial Composibility</span>
  </div>
</div>

## 插件系统

插件系统是一种动态组合的方式，允许软件的使用者在运行时加载和卸载功能。

- 狭义的例子：浏览器的扩展、IDE 的插件。
- 广义的例子：操作系统、容器化集群。

### 插件系统并不可靠

以 VSCode 为例。

- 不可逆 (Irrevertible) 的插件化
  - 卸载或者更新插件时需要重启整个系统。
  - 无法在运行时追踪和回收副作用，导致内存泄漏和非预期的资源占用。
  - 即便提供了 `deactivate` 能力，也无法确保开发者预期地实现。
  - 本质原因：未做到时间可组合。

- 不完全 (Incomplete) 的插件化
  - 无法表达依赖关系，扩展性不令人满意。
  - 只有一些外围或者边缘的功能被下放给插件，许多新增功能依然通过修改核心来实现。
  - 本质原因：未做到空间可组合。

