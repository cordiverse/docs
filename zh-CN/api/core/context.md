# 上下文 (Context)

## 服务与混入

Cordis 基于组合式 API 设计，绝大部分上下文属性和方法都挂载在服务上。以下的属性和方法由内置服务或标准库提供。你可以想使用实例属性和方法一样使用它们。这些 API 的具体用法在对应的文档页面中有详细介绍，你可以点击对应的链接前往查看。

- [`ctx.bail`](./events.md#ctx-bail)
- [`ctx.debounce`](../std/timer.md#ctx-debounce)
- [`ctx.emit`](./events.md#ctx-emit)
- [`ctx.events`](../events.md)
- [`ctx.http`](../std/http.md)
- [`ctx.interval`](../std/timer.md#ctx-interval)
- [`ctx.inject`](./registry.md#ctx-inject)
- [`ctx.loader`](../std/loader.md)
- [`ctx.logger`](../std/logger.md)
- [`ctx.on`](./events.md#ctx-on)
- [`ctx.parallel`](./events.md#ctx-parallel)
- [`ctx.plugin`](./registry.md#ctx-plugin)
- [`ctx.registry`](../registry.md)
- [`ctx.scope`](./scope.md)
- [`ctx.serial`](./events.md#ctx-serial)
- [`ctx.server`](../std/server.md)
- [`ctx.timeout`](../std/timer.md#ctx-timeout)
- [`ctx.timer`](../std/timer.md)
- [`ctx.throttle`](../std/timer.md#ctx-throttle)
- [`ctx.waterfall`](./events.md#ctx-waterfall)

## 实例方法

### ctx.extend(meta)

### ctx.intercept(meta)

### ctx.isolate(meta)
