# API 参考

## 核心 API

核心 API 可以直接通过 `cordis` 引入。

- [上下文 (Context)](./core/context.md)
- [作用域 (EffectScope)](./core/effect-scope.md)
- [事件 (Events)](./core/events.md)
- [反射 (Reflect)](./core/reflect.md)
- [插件 (Registry)](./core/registry.md)
- [服务 (Service)](./core/service.md)

## 标准库

标准库由一组官方维护的服务类插件组成。

在使用对应的 API 前，你需要确保你的插件 `inject` 了对应的服务。

- [网络请求 (HTTP)](./std/http.md)
- [加载器 (Loader)](./std/loader.md)
- [输出日志 (Logger)](./std/logger.md)
- [服务器 (Server)](./std/server.md)
- [计时器 (Timer)](./std/timer.md)
