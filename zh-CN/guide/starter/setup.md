# 环境搭建

本节将介绍推荐的开发环境搭建流程。如果某些软件已经安装完成，可以跳过对应的步骤。

## 安装 Node.js

::: danger TODO
虽然文档尚未完成，但看到这里的你一定知道该怎么做。
:::

## 创建模板项目

打开命令行，并进入你想要创建 Cordis 项目的目录。

::: tip
这个目录不宜过长，且路径中请避免出现中文或者空格。推荐的目录如下：

- Windows：`C:\dev` 或者 `D:\dev` (不要直接在盘根创建项目，确保至少建一层目录)
- 其他操作系统：`~/dev`
:::

输入以下命令以创建 Cordis 模板项目：

::: tabs code
```yarn
yarn create cordis
```
```npm
npm init cordis
```
```pnpm
pnpm init cordis
```
:::
