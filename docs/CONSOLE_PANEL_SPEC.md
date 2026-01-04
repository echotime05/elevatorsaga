# Elevator Saga 控制台面板 - 需求规格文档

> 本文档用于指导 AI 大模型实现 Elevator Saga 游戏的控制台面板功能。
> 文档包含：项目背景、技术架构、详细需求、设计规格。

---

## 一、项目背景

### 1.1 游戏简介

**Elevator Saga** 是一个电梯调度编程游戏，玩家通过编写 JavaScript 代码控制电梯，优化乘客运送效率，完成各种挑战目标。

- **核心玩法**：编写算法控制多部电梯，运送不断产生的乘客
- **挑战模式**：限时运送、特定条件达成、效率竞赛等
- **学习价值**：算法思维、并发控制、资源调度

### 1.2 当前状态

- **已有界面**：原版 statscontainer 显示基础统计（运送人数、经过时间、运送/秒、平均/最大等待时间、移动次数）
- **缺失功能**：缺乏电梯实时状态监控、算法调试辅助、事件日志追踪
- **改进目标**：添加功能强大、视觉效果出色的控制台面板

### 1.3 设计目标

```
┌─────────────────────────────────────────────────────────────────┐
│                        控制台设计目标                             │
├─────────────────────────────────────────────────────────────────┤
│  1. 实用价值：帮助玩家理解电梯运行状态，优化算法                    │
│  2. 调试能力：追踪事件、定位问题、监控指标                         │
│  3. 视觉效果：酷炫、科技感、流畅动画                               │
│  4. 用户体验：可定制、可拖拽、不干扰游戏                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## 二、技术架构

### 2.1 项目文件结构

```
elevatorsaga/
├── index.html              # 主入口（唯一入口）
├── app.js                  # 应用控制器
├── world.js                # 游戏世界核心
├── elevator.js             # 电梯对象
├── user.js                 # 乘客对象
├── floor.js                # 楼层对象
├── interfaces.js           # 电梯接口层（暴露给用户代码）
├── presenters.js           # 界面呈现
├── challenges.js           # 挑战配置
├── style.css               # 样式表
├── documentation.html      # API 文档
└── test/                   # 测试用例
    └── index.html          # 测试页面
```

### 2.2 核心数据流

```
用户代码 (user.js)
      │
      ▼
┌─────────────────┐
│  接口层         │ interfaces.js - 暴露给用户的 API
│  elevators[]    │ - goToFloor(), currentFloor(), loadFactor()
│  floors[]       │ - destinationQueue, pressed floors
└────────┬────────┘
         │ (调用)
         ▼
┌─────────────────┐
│  核心逻辑层     │ elevator.js / world.js
│  - 物理模拟     │ - 加速度、速度、位置计算
│  - 事件系统     │ - stop(), passing_floor(), idle 等
│  - 状态管理     │ - moving, destinationQueue, load
└────────┬────────┘
         │ (事件)
         ▼
┌─────────────────┐
│  呈现层         │ presenters.js / 动画
│  - 电梯动画     │ - 平滑移动、开关门
│  - 乘客动画     │ - 等待、进入、离开
│  - 统计数据     │ - statscontainer 更新
└─────────────────┘
```

### 2.3 关键 API 汇总

#### 电梯对象方法 (接口层暴露)

| 方法 | 返回值 | 功能说明 |
|-----|--------|---------|
| `currentFloor()` | number | 当前楼层号 (0-based) |
| `loadFactor()` | number | 负载因子 0.0-1.0 |
| `destinationDirection()` | string | `'up'` / `'down'` / `'stopped'` |
| `destinationQueue` | array | 目的楼层队列数组 |
| `goToFloor(floor)` | void | 添加目的楼层 |
| `stop()` | void | 立即停止 |
| `getPressedFloors()` | array | 已按下的楼层按钮 |
| `goingUpIndicator([val])` | bool/string | 获取/设置上行指示器 |
| `goingDownIndicator([val])` | bool/string | 获取/设置下行指示器 |

#### 世界对象属性

| 属性 | 类型 | 说明 |
|-----|------|------|
| `transportedCounter` | number | 已运送乘客总数 |
| `transportedPerSec` | number | 每秒运送人数 |
| `moveCount` | number | 电梯移动次数 |
| `elapsedTime` | number | 经过时间（秒） |
| `avgWaitTime` | number | 平均等待时间 |
| `maxWaitTime` | number | 最大等待时间 |
| `elevators` | array | 电梯对象数组（内部对象） |
| `floors` | array | 楼层对象数组 |
| `challengeEnded` | boolean | 挑战是否结束 |

#### 电梯事件 (可监听)

- `idle` - 电梯空闲
- `stopped_at_floor(floor)` - 停在某楼层
- `passing_floor(floor, direction)` - 经过某楼层
- `floor_button_pressed(floor)` - 电梯内按钮被按下

#### 楼层事件

- `up_button_pressed` - 上行按钮被按下
- `down_button_pressed` - 下行按钮被按下

### 2.4 事件系统

项目使用 **riot.observable** 实现事件系统：

```javascript
// 创建可观察对象
var obj = riot.observable({});

// 监听事件
obj.on('event_name', function handler(data) {
    console.log('Event:', data);
});

// 触发事件
obj.trigger('event_name', payload);
```

世界对象 (`window.world`) 继承此系统，可监听：
- `stats_changed` - 统计数据变化
- `new_user` - 新乘客生成
- `usercode_error` - 用户代码错误

---

## 三、功能需求规格

### 3.1 控制台定位

**设计原则**：控制台是**辅助工具**，不是主界面。

```
┌─────────────────────────────────────────────────────────────┐
│  控制台 vs 原版 statscontainer                               │
├───────────────────────┬─────────────────────────────────────┤
│      控制台面板        │         原版 statscontainer          │
├───────────────────────┼─────────────────────────────────────┤
│ • 电梯实时状态         │ • 运送人数                           │
│ • 目的队列可视化       │ • 经过时间                           │
│ • 事件日志追踪         │ • 运送/秒                            │
│ • 负载/容量监控        │ • 平均等待时间                        │
│ • 调试/算法分析        │ • 最大等待时间                        │
│                       │ • 移动次数                            │
├───────────────────────┴─────────────────────────────────────┤
│  关系：互补而非重复 - 控制台提供原版没有的信息                    │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 功能模块详细设计

#### 模块 A：电梯状态监控 (Elevator Status)

**目标**：实时显示每部电梯的运行状态

**显示内容**：

| 字段 | 数据来源 | 显示格式 | 示例 |
|-----|---------|---------|------|
| 电梯编号 | index+1 | 文本 | "电梯 1" |
| 当前楼层 | `currentFloor()` | 数字+方向指示 | "3 ↑" |
| 负载状态 | `loadFactor()` | 进度条/百分比 | "▓▓▓░░░ 60%" |
| 行驶方向 | `destinationDirection()` | 箭头图标 | ↑ ↓ ↕ |
| 目的队列 | `destinationQueue` | 逗号分隔 | [2, 4, 5] |
| 已按楼层 | `getPressedFloors()` | 列表 | 1, 3, 5 |

**UI 要求**：
- 每部电梯一行，显示简洁摘要
- 可展开查看详细信息
- 不同方向用不同颜色（↑ 绿色，↓ 红色，↕ 灰色）

#### 模块 B：全局统计增强 (Enhanced Stats)

**目标**：显示比原版更详细的统计信息

**新增指标**：

| 指标 | 计算方式 | 用途 |
|-----|---------|------|
| 电梯平均负载 | 所有电梯负载平均值 | 负载均衡分析 |
| 空闲电梯数 | destinationQueue 为空的电梯 | 资源浪费检测 |
| 等待乘客数 | 楼层上未上电梯的乘客 | 瓶颈识别 |
| 电梯效率 | 运送人数 / 移动次数 | 算法效率评估 |
| 当前时间 | elapsedTime | 游戏进度 |

**与原版的关系**：
- **不重复**原版已显示的指标
- 只显示原版没有的补充信息

#### 模块 C：事件日志系统 (Event Log)

**目标**：记录和追踪游戏事件

**日志类型**：

| 级别 | 颜色 | 事件示例 |
|-----|------|---------|
| INFO | 绿色 ✓ | 电梯停在 3 楼，乘客进入 |
| WARNING | 橙色 ⚠ | 电梯满载，跳过 2 楼 |
| ERROR | 红色 ✗ | 用户代码执行错误 |
| DEBUG | 蓝色 ℹ | 目的队列更新 [2,4] |

**功能要求**：
- 自动记录电梯事件
- 可按级别筛选
- 显示时间戳
- 自动滚动最新
- 条目数量上限（防内存溢出）

**事件列表**：
- `elevator_stopped` - 电梯停止
- `elevator_arrived` - 电梯到达
- `passenger_boarded` - 乘客进入
- `passenger_exited` - 乘客离开
- `floor_button_pressed` - 楼层按钮按下
- `queue_updated` - 目的队列更新

#### 模块 D：性能监控 (Performance)

**目标**：监控游戏运行性能

**指标**：
- 帧率 (FPS)
- 实体数量（电梯、乘客、楼层）
- 事件/秒 触发率

### 3.3 交互设计

#### 面板布局

```
┌─────────────────────────────────────────┐
│ ┌─ 控制台 [收起▲]                        │
│ ├─────────────────────────────────────┐ │
│ │ 🚇 电梯状态          [全部▼]          │ │
│ │ ┌─────────────────────────────────┐ │ │
│ │ │ 电梯 1: 3F ↑  ████░░ 60%       │ │ │
│ │ │ 目的: [2, 5]                   │ │ │
│ │ │ 已按: [1, 3]                   │ │ │
│ │ └─────────────────────────────────┘ │ │
│ │ ┌─────────────────────────────────┐ │ │
│ │ │ 电梯 2: 0F ↓  ██████░░ 80%       │ │ │
│ │ │ 目的: [4]                       │ │ │
│ │ └─────────────────────────────────┘ │ │
│ ├─────────────────────────────────────┐ │
│ │ 📊 统计                              │ │
│ │ 空闲电梯: 0/2    平均负载: 70%       │ │
│ │ 等待乘客: 5      效率: 2.3/人次      │ │
│ ├─────────────────────────────────────┐ │
│ │ 📋 日志 [INFO▼]    [清空]           │ │
│ │ [10:23:45] ✓ 电梯1停在3楼           │ │
│ │ [10:23:44] ✓ 乘客进入电梯1          │ │
│ │ [10:23:43] ⚠ 电梯2满载              │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

#### 交互功能

| 功能 | 操作方式 | 说明 |
|-----|---------|------|
| 收起/展开 | 点击头部 | 折叠整个面板 |
| 拖拽移动 | 拖拽头部 | 固定位置 |
| 筛选日志 | 下拉选择 | INFO/WARNING/ERROR |
| 清空日志 | 按钮点击 | 清除所有条目 |
| 复制内容 | 右键菜单 | 复制日志文本 |
| 暂停更新 | 右键菜单 | 暂停实时更新 |

### 3.4 视觉设计要求

#### 设计风格

**科技感/HUD 风格**：

| 元素 | 设计要求 |
|-----|---------|
| 背景 | 半透明深色 (rgba(20, 20, 30, 0.9)) |
| 边框 | 1px solid rgba(100, 200, 255, 0.3) |
| 字体 | 等宽字体 (Consolas, Monaco) |
| 主色 | 青色/绿色 (#00ffcc, #4CAF50) |
| 警告色 | 橙色 (#ff9800) |
| 错误色 | 红色 (#f44336) |
| 动画 | 平滑过渡 (0.2s ease) |

#### 状态颜色编码

```
方向指示：
  ↑ (上行)  →  绿色
  ↓ (下行)  →  红色/橙色
  ↕ (停止)  →  灰色

负载状态：
  0-40%    →  绿色 (空闲)
  40-70%   →  黄色 (正常)
  70-90%   →  橙色 (较忙)
  90-100%  →  红色 (满载)

日志级别：
  INFO     →  绿色
  WARNING  →  橙色
  ERROR    →  红色
  DEBUG    →  蓝色
```

#### 动画效果

- 面板收起/展开：平滑高度过渡
- 数据更新：数值滚动效果
- 新日志条目：淡入滑动效果
- 负载变化：平滑过渡的进度条

---

## 四、实现规格

### 4.1 文件结构

```
console-panel.js        # 主模块 (IIFE 模式)
console-panel.css       # 样式 (或合并到 style.css)
```

### 4.2 模块接口设计

```javascript
// 主模块结构
var ConsolePanel = (function() {
    // ========== 公开 API ==========
    return {
        init: function(options) {
            // 初始化面板
            // options: { position: 'right', width: 280 }
        },

        destroy: function() {
            // 销毁面板，清理事件监听
        },

        update: function() {
            // 手动触发更新
        },

        setUpdateInterval: function(ms) {
            // 设置自动更新间隔
        },

        pause: function() {
            // 暂停更新
        },

        resume: function() {
            // 恢复更新
        },

        clearLog: function() {
            // 清空日志
        },

        setLogLevel: function(level) {
            // 设置日志级别过滤
        }
    };
})();
```

### 4.3 核心数据结构

```javascript
// 电梯状态数据结构
{
    id: 1,                          // 电梯编号
    floor: 3,                       // 当前楼层
    floorExact: 3.45,               // 精确楼层（含小数）
    direction: 'up',                // 方向: 'up'/'down'/'stopped'
    loadFactor: 0.6,                // 负载因子 0-1
    loadPercent: 60,                // 负载百分比
    destinationQueue: [2, 4, 5],    // 目的队列
    pressedFloors: [1, 3, 5],       // 已按楼层
    isMoving: true,                 // 是否移动中
    capacity: 6,                    // 最大容量
    currentLoad: 3                  // 当前人数
}

// 日志条目数据结构
{
    timestamp: Date,               // 时间戳
    level: 'info' | 'warning' | 'error',  // 日志级别
    source: 'elevator' | 'floor' | 'system',  // 来源
    message: string,               // 日志消息
    data: object                   // 附加数据（可选）
}
```

### 4.4 更新机制

**定期更新模式**：

```javascript
// 使用 setInterval 进行定期更新
updateInterval = setInterval(function() {
    updateElevatorStates();
    updateStats();
    updateLogs();
}, 500);  // 每 500ms 更新一次

// 事件驱动更新（可选优化）
world.on('stats_changed', updateStats);
world.on('elevator_event', handleElevatorEvent);
```

**性能考虑**：
- 更新间隔不小于 200ms
- 日志条目限制在 100 条以内
- DOM 操作使用 DocumentFragment 批量更新

### 4.5 事件监听设计

```javascript
// 监听世界事件
world.on('stats_changed', onStatsChanged);
world.on('new_user', onNewUser);
world.on('usercode_error', onUserCodeError);

// 电梯事件监听（需要遍历电梯）
elevators.forEach(function(elevator) {
    elevator.on('stopped_at_floor', function(floor) {
        logEvent('info', 'elevator',
            '电梯' + this.id + '停在' + floor + '楼');
    });
    // ... 其他事件
});
```

### 4.6 CSS 样式规格

```css
/* 控制台面板容器 */
.console-panel {
    position: fixed;
    right: 10px;
    top: 80px;
    width: 280px;
    max-height: calc(100vh - 100px);
    background: rgba(20, 20, 30, 0.95);
    border: 1px solid rgba(100, 200, 255, 0.3);
    border-radius: 8px;
    z-index: 1000;
    font-family: 'Consolas', 'Monaco', monospace;
    font-size: 12px;
    color: #e0e0e0;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

/* 头部 */
.console-header {
    padding: 10px 12px;
    background: rgba(50, 50, 70, 0.9);
    border-bottom: 1px solid rgba(100, 200, 255, 0.2);
    cursor: move;  /* 指示可拖拽 */
    display: flex;
    justify-content: space-between;
    align-items: center;
}

/* 内容区域 */
.console-content {
    max-height: 500px;
    overflow-y: auto;
    padding: 8px;
}

/* 电梯状态项 */
.elevator-item {
    padding: 8px;
    margin-bottom: 8px;
    background: rgba(40, 40, 60, 0.8);
    border-radius: 4px;
    border-left: 3px solid #4CAF50;
}

/* 负载进度条 */
.load-bar {
    height: 4px;
    background: #333;
    border-radius: 2px;
    overflow: hidden;
}
.load-bar-fill {
    height: 100%;
    background: linear-gradient(90deg, #4CAF50, #8BC34A);
    transition: width 0.3s ease;
}

/* 日志条目 */
.log-entry {
    padding: 4px 0;
    border-bottom: 1px solid rgba(255,255,255,0.1);
    font-size: 11px;
    animation: fadeIn 0.2s ease;
}
.log-entry.info    { border-left: 2px solid #4CAF50; }
.log-entry.warning { border-left: 2px solid #FF9800; }
.log-entry.error   { border-left: 2px solid #f44336; }

/* 动画 */
@keyframes fadeIn {
    from { opacity: 0; transform: translateX(-10px); }
    to { opacity: 1; transform: translateX(0); }
}
```

---

## 五、开发路线图

### 阶段 1：基础框架

1. 创建 `console-panel.js` 模块
2. 实现面板 DOM 结构创建
3. 实现基本样式
4. 实现收起/展开功能

### 阶段 2：电梯状态显示

1. 获取电梯数据 API
2. 实现电梯状态更新逻辑
3. 实现负载进度条
4. 实现方向指示器

### 阶段 3：日志系统

1. 设计日志数据结构
2. 实现事件监听
3. 实现日志渲染
4. 实现筛选和清空功能

### 阶段 4：增强功能

1. 实现拖拽功能
2. 实现自动更新
3. 添加性能监控
4. 添加动画效果

### 阶段 5：优化和完善

1. 性能优化
2. 错误处理
3. 响应式适配
4. 代码重构和文档

---

## 六、注意事项

### 6.1 性能要求

- 更新间隔 ≥ 200ms
- 日志条目 ≤ 100 条
- 避免频繁 DOM 操作
- 使用 DocumentFragment 批量更新

### 6.2 兼容性

- 兼容主流浏览器（Chrome, Firefox, Safari, Edge）
- 不依赖额外第三方库（使用原生 JS）
- 兼容riot.js事件系统

### 6.3 代码规范

- 使用 IIFE 模式避免全局污染
- 所有 DOM 操作添加空值检查
- 事件监听在 destroy 时正确清理
- 添加详细注释

### 6.4 测试建议

- 测试面板创建和销毁
- 测试收起/展开功能
- 测试数据更新正确性
- 测试拖拽功能
- 测试日志筛选功能

---

## 七、参考资源

### 相关文件

- `world.js` - 世界对象实现
- `elevator.js` - 电梯对象实现
- `interfaces.js` - 接口层定义
- `presenters.js` - 界面呈现参考
- `style.css` - 现有样式参考

### 外部参考

- Riot.js Observable: https://riot.js.org/api/observable/
- 游戏在线地址: https://play.elevatorsaga.com/

---

## 八、附录：快速参考

### 电梯接口速查

```javascript
// 获取电梯状态
elevator.currentFloor()      // 当前楼层
elevator.loadFactor()        // 负载 (0-1)
elevator.destinationDirection() // 'up'/'down'/'stopped'
elevator.destinationQueue    // 目的队列数组
elevator.getPressedFloors()  // 已按楼层

// 控制电梯
elevator.goToFloor(floor)    // 添加目的
elevator.stop()              // 停止
```

### 世界对象速查

```javascript
// 世界属性
world.transportedCounter     // 运送人数
world.transportedPerSec      // 运送/秒
world.moveCount              // 移动次数
world.elapsedTime            // 经过时间
world.avgWaitTime            // 平均等待
world.maxWaitTime            // 最大等待
world.elevators              // 电梯数组
world.floors                 // 楼层数组

// 事件
world.on('stats_changed', fn)
world.on('new_user', fn)
world.on('usercode_error', fn)
```

---

> 文档版本：1.0
> 创建日期：2026-01-04
> 适用场景：AI 大模型实现 Elevator Saga 控制台面板
