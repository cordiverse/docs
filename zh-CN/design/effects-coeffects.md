# 作用与余作用

## 作用 (Effects)

Effects 是程序中对系统状态或外部环境产生影响的操作，如 I/O、异常、状态修改等。

- 单子作用 (Monadic Effects)
  - 单子 (monad) 是一种 type class，它提供了 `return` 和 `bind` 两个基本操作。
  - 通过引入单子，可以实现以纯函数式的方式处理带有副作用的计算。(Eugenio 1991, Philip 1992)
  - 实现单子作用的语言：大多数函数式编程语言，Rust 等。

- 代数作用 (Algebraic Effects)
  - 允许在函数中“抛出”一个 effect，并在调用栈的某个更高层次上“捕获”并处理这个 effect。
  - 类似于异常处理，但它更加通用，可以用于处理各种副作用。
  - 实现代数作用的语言：Koka，Eff，OCaml 等。(Oleg K. 2018) (Satoru K. 2020)

<!--
- 异常处理：使用 Either Monad 或 Try Monad 来处理异常。
- 异步操作：使用 Future 或 Promise Monad 来处理异步计算。
- 状态管理：使用 State Monad 来管理可变状态。
- I/O 操作：使用 IO Monad 来处理输入输出操作。
-->

## 余作用 (Coeffects)

Coeffects 是程序在执行时依赖的上下文信息，如输入数据、环境变量或外部状态。

- Coeffects 是 effects 的对偶 (dual) 概念，通常通过余单子 (comonad) 的方式建模。
  - Tomas 2013, 2014, Alois 2014

- 一些 coeffects 理论将带有资源的上下文建模为 grade algebra (带最大元的有序半环)。
  - 加法：并行；0 元：无资源；
  - 乘法：串行；1 元：单位资源；
  - 序：资源约束；最大元：无限资源；
  - Flavien 2015, Macro 2016, Ugo 2022

## 现有理论的不足之处

- 更多的是静态和语言层面的实现，无法在运行时追踪副作用。
  - 仍然没有实现时间/空间可组合性。
- 更多面向短时运行程序 (ephemeral programs)，而非长时运行程序 (perpetual programs)。
  - 长时运行程序更希望以一种安全的语义持续运行，而不是在遇到不满足类型检查时直接崩溃。
