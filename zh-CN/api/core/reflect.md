# 反射 (Reflect)

## 实例方法

### ctx.get(name)

- **name:** `string` 服务名称
- **返回值:** `any` 服务实例

跳过检查获取特定服务。

### ctx.set(name, value) <badge type="warning">实验性</badge>

- **name:** `string` 服务名称
- **value:** `any` 服务实例

跳过检查设置特定服务。

### ctx.provide(name) <badge type="warning">实验性</badge>

- **name:** `string` 服务名称

声明当前上下文提供的服务。

<!-- ### ctx.mixin(name, mixin) <badge type="warning">实验性</badge>

- **name:** `string` 服务名称
- **mixin:** `string[] | object` 混入对象
- **返回值:** `() => void` 回收副作用

将服务上的属性或方法混入到上下文或其他服务中。 -->
