# Change: 渐进式用户体验改进

## Why

当前游戏存在以下体验问题：
1. **调试困难**: 玩家代码出错时，仅显示原始错误信息，无内部状态展示
2. **学习曲线陡峭**: 无引导教程，新玩家难以理解 API 和游戏机制
3. **错误提示不友好**: JavaScript 错误堆栈对初学者不友好

这些问题是新玩家流失的主要原因。通过渐进式改进，可在不破坏现有功能的前提下提升用户体验。

## What Changes

- **新增控制台面板**: 显示电梯状态、乘客信息、实时日志
- **新增交互式教程**: 引导新玩家逐步学习基本概念和 API
- **优化错误提示**: 友好的错误信息 + 可视化错误定位
- **新增示例代码库**: 内置常见算法示例（SCAN、LOOK 等）

## Impact

- Affected specs: `debugger`, `tutorial`, `error-handling`
- Affected code:
  - `index.html` - 新增面板 DOM
  - `app.js` - 控制台集成
  - `style.css` - 新样式
  - 新增 `tutorial.js` - 教程系统
  - 新增 `console-panel.js` - 控制台面板
