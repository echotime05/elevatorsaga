/**
 * Error Formatter - 错误格式化器
 * 将 JavaScript 错误转换为用户友好的中文信息
 */

var ErrorFormatter = (function() {

    // 常见错误类型及其处理
    var errorTypeHandlers = {
        'SyntaxError': function(error) {
            var message = '代码语法错误';
            var match = error.message.match(/at position (\d+)/);
            if (match) {
                message += '（位置: ' + match[1] + '）';
            }
            return {
                title: message,
                message: error.message,
                type: 'syntax',
                suggestions: [
                    '检查括号 {}、方括号 []、圆括号 () 是否匹配',
                    '检查逗号、分号是否正确使用',
                    '确保字符串和注释正确闭合'
                ]
            };
        },

        'ReferenceError': function(error) {
            var varMatch = error.message.match(/'(.+)' is not defined/);
            var varName = varMatch ? varMatch[1] : '';
            return {
                title: '变量未定义',
                message: error.message,
                type: 'reference',
                suggestions: varName ? [
                    '变量 "' + varName + '" 未定义',
                    '请检查变量名称拼写是否正确',
                    '确保变量已通过 var/let/const 声明',
                    '查看 API 文档了解可用对象：elevator, floor, _ (lodash)'
                ] : [
                    '引用了未定义的变量',
                    '请检查变量名称拼写'
                ]
            };
        },

        'TypeError': function(error) {
            var match = error.message.match(/'(.+)' of undefined/);
            var prop = match ? match[1] : '';
            return {
                title: '类型错误',
                message: error.message,
                type: 'type',
                suggestions: prop ? [
                    '尝试访问 "' + prop + '" 时对象是 undefined',
                    '确保对象已正确初始化',
                    '检查 elevator 对象的方法调用是否正确'
                ] : [
                    '类型不匹配或操作了 undefined 值',
                    '检查方法调用的对象是否存在'
                ]
            };
        },

        'RangeError': function(error) {
            return {
                title: '范围错误',
                message: error.message,
                type: 'range',
                suggestions: [
                    '数值超出允许范围',
                    '检查楼层参数是否有效',
                    '确保队列长度在合理范围内'
                ]
            };
        }
    };

    // 默认错误处理器
    var defaultHandler = function(error) {
        return {
            title: '运行时错误',
            message: error.message || String(error),
            type: 'runtime',
            suggestions: [
                '检查代码逻辑是否正确',
                '查看浏览器控制台获取更多调试信息',
                '参考 API 文档：elevator.goToFloor(), elevator.on() 等'
            ]
        };
    };

    // 格式化错误
    function format(error) {
        if (!error) {
            return defaultHandler({ message: '未知错误' });
        }

        var errorName = error.constructor.name;
        var handler = errorTypeHandlers[errorName] || defaultHandler;
        return handler(error);
    }

    // 从堆栈提取行号
    function extractLineInfo(stack) {
        if (!stack) return null;
        var match = stack.match(/:(\d+):\d+/);
        return match ? parseInt(match[1], 10) : null;
    }

    // 获取错误堆栈
    function getStackTrace(error) {
        if (error.stack) {
            return error.stack.split('\n').slice(1).join('\n');
        }
        return '';
    }

    // 生成完整错误报告
    function generateReport(error) {
        var formatted = format(error);
        var lineNumber = extractLineInfo(error.stack);
        var stackTrace = getStackTrace(error);

        return {
            title: formatted.title,
            message: formatted.message,
            type: formatted.type,
            lineNumber: lineNumber,
            stackTrace: stackTrace,
            suggestions: formatted.suggestions,
            timestamp: new Date().toLocaleString('zh-CN')
        };
    }

    // 暴露公共 API
    return {
        format: format,
        extractLineInfo: extractLineInfo,
        getStackTrace: getStackTrace,
        generateReport: generateReport
    };

})();
