# 上下文 (Context)

## 服务与混入

Cordis 基于组合式 API 设计，绝大部分上下文属性和方法都挂载在服务上。以下的属性和方法由内置服务或标准库提供。你可以想使用实例属性和方法一样使用它们。这些 API 的具体用法在对应的文档页面中有详细介绍，你可以点击对应的链接前往查看。

- [`ctx.bail`](./events.md#ctx-bail)
- [`ctx.debounce`](../std/timer.md#ctx-debounce)
- [`ctx.emit`](./events.md#ctx-emit)
- [`ctx.events`](./events.md)
- [`ctx.get`](./reflect.md#ctx-get)
- [`ctx.http`](../std/http.md)
- [`ctx.interval`](../std/timer.md#ctx-interval)
- [`ctx.inject`](./registry.md#ctx-inject)
- [`ctx.loader`](../std/loader.md)
- [`ctx.logger`](../std/logger.md)
  <!-- - [`ctx.mixin`](./reflect.md#ctx-mixin) -->
- [`ctx.on`](./events.md#ctx-on)
- [`ctx.parallel`](./events.md#ctx-parallel)
- [`ctx.plugin`](./registry.md#ctx-plugin)
- [`ctx.provide`](./reflect.md#ctx-provide)
- [`ctx.reflect`](./reflect.md)
- [`ctx.registry`](./registry.md)
- [`ctx.scope`](./registry.md#effectscope)
- [`ctx.serial`](./events.md#ctx-serial)
- [`ctx.server`](../std/server.md)
- [`ctx.set`](./reflect.md#ctx-set)
- [`ctx.timeout`](../std/timer.md#ctx-timeout)
- [`ctx.timer`](../std/timer.md)
- [`ctx.throttle`](../std/timer.md#ctx-throttle)
- [`ctx.waterfall`](./events.md#ctx-waterfall)

## 访问规则

任何插件可以通过服务等方式扩展上下文上的属性。当在某个上下文中访问属性时，Cordis 会根据以下规则进行检查：

- `ctx[prop]`
  - 如果 `prop` 是 symbol，无追踪地返回 `ctx` 上的对应属性；
  - 如果 `prop` 满足以下情况，带追踪地返回 `ctx` 上的对应属性：
    - `prop` 是内置服务，如 `events`, `reflect`, `registry`；
    - `prop` 是被保留的特殊属性，如 `prototype`, `then`；
    - `prop` 是通过 [`ctx.extend()`](#ctx-extend) 定义的属性，如 `scope`；
    - `prop` 以 `$` 或 `_` 开头；<badge type="warning">实验性</badge>
  - 如果 `ctx` 是根上下文，带追踪地返回 `ctx` 上的对应属性；<badge type="warning">实验性</badge>
  - 如果 `prop` 是访问器：<badge type="warning">实验性</badge>
    - 检查提供此访问器的服务是否可读；
    - 执行访问器的 `get` 方法并返回；
  - 如果 `prop` 是服务，从当前 `ctx.scope` 起依次向上级检查所有的作用域：
    - 如果某级作用域可选地 `inject` 了此服务，带追踪地返回此服务；
    - 如果某级作用域必须地 `inject` 了此服务：
      - 如果此作用域处于活跃状态，带追踪地返回此作用域缓存的服务；
      - 否则拒绝访问，抛出错误；
    - 如果某级作用域 `provide` 了此服务，带追踪地返回此服务；
    - 如果某级作用域的上下文和当前上下文就服务 `prop` 处于不同的隔离域中：
      - 停止向上检查，拒绝访问，抛出错误；
  - 其他情况下，拒绝访问，抛出错误。

- `ctx[prop] = ?`
  - 如果 `prop` 是 symbol，设置 `ctx` 上的对应属性；
  - 如果 `ctx` 是根上下文，设置 `ctx` 上的对应属性；
  - 如果 `prop` 是访问器：<badge type="warning">实验性</badge>
    - 检查提供此访问器的服务是否可读；
    - 执行访问器的 `set` 方法并返回；
  - 如果 `prop` 是服务，从当前 `ctx.scope` 起依次向上级检查所有的作用域：
    - 如果某级作用域 `provide` 了此服务，设置此服务；
    - 如果某级作用域的上下文和当前上下文就服务 `prop` 处于不同的隔离域中：
      - 停止向上检查，拒绝访问，抛出错误；
  - 其他情况下，拒绝访问，抛出错误。

- `prop in ctx`
  - 如果 `ctx` 存在 `prop` 属性，返回 `true`；
  - 如果 `prop` 在任何作用域被定义为服务或访问器，返回 `true` (无论是否被实现)；
  - 其他情况下，返回 `false`。

上述规则仅针对对 `ctx` 的直接访问。可以通过内置服务 [`Reflect`](./reflect.md) 来绕开这些规则。

## 实例方法

::: tip
通常来说你不需要直接调用这些方法，它们更多地是为框架开发者设计的。
:::

### ctx.extend(meta)

- **meta:** `object`
- 返回值: `this`

构造一个以当前上下文为原型的新上下文实例，新实例拥有 `meta` 上的属性。

### ctx.intercept(name, config)

- **name:** `string` 服务名称
- **config:** `object` 配置拦截
- 返回值: `this`

为 `name` 服务添加一层配置拦截，返回新的上下文实例。

### ctx.isolate(name, label?)

- **name:** `string` 服务名称
- **label:** `symbol` 隔离域符号
- 返回值: `this`

创建一个针对 `name` 服务的隔离域，返回新的上下文实例。

<!-- ## 实例属性 {#instance-properties}

::: tip
通常来说你不需要直接访问这些属性，它们更多地是为框架开发者设计的。
:::

### ctx[Context.events]

### ctx[Context.intercept]

### ctx[Context.internal]

### ctx[Context.isolate]

### ctx[Context.store] -->

## 静态属性

<!-- 已经展示在 [实例属性](#instance-properties) 部分的符号不再重复列出。 -->

<!-- ### Context.effect -->

### Context.filter

- **类型:** `symbol`

任何对象如果拥有该属性，它的类型应当是 `(ctx: Context) => boolean`。

这个函数将用于过滤事件和其他功能的触发上下文。
