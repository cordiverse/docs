# 服务器 (Server)

::: tip
提供此服务的插件：@cordisjs/plugin-server。
:::

## 配置拦截

### config.path

- **类型:** `string`
- **默认值:** `''`

所有路由的公共前缀。

## 实例方法

### ctx.server[method](path, middleware)

- **method:** `string` 请求方法，如 `get`, `post` 等
- **middleware:** `Middleware` 中间件
- 返回值: [`Route`](#route)

定义 HTTP 路由。

### ctx.server.ws(path, handler)

- **path:** `string` 路由
- **handler:** `WsHandler` 回调函数
- 返回值: [`Route`](#route)

定义 WebSocket 路由。其中 `handler` 类型如下：

```ts
type WsHandler = (req: Request, accept: () => Promise<WebSocket>) => Awaitable<void>
```

对于给定的 WebSocket 请求，所有匹配该请求的路由都会调用 `handler` 函数。如果任何一个 `handler` 内调用了 `accept`，则会创建 WebSocket 连接。如果没有任何 `accept` 被调用，请求将被拒绝。下面是一个简单的示例：

```ts
ctx.server.ws('/ws', async (req, accept) => {
  if (!validate(req)) return
  const socket = await accept()
  socket.addEventListener('message', (data) => {
    console.log('received:', data)
  })
})
```

## 类：Request {#request}

### req.params

- **类型:** `Record<string, string> | RegExpExecArray`

路由匹配结果。如果路由是字符串，则是一个包含所有路由参数的对象；如果是正则表达式，则是一个 `RegExpExecArray`。仅在路由中间件中有效。

## 类：Response {#response}

## 类：Route {#route}

### route.check(req)

- **req:** [`Request`](#request) 请求对象
- 返回值: `Record<string, string> | RegExpExecArray`

检查请求是否匹配当前路由。

如果匹配，返回要附加到 [`req.params`](#req-params) 上的数据；否则返回 `undefined`。

### route.dispose()

回收副作用。
