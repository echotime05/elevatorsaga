/**
 * Tutorial System - 交互式教程系统
 * 非模态侧边栏形式，可边看教程边写代码
 */

var Tutorial = (function() {

    var currentStepIndex = 0;
    var isRunning = false;
    var panel = null;

    // 教程步骤定义
    var tutorialSteps = [
        {
            id: 'intro',
            title: '欢迎来到电梯编程游戏！',
            content: '在这个游戏中，你需要编写 JavaScript 代码来控制电梯运送乘客。让我来教你如何开始。',
            instruction: '点击"下一步"开始学习',
            validate: null
        },
        {
            id: 'first-move',
            title: '第一步：让电梯移动',
            content: '每部电梯都有一个 `goToFloor(floorNum)` 方法，可以让它移动到指定楼层。',
            instruction: '在右侧代码编辑器中，添加代码让电梯去 1 层',
            codeExample: `elevator.goToFloor(1);`,
            validate: function() {
                var code = getUserCode();
                return code && code.indexOf('goToFloor(1)') !== -1;
            }
        },
        {
            id: 'idle-event',
            title: '第二步：响应空闲事件',
            content: '当电梯没有更多目的地时会触发 "idle" 事件。你可以监听这个事件来决定电梯下一步做什么。',
            instruction: '使用 `elevator.on("idle", function() {...})` 来监听空闲事件',
            codeExample: `elevator.on("idle", function() {
    elevator.goToFloor(0);
});`,
            validate: function() {
                var code = getUserCode();
                return code && code.indexOf('on("idle"') !== -1;
            }
        },
        {
            id: 'floor-buttons',
            title: '第三步：响应楼层按钮',
            content: '当乘客按下楼层按钮时，会触发 "up_button_pressed" 或 "down_button_pressed" 事件。',
            instruction: '为楼层按钮添加事件处理',
            codeExample: `floors.forEach(function(floor) {
    floor.on("up_button_pressed", function() {
        elevator.goToFloor(floor.level);
    });
});`,
            validate: function() {
                var code = getUserCode();
                return code && code.indexOf('up_button_pressed') !== -1;
            }
        },
        {
            id: 'destination-queue',
            title: '第四步：使用目的队列',
            content: '电梯的目的队列决定了它将要停靠的楼层。你可以多次调用 `goToFloor()` 来添加多个目的地。',
            instruction: '在 idle 事件中添加多个目的地',
            codeExample: `elevator.on("idle", function() {
    elevator.goToFloor(0);
    elevator.goToFloor(2);
    elevator.goToFloor(4);
});`,
            validate: function() {
                var code = getUserCode();
                var matches = code.match(/goToFloor/g);
                return matches && matches.length >= 2;
            }
        },
        {
            id: 'load-factor',
            title: '第五步：了解负载因子',
            content: '`loadFactor()` 返回 0-1 之间的值，表示电梯的负载情况。0 表示空载，1 表示满载。',
            instruction: '使用 loadFactor() 来避免超载',
            codeExample: `// 根据负载决定是否继续接乘客
if (elevator.loadFactor() < 0.7) {
    // 继续接乘客
}`,
            validate: function() {
                var code = getUserCode();
                return code && code.indexOf('loadFactor') !== -1;
            }
        },
        {
            id: 'complete',
            title: '教程完成！',
            content: '恭喜你完成了基础教程！现在你可以尝试挑战关卡，或查看更多示例代码。',
            instruction: '点击"完成"关闭教程',
            validate: null
        }
    ];

    // 初始化教程系统
    function init() {
        console.log('Tutorial.init() called');
        createPanel();
        addTutorialButton();
        console.log('Tutorial panel created:', panel);
    }

    // 创建教程面板（非模态侧边栏）
    function createPanel() {
        panel = document.createElement('div');
        panel.className = 'tutorial-panel';
        panel.innerHTML = `
            <div class="tutorial-header">
                <span class="tutorial-title"><i class="fa fa-graduation-cap"></i> 教程</span>
                <button class="tutorial-close" onclick="Tutorial.hide()">&times;</button>
            </div>
            <div class="tutorial-body">
                <div class="tutorial-progress-bar">
                    <div class="tutorial-progress-fill" id="tutorialProgress"></div>
                </div>
                <div class="tutorial-content" id="tutorialContent"></div>
            </div>
            <div class="tutorial-footer">
                <button class="tutorial-prev" onclick="Tutorial.prevStep()" disabled>上一步</button>
                <span class="tutorial-step-info" id="tutorialStepInfo"></span>
                <button class="tutorial-next" onclick="Tutorial.nextStep()">下一步</button>
            </div>
        `;
        panel.style.display = 'none';
        document.body.appendChild(panel);
    }

    // 添加教程按钮到页面
    function addTutorialButton() {
        var header = document.querySelector('.header');
        if (!header) return;

        var btn = document.createElement('button');
        btn.className = 'tutorial-btn';
        btn.innerHTML = '<i class="fa fa-graduation-cap"></i> 教程';
        btn.onclick = function() {
            if (isRunning) {
                hide();
            } else {
                start();
            }
        };

        // 在示例代码按钮后插入
        var examplesBtn = header.querySelector('.examples-btn');
        if (examplesBtn) {
            examplesBtn.parentNode.insertBefore(btn, examplesBtn.nextSibling);
        } else {
            header.appendChild(btn);
        }
    }

    // 开始教程
    function start() {
        isRunning = true;
        currentStepIndex = 0;
        panel.style.display = 'block';
        showStep(0);

        if (window.app) {
            window.app.trigger('tutorial_started');
        }
    }

    // 隐藏教程
    function hide() {
        isRunning = false;
        panel.style.display = 'none';

        if (window.app) {
            window.app.trigger('tutorial_stopped');
        }
    }

    // 显示指定步骤
    function showStep(index) {
        if (index < 0 || index >= tutorialSteps.length) return;

        currentStepIndex = index;
        var step = tutorialSteps[index];

        // 更新进度条
        var progress = ((index + 1) / tutorialSteps.length) * 100;
        document.getElementById('tutorialProgress').style.width = progress + '%';

        // 更新内容
        var contentHtml = '<h3 class="tutorial-step-title">' + step.title + '</h3>';
        contentHtml += '<p class="tutorial-step-content">' + step.content + '</p>';
        contentHtml += '<div class="tutorial-step-instruction"><i class="fa fa-lightbulb-o"></i> ' + step.instruction + '</div>';

        if (step.codeExample) {
            contentHtml += '<div class="tutorial-code-block"><pre><code>' + escapeHtml(step.codeExample) + '</code></pre></div>';
        }

        document.getElementById('tutorialContent').innerHTML = contentHtml;

        // 更新按钮状态
        document.querySelector('.tutorial-prev').disabled = index === 0;
        document.querySelector('.tutorial-next').textContent =
            index === tutorialSteps.length - 1 ? '完成' : '下一步';
        document.getElementById('tutorialStepInfo').textContent =
            (index + 1) + ' / ' + tutorialSteps.length;

        if (window.app) {
            window.app.trigger('tutorial_step_changed', index, step);
        }
    }

    // 上一步
    function prevStep() {
        showStep(currentStepIndex - 1);
    }

    // 下一步
    function nextStep() {
        var step = tutorialSteps[currentStepIndex];

        // 验证当前步骤
        if (step.validate && !step.validate()) {
            alert('请先完成当前步骤的指示！');
            return;
        }

        if (currentStepIndex >= tutorialSteps.length - 1) {
            hide();
            return;
        }

        showStep(currentStepIndex + 1);
    }

    // 获取用户代码
    function getUserCode() {
        if (window.editor) {
            return window.editor.getCode();
        }
        var codeArea = document.getElementById('code');
        return codeArea ? codeArea.value : '';
    }

    // HTML 转义
    function escapeHtml(text) {
        var div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // 销毁面板（用于测试清理）
    function destroy() {
        if (panel && panel.parentNode) {
            panel.parentNode.removeChild(panel);
        }
        panel = null;
        isRunning = false;
    }

    // 暴露公共 API
    return {
        init: init,
        destroy: destroy,
        start: start,
        hide: hide,
        showStep: showStep,
        nextStep: nextStep,
        prevStep: prevStep,
        isRunning: function() { return isRunning; },
        getCurrentStep: function() { return currentStepIndex; },
        getSteps: function() { return tutorialSteps; }
    };

})();
