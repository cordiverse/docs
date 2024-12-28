# 可逆作用 (Revertible Effects)

可逆作用 (Revertible Effects) 实现了时间可组合性 (Temporal Compisibility)。

- 在单子作用 monadic effects 的基础上，增加对可逆性的约束。
- 提供了一种面向长时运行程序的作用系统，可以确保程序在插件粒度上回到任意状态。

## 副作用的封装

现实中的程序往往要与各种各样的副作用打交道。

$$
f_\text{impure}: \text{X}\to\text{Y}
$$

假设它含有副作用，我们把所有可能的副作用用类型 $\mathcal{C}$ 封装起来，则该函数可以被转化为：

$$
f: \mathcal{C}\times\text{X}\to\mathcal{C}\times\text{Y}
$$

对于长时运行程序，我们忽略 $f$ 本身的入参和出参，于是 $f$ 就属于函数空间 $\mathfrak{F}=\mathcal{C}\to\mathcal{C}$。

其中的任何一个函数 $f: \mathcal{C}\to\mathcal{C}$ 都是 $\mathcal{C}$ 到自身的变换，不难看出它们在组合 $\circ$ 下构成幺半群：

1. 封闭性：$f\circ g$ 也是 $\mathcal{C}$ 到自身的变换。
2. 结合律：$(f\circ g)\circ h=f\circ (g\circ h)$。
3. 单位元：存在 $\text{id}$，使得 $f\circ\text{id}=\text{id}\circ f=f$。

我们还希望 $f$ 的副作用是可以回收的。换言之，如果额外要求 $f$ 存在逆元 $f^{-1}$，此时 $\mathfrak{F}$ 就构成一个群。

## 副作用都可逆吗？

什么样的函数才有副作用？

- 打开一个文件 → 占用此文件 → 关闭文件
- 创建子进程 → 占用此进程号 → 杀死进程
- 监听端口 → 占用此端口 → 取消监听端口
- 添加回调函数 → 占用特定场景 → 删除回调函数
- 分配内存空间 → 占用内存 → 回收内存空间

副作用就是对资源的占用。

计算机内的资源设计出来就是可以重复使用的，所以这些副作用一定是可逆的。

## 追踪和回收副作用

通过 $\text{effect}$ 和 $\text{restore}$ 追踪和回收逆函数。

定义 $\text{effect}$ 函子：

$$
\begin{array}{}
\text{effect}&:&
\left(\mathcal{C}\to\mathcal{C}\right)&\to&
\mathcal{C}\times\left(\mathcal{C}\to\mathcal{C}\right)&\to&
\mathcal{C}\times\left(\mathcal{C}\to\mathcal{C}\right)\\
\text{effect}&=&f&\mapsto&\left(c, h\right)&\mapsto&\left(f(c), h\circ f^{-1}\right)
\end{array}
$$

可以证明 $\text{effect}$ 是一个 $\mathcal{C}\to\mathcal{C}$ 到 $\mathcal{C}\times\left(\mathcal{C}\to\mathcal{C}\right)\to\mathcal{C}\times\left(\mathcal{C}\to\mathcal{C}\right)$ 的同态：

$$
\begin{aligned}
\text{effect}\ (f\circ g) \left(c, h\right)
&=\left((f\circ g)(c), h\circ (f\circ g)^{-1}\right)\\
&=\left(f(g(c)), h\circ g^{-1}\circ f^{-1}\right)\\
&=\left(\text{effect}\ f\right)\left(g(c), h\circ g^{-1}\right)\\
&=\left(\text{effect}\ f\right)\circ\left(\text{effect}\ g\right) \left(c, h\right)
\end{aligned}
$$

定义 $\text{restore}$ 函子：

$$
\begin{array}{}
\text{restore}&:&
\mathcal{C}\times\left(\mathcal{C}\to\mathcal{C}\right)&\to&
\mathcal{C}\times\left(\mathcal{C}\to\mathcal{C}\right)\\
\text{restore}&=&\left(c, h\right)&\mapsto&\left(h(c),\text{id}\right)
\end{array}
$$

$\text{effect}$ 和 $\text{restore}$ 是一对逆操作，作用是将副作用从函数的返回值中分离出来，从而实现副作用的回收。
