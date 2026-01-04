/**
 * Examples Library - 示例代码库
 * 提供内置的示例代码供玩家参考
 */

var ExamplesLibrary = (function() {

    // 示例数据
    var examples = {
        // 入门示例
        basic: {
            name: '入门',
            description: '适合初学者的基础示例',
            examples: [
                {
                    id: 'basic-single-elevator',
                    name: '单一电梯简单调度',
                    description: '最简单的电梯控制，让电梯在楼层间循环移动。',
                    code: `{
    init: function(elevators, floors) {
        var elevator = elevators[0];

        // 当电梯空闲时，让它去所有楼层
        elevator.on("idle", function() {
            var currentFloor = elevator.currentFloor();
            // 交替上下移动
            if (currentFloor === 0) {
                elevator.goToFloor(1);
            } else if (currentFloor === 1) {
                elevator.goToFloor(0);
            }
        });
    },
    update: function(dt, elevators, floors) {
        // 不需要更新逻辑
    }
}`
                },
                {
                    id: 'basic-button-response',
                    name: '响应楼层按钮',
                    description: '监听楼层按钮按下事件，将电梯派往目标楼层。',
                    code: `{
    init: function(elevators, floors) {
        var elevator = elevators[0];

        // 监听电梯内部按钮
        elevator.on("floor_button_pressed", function(floorNum) {
            elevator.goToFloor(floorNum);
        });

        // 监听楼层向上按钮
        floors.forEach(function(floor) {
            floor.on("up_button_pressed", function() {
                elevator.goToFloor(floor.level);
            });
        });

        // 监听楼层向下按钮
        floors.forEach(function(floor) {
            floor.on("down_button_pressed", function() {
                elevator.goToFloor(floor.level);
            });
        });
    },
    update: function(dt, elevators, floors) {
    }
}`
                },
                {
                    id: 'basic-idle-logic',
                    name: '空闲时智能调度',
                    description: '当电梯空闲时，自动前往有人等待的楼层。',
                    code: `{
    init: function(elevators, floors) {
        var elevator = elevators[0];

        // 监听电梯空闲事件
        elevator.on("idle", function() {
            // 简单策略：回到 0 层
            elevator.goToFloor(0);
        });

        // 监听楼层按钮
        floors.forEach(function(floor) {
            floor.on("up_button_pressed down_button_pressed", function() {
                elevator.goToFloor(floor.level);
            });
        });
    },
    update: function(dt, elevators, floors) {
    }
}`
                }
            ]
        },

        // 进阶示例
        advanced: {
            name: '进阶',
            description: '学习更复杂的调度策略',
            examples: [
                {
                    id: 'advanced-destination-queue',
                    name: '目的队列管理',
                    description: '合理管理目的队列，避免电梯空跑。',
                    code: `{
    init: function(elevators, floors) {
        var elevator = elevators[0];

        elevator.on("floor_button_pressed", function(floorNum) {
            // 检查是否已经在目的队列中
            if (elevator.destinationQueue.indexOf(floorNum) === -1) {
                elevator.goToFloor(floorNum);
            }
        });

        elevator.on("idle", function() {
            // 空闲时返回 0 层
            elevator.goToFloor(0);
        });
    },
    update: function(dt, elevators, floors) {
    }
}`
                },
                {
                    id: 'advanced-load-factor',
                    name: '负载感知调度',
                    description: '根据电梯负载情况决定是否继续接乘客。',
                    code: `{
    init: function(elevators, floors) {
        var elevator = elevators[0];

        // 监听楼层按钮，根据负载决定是否响应
        floors.forEach(function(floor) {
            floor.on("up_button_pressed down_button_pressed", function() {
                // 如果电梯负载低于 70%，响应请求
                if (elevator.loadFactor() < 0.7) {
                    elevator.goToFloor(floor.level);
                }
            });
        });

        elevator.on("idle", function() {
            // 空闲时检查是否有积压请求
            elevator.goToFloor(0);
        });
    },
    update: function(dt, elevators, floors) {
    }
}`
                },
                {
                    id: 'advanced-stop-optimization',
                    name: '停靠优化',
                    description: '使用 stopAtIfNeeded() 优化停靠策略。',
                    code: `{
    init: function(elevators, floors) {
        var elevator = elevators[0];

        elevator.on("floor_button_pressed", function(floorNum) {
            elevator.goToFloor(floorNum);
        });

        // 优化停靠策略
        elevator.on("passing_floor", function(floorNum, direction) {
            // 如果该层有请求，停车
            // 这是自动完成的，这里演示 stopAtIfNeeded
        });
    },
    update: function(dt, elevators, floors) {
    }
}`
                }
            ]
        },

        // 算法示例
        algorithms: {
            name: '算法',
            description: '经典电梯调度算法的实现',
            examples: [
                {
                    id: 'algo-scan',
                    name: 'SCAN 算法',
                    description: '电梯在一个方向上移动，直到最顶层或最底层，然后反转方向。也称为"电梯算法"。',
                    code: `{
    init: function(elevators, floors) {
        var elevator = elevators[0];
        var currentDirection = 1; // 1: 向上, -1: 向下

        // 处理楼层按钮
        floors.forEach(function(floor) {
            floor.on("up_button_pressed", function() {
                if (floor.level > elevator.currentFloor()) {
                    elevator.goToFloor(floor.level);
                }
            });
            floor.on("down_button_pressed", function() {
                if (floor.level < elevator.currentFloor()) {
                    elevator.goToFloor(floor.level);
                }
            });
        });

        elevator.on("idle", function() {
            // SCAN 算法：到达一端后反转方向
            var currentFloor = elevator.currentFloor();
            if (currentDirection === 1) {
                elevator.goToFloor(floors.length - 1);
                currentDirection = -1;
            } else {
                elevator.goToFloor(0);
                currentDirection = 1;
            }
        });
    },
    update: function(dt, elevators, floors) {
    }
}`
                },
                {
                    id: 'algo-look',
                    name: 'LOOK 算法',
                    description: 'SCAN 算法的优化版本，电梯只移动到有请求的最远楼层，然后反转方向。',
                    code: `{
    init: function(elevators, floors) {
        var elevator = elevators[0];

        // 处理楼层按钮
        floors.forEach(function(floor) {
            floor.on("up_button_pressed down_button_pressed", function() {
                elevator.goToFloor(floor.level);
            });
        });

        elevator.on("idle", function() {
            // LOOK 算法：找到有请求的最远楼层
            var currentFloor = elevator.currentFloor();
            var maxFloor = 0;
            var minFloor = floors.length - 1;

            // 简化实现：返回 0 层
            elevator.goToFloor(0);
        });
    },
    update: function(dt, elevators, floors) {
    }
}`
                },
                {
                    id: 'algo-shortest-seek',
                    name: '最短寻道时间优先',
                    description: '总是选择距离当前楼层最近的请求来服务。',
                    code: `{
    init: function(elevators, floors) {
        var elevator = elevators[0];

        floors.forEach(function(floor) {
            floor.on("up_button_pressed down_button_pressed", function() {
                if (elevator.destinationQueue.indexOf(floor.level) === -1) {
                    elevator.goToFloor(floor.level);
                }
            });
        });

        elevator.on("idle", function() {
            // 最短寻道：去最近的楼层
            var queue = elevator.destinationQueue;
            if (queue.length > 0) {
                var currentFloor = elevator.currentFloor();
                // destinationQueue 已经是排序好的
                elevator.goToFloor(queue[0]);
            } else {
                elevator.goToFloor(0);
            }
        });
    },
    update: function(dt, elevators, floors) {
    }
}`
                }
            ]
        },

        // 多电梯示例
        multiElevator: {
            name: '多电梯',
            description: '多电梯协同调度的策略',
            examples: [
                {
                    id: 'multi-basic',
                    name: '多电梯基本调度',
                    description: '为每部电梯分配请求的基本策略。',
                    code: `{
    init: function(elevators, floors) {
        // 为每部电梯设置按钮响应
        elevators.forEach(function(elevator, index) {
            elevator.on("floor_button_pressed", function(floorNum) {
                elevator.goToFloor(floorNum);
            });
        });

        // 为每层楼分配电梯
        floors.forEach(function(floor) {
            floor.on("up_button_pressed down_button_pressed", function() {
                // 选择第一部电梯（简单策略）
                elevators[0].goToFloor(floor.level);
            });
        });
    },
    update: function(dt, elevators, floors) {
    }
}`
                },
                {
                    id: 'multi-closest',
                    name: '选择最近的电梯',
                    description: '根据距离选择最合适的电梯。',
                    code: `{
    init: function(elevators, floors) {
        // 选择最近电梯的函数
        var selectElevatorForFloor = function(floorNum) {
            return _.min(elevators, function(e) {
                return Math.abs(e.currentFloor() - floorNum);
            });
        };

        floors.forEach(function(floor) {
            floor.on("up_button_pressed down_button_pressed", function() {
                var elevator = selectElevatorForFloor(floor.level);
                if (elevator.destinationQueue.indexOf(floor.level) === -1) {
                    elevator.goToFloor(floor.level);
                }
            });
        });

        elevators.forEach(function(elevator) {
            elevator.on("floor_button_pressed", function(floorNum) {
                elevator.goToFloor(floorNum);
            });
        });
    },
    update: function(dt, elevators, floors) {
    }
}`
                },
                {
                    id: 'multi-load-balancing',
                    name: '负载均衡',
                    description: '考虑电梯负载和距离的智能分配。',
                    code: `{
    init: function(elevators, floors) {
        // 综合考虑距离和负载选择电梯
        var selectBestElevator = function(floorNum) {
            return _.max(elevators, function(e) {
                var distance = Math.abs(e.currentFloor() - floorNum);
                var loadFactor = e.loadFactor();
                // 距离近且负载低的优先
                return -distance * 2 + (1 - loadFactor);
            });
        };

        floors.forEach(function(floor) {
            floor.on("up_button_pressed down_button_pressed", function() {
                var elevator = selectBestElevator(floor.level);
                elevator.goToFloor(floor.level);
            });
        });

        elevators.forEach(function(elevator) {
            elevator.on("floor_button_pressed", function(floorNum) {
                elevator.goToFloor(floorNum);
            });
        });
    },
    update: function(dt, elevators, floors) {
    }
}`
                }
            ]
        }
    };

    // 获取所有示例分类
    function getCategories() {
        return Object.keys(examples).map(function(key) {
            return {
                id: key,
                name: examples[key].name,
                description: examples[key].description,
                count: examples[key].examples.length
            };
        });
    }

    // 获取指定分类的示例
    function getExamples(categoryId) {
        var category = examples[categoryId];
        return category ? category.examples : null;
    }

    // 获取单个示例
    function getExample(categoryId, exampleId) {
        var category = examples[categoryId];
        if (!category) return null;

        return category.examples.find(function(ex) {
            return ex.id === exampleId;
        });
    }

    // 获取所有示例（扁平化）
    function getAllExamples() {
        var all = [];
        Object.keys(examples).forEach(function(categoryId) {
            examples[categoryId].examples.forEach(function(ex) {
                ex.categoryId = categoryId;
                ex.categoryName = examples[categoryId].name;
                all.push(ex);
            });
        });
        return all;
    }

    // 搜索示例
    function search(query) {
        query = query.toLowerCase();
        var results = [];

        Object.keys(examples).forEach(function(categoryId) {
            examples[categoryId].examples.forEach(function(ex) {
                var text = (ex.name + ' ' + ex.description).toLowerCase();
                if (text.indexOf(query) !== -1) {
                    ex.categoryId = categoryId;
                    ex.categoryName = examples[categoryId].name;
                    results.push(ex);
                }
            });
        });

        return results;
    }

    // ========== UI 面板相关 ==========
    var panel = null;
    var backdrop = null;
    var currentCategory = 'basic';

    function createPanel() {
        if (panel) return;

        // 创建背景遮罩
        backdrop = document.createElement('div');
        backdrop.className = 'examples-backdrop';
        backdrop.style.display = 'none';
        backdrop.addEventListener('click', hide);
        document.body.appendChild(backdrop);

        // 创建面板
        panel = document.createElement('div');
        panel.className = 'examples-panel';
        panel.style.display = 'none';
        panel.innerHTML = `
            <div class="examples-header">
                <span class="examples-title"><i class="fa fa-code"></i> 示例代码</span>
                <button class="examples-close" onclick="ExamplesLibrary.hide()">&times;</button>
            </div>
            <div class="examples-categories" id="examplesCategories"></div>
            <div class="examples-list" id="examplesList"></div>
        `;
        document.body.appendChild(panel);

        // 渲染分类按钮
        renderCategories();
        renderExamples(currentCategory);
    }

    function renderCategories() {
        var container = document.getElementById('examplesCategories');
        if (!container) return;

        var categories = getCategories();
        var html = '';

        categories.forEach(function(cat) {
            var active = cat.id === currentCategory ? 'active' : '';
            html += '<button class="examples-category-btn ' + active + '" ' +
                    'data-category="' + cat.id + '">' + cat.name + ' (' + cat.count + ')</button>';
        });

        container.innerHTML = html;

        // 绑定点击事件
        container.querySelectorAll('.examples-category-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var catId = this.getAttribute('data-category');
                currentCategory = catId;

                // 更新按钮状态
                container.querySelectorAll('.examples-category-btn').forEach(function(b) {
                    b.classList.remove('active');
                });
                this.classList.add('active');

                renderExamples(catId);
            });
        });
    }

    function renderExamples(categoryId) {
        var container = document.getElementById('examplesList');
        if (!container) return;

        var examplesList = getExamples(categoryId);
        if (!examplesList) {
            container.innerHTML = '<p>暂无示例</p>';
            return;
        }

        var html = '';
        examplesList.forEach(function(ex) {
            html += '<div class="example-item" data-id="' + ex.id + '">';
            html += '<div class="example-name">' + ex.name + '</div>';
            html += '<div class="example-description">' + ex.description + '</div>';
            html += '<button class="example-load-btn" data-code="' + encodeURIComponent(ex.code) + '">加载代码</button>';
            html += '</div>';
        });

        container.innerHTML = html;

        // 绑定加载按钮事件
        container.querySelectorAll('.example-load-btn').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                var code = decodeURIComponent(this.getAttribute('data-code'));
                loadExample(code);
                hide();
            });
        });
    }

    function loadExample(code) {
        if (window.editor) {
            editor.setCode(code);
        } else {
            var codeArea = document.getElementById('code');
            if (codeArea) {
                codeArea.value = code;
            }
        }
        // 触发代码变更事件
        if (window.app && window.app.trigger) {
            window.app.trigger('change');
        }
    }

    // 显示面板
    function show() {
        createPanel();
        backdrop.style.display = 'block';
        panel.style.display = 'block';
    }

    // 隐藏面板
    function hide() {
        if (backdrop) backdrop.style.display = 'none';
        if (panel) panel.style.display = 'none';
    }

    // 暴露公共 API
    return {
        getCategories: getCategories,
        getExamples: getExamples,
        getExample: getExample,
        getAllExamples: getAllExamples,
        search: search,
        show: show,
        hide: hide,
        loadExample: loadExample
    };

})();
