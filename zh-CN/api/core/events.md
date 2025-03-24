# 事件 (Events)

## 内置事件

### 'internal/plugin'(scope)

- **触发方式:** `emit`
- **scope:** [`EffectScope`](./scope.md) 插件作用域

插件被加载或卸载时触发。

### 'internal/error'(format, ...params)

- **触发方式:** `emit`
- **this:** [`Context`](./context.md) 上下文实例
- **format:** `string` 格式化字符串
- **params:** `any[]` 格式化参数

出现错误时触发。

### 'internal/warning'(format, ...params)

- **触发方式:** `emit`
- **this:** [`Context`](./context.md) 上下文实例
- **format:** `string` 格式化字符串
- **params:** `any[]` 格式化参数

出现警告时触发。

### 'internal/update'(scope, config)

- **触发方式:** `bail`
- **scope:** [`EffectScope`](./scope.md) 插件作用域
- **config:** `any` 新的插件配置
- **返回值:** `boolean`

插件配置更新时触发。返回 `true` 表示不需要重启插件。

### 'internal/dispatch'(mode, name, args, thisArg?)

- **触发方式:** `emit`
- **mode:** `DispatchMode` 触发方式
- **name:** `string` 事件名称
- **args:** `any[]` 事件参数
- **thisArg:** `any` 事件的 `this` 参数

任意非内置事件触发时触发。

```ts
type DispatchMode = 'emit' | 'bail' | 'parallel' | 'serial' | 'waterfall'
```
