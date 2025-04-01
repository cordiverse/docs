# 认识插件

我们对 Cordis 的介绍从插件开始。

还记得我们在 [起步](../starter/workspace.md) 中创建的第一个插件吗？让我们回顾一下它的内容：

```ts twoslash {8}
import { Context } from 'cordis'

export const name = 'example'

export interface Config {}

export function apply(ctx: Context, config: Config) {
  ctx.logger.success('Hello World')
}
```

接下来，我们将介绍这个文件每一部分的含义。

## 插件的基本形式

一个插件需要是以下三种基本形式之一：

1. 一个接受两个参数的函数，第一个参数是所在的上下文，第二个参数是传入的配置；
2. 一个接受两个参数的类，第一个参数是所在的上下文，第二个参数是传入的配置；
3. 一个对象，其中的 `apply` 方法是第一种形式中所说的函数。

<!-- **上下文 (Context)** 通常简写成 `ctx`。 -->

可以使用 `ctx.plugin()` 来加载插件。这相当于将 `ctx` 传入插件的函数或类中。因此，下面的四种写法是基本等价的：

```ts twoslash
import { Context } from 'cordis'
declare module 'cordis' {
  interface Events {
    'custom-event'(): void
  }
}
declare const ctx: Context
declare const callback: () => void
// ---cut---
// 直接对 ctx 进行操作
ctx.logger.success('Hello World')

// 使用函数形式的插件
ctx.plugin(ctx => ctx.logger.success('Hello World'))

// 使用对象形式的插件
ctx.plugin({
  apply: ctx => ctx.logger.success('Hello World'),
})

// 使用类形式的插件
ctx.plugin(class {
  constructor(ctx: Context) {
    ctx.logger.success('Hello World')
  }
})
```

<!-- 看起来插件似乎只是将函数调用换了一种写法，但这种写法能够帮助我们将多个逻辑组合在一起并模块化，同时可以在插件内部对所需的选项进行初始化，这些都能极大地提高了代码的可维护性。 -->

## 模块化的插件

插件化最大的好处就是可以把不同的功能写在不同的模块中。此时插件将作为模块的导出，它可以是 [默认导出](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import#导入默认值) 或 [导出整体](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import#导入整个模块的内容)。

对于对象形式的插件，你还可以额外提供一个 `name` 属性作为插件的名称。对于函数和类形式的插件来说，插件名称便是函数名或类名。具名插件有助于更好地描述插件的功能，并被用于插件关系可视化中，实际上不会影响任何运行时的行为。

```ts twoslash title=foo.ts
// 整体导出对象形式的插件
import { Context } from 'cordis'
export interface Config {}
export const name = 'Foo'
export function apply(ctx: Context, config?: Config) {}
```

```ts twoslash title=bar.ts
// 默认导出类形式的插件
import { Context } from 'cordis'
class Bar {
  constructor(ctx: Context, config?: Bar.Config) {}
}
namespace Bar {
  export interface Config {}
}
export default Bar
```

::: tip
上述两种写法中，默认导出的优先级更高。只要插件模块提供了默认导出，Cordis 加载器就只会加载默认导出，而非导出整体。在开发中请务必注意这一点。
:::

## 嵌套的插件

Cordis 的插件也是可以嵌套的。你可以将你编写的插件解耦成多个独立的子模块，再将调用这些子模块的一个新插件作为入口模块，就像这样：

```ts title=index.ts twoslash
// @filename: foo.ts
import { Context } from 'cordis'
export declare interface Config {}
export declare function apply(ctx: Context, config?: Config): void

// @filename: bar.ts
import { Context } from 'cordis'
declare class Bar {
  constructor(ctx: Context, config?: Bar.Config)
}
declare namespace Bar {
  export interface Config {}
}
export default Bar

// @filename: index.ts
// ---cut---
// 入口文件，从上述模块分别加载插件
import { Context } from 'cordis'
import * as Foo from './foo'
import Bar from './bar'

export function apply(ctx: Context) {
  ctx.plugin(Foo)
  ctx.plugin(Bar)
}
```

这样当你加载上述模块时，就相当于同时加载了 `foo` 和 `bar` 两个模块。这样的做法不仅能够减轻心智负担，解耦出的模块还享受独立的热重载，你可以在不影响一个模块运行的情况下修改另一个的代码！

当你在开发较为复杂的功能时，可以将插件分解成多个独立的子插件，并在入口文件中依次加载这些子插件。许多大型插件都采用了这种写法。

## 在配置文件中加载

在配置文件中，你可以使用插件的 npm 包名 (也就是 `package.json` 中的 `name` 字段) 来添加插件。打开 `cordis.yml`，并在底部加入一行：

```yaml title=cordis.yml
- name: cordis-plugin-example
```

## 进阶：实现一个 `sleep`

```ts twoslash
import { Context } from 'cordis'
import type {} from '@cordisjs/plugin-timer'

// ---cut---
function sleep(ctx: Context, delay: number) {
  const { promise, resolve, reject } = Promise.withResolvers<void>()
  const dispose = ctx.effect(function* () {
    yield ctx.setTimeout(resolve, delay)
    yield () => reject(new Error('effect is disposed'))
  }, 'sleep()')
  return promise.finally(dispose)
}
```
