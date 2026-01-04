# Project Context

## Purpose
Elevator Saga 是一个电梯编程游戏，玩家通过编写 JavaScript 代码控制电梯的运行，目标是高效地运送乘客并完成指定的挑战目标。游戏旨在帮助玩家学习编程思维、算法优化和事件驱动编程。

## Tech Stack
- **语言**: 原生 JavaScript (ES5)，无构建工具链，直接浏览器运行
- **依赖库**:
  - jQuery 2.1.1 - DOM 操作
  - Lodash - 函数式工具
  - Riot.js - 事件系统 (riot.observable) 和模板渲染
  - CodeMirror - 代码编辑器
  - Jasmine - 单元测试
  - Font Awesome 4.1 - 图标
- **运行方式**: 单页应用，通过 `<script>` 标签顺序加载
- **无后端**: 所有状态存储在 localStorage

## Project Conventions

### Code Style
- 使用 ES5 语法 (`var`，无箭头函数)
- Lodash 使用 `_` 命名空间
- 偏好函数式编程风格 (`_.each`、`_.map`、`_.reduce`)
- 缩进：4 空格
- 行末分号：有

### Architecture Patterns
- **事件驱动架构**: 使用 `riot.observable` 实现发布/订阅模式
- **物理模拟**: 电梯移动、用户生成与行为模拟
- **用户代码注入**: 玩家代码通过 `eval` 注入，调用 `init()` 和 `update(dt)` 与游戏交互
- **Creator 模式**: `createWorldCreator()`、`createWorldController()` 等工厂函数

### Testing Strategy
- 使用 Jasmine 框架
- 测试文件: `test/tests.js`
- 运行方式: 浏览器打开 `test/index.html`

### Git Workflow
- 主分支: `master`
- 功能分支: `feature/xxx`
- 提交信息: 英文描述，简短扼要
- 当前本地分支: `zh_CN` (中文本地化分支)

## Domain Context

### 核心概念
- **Elevator (电梯)**: 具有载客量限制、目的队列、方向指示灯的物理对象
- **Floor (楼层)**: 乘客等待和生成的场所，有上下按钮
- **User (乘客)**: 具有体重、目标楼层、等待时间的实体
- **World (世界)**: 游戏状态的容器，包含所有电梯、楼层和用户

### 玩家 API
- `init(elevators, floors)` - 初始化时调用，用于设置事件监听器
- `update(dt, elevators, floors)` - 每帧调用，`dt` 为自上次调用的秒数
- 电梯对象提供: `goToFloor()`、`stop()`、`currentFloor()`、`loadFactor()` 等
- 楼层对象提供: `floorNum()`，支持 `up_button_pressed`、`down_button_pressed` 事件

### 挑战系统
- 18 个关卡，难度递进
- 胜利条件: 运送指定人数 + 时间限制 / 最大等待时间 / 移动次数限制

## Important Constraints
- **无构建工具**: 无法使用 npm 包或现代前端框架
- **浏览器兼容性**: 需支持主流浏览器（不兼容 ES6 模块）
- **本地化**: 部分界面已翻译为简体中文 (`zh_CN` 分支)
- **无后端服务**: 所有数据存储在 localStorage，无法实现排行榜等需要服务端的功能

## External Dependencies
- **字体**: Google Fonts (Oswald)
- **图标**: Font Awesome CDN
- **分析**: Google Analytics
- **无第三方 API**: 不依赖外部数据服务
