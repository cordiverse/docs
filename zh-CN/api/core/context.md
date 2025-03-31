# 上下文 (Context)

## 服务与混入

Cordis 基于组合式 API 设计，绝大部分上下文属性和方法都挂载在服务上。下面列出了内置服务或标准库提供的属性和方法。你可以像使用实例属性和方法一样使用它们。这些 API 的具体用法在对应的文档页面中有详细介绍，你可以点击对应的链接前往查看。

- [`ctx.bail`](./events.md#ctx-bail)
- [`ctx.debounce`](../std/timer.md#ctx-debounce)
- [`ctx.effect`](./effect-scope.md#scope-effect)
- [`ctx.emit`](./events.md#ctx-emit)
- [`ctx.events`](./events.md)
- [`ctx.extend`](#ctx-extend)
- [`ctx.get`](./reflect.md#ctx-get)
- [`ctx.http`](../std/http.md)
- [`ctx.interval`](../std/timer.md#ctx-interval)
- [`ctx.inject`](./registry.md#ctx-inject)
- [`ctx.intercept`](#ctx-intercept)
- [`ctx.isolate`](#ctx-isolate)
- [`ctx.loader`](../std/loader.md)
- [`ctx.logger`](../std/logger.md)
  <!-- - [`ctx.mixin`](./reflect.md#ctx-mixin) -->
- [`ctx.on`](./events.md#ctx-on)
- [`ctx.parallel`](./events.md#ctx-parallel)
- [`ctx.plugin`](./registry.md#ctx-plugin)
- [`ctx.provide`](./reflect.md#ctx-provide)
- [`ctx.reflect`](./reflect.md)
- [`ctx.registry`](./registry.md)
- [`ctx.scope`](#ctx-scope)
- [`ctx.serial`](./events.md#ctx-serial)
- [`ctx.server`](../std/server.md)
- [`ctx.set`](./reflect.md#ctx-set)
- [`ctx.timeout`](../std/timer.md#ctx-timeout)
- [`ctx.timer`](../std/timer.md)
- [`ctx.throttle`](../std/timer.md#ctx-throttle)
- [`ctx.waterfall`](./events.md#ctx-waterfall)

## 实例属性

### ctx.scope

- **类型:** [`EffectScope`](./effect-scope.md)

当前上下文的作用域。

## 实例方法

### ctx.extend(meta)

- **meta:** `object`
- **返回值:** `this`

构造一个以当前上下文为原型的新上下文实例，新实例拥有 `meta` 上的属性。

### ctx.intercept(name, config) <badge type="warning">实验性</badge>

- **name:** `string` 服务名称
- **config:** `object` 配置拦截
- **返回值:** `this`

为 `name` 服务添加一层配置拦截。返回新的上下文实例。

### ctx.isolate(name, label?)

- **name:** `string` 服务名称
- **label:** `symbol` 隔离域符号
- **返回值:** `this`

创建一个针对 `name` 服务的隔离域。返回新的上下文实例。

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
