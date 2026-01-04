describe("Tutorial", function() {

    beforeEach(function() {
        // Initialize tutorial
        Tutorial.init();
    });

    afterEach(function() {
        // Use destroy to clean up panel
        if (typeof Tutorial.destroy === 'function') {
            Tutorial.destroy();
        } else {
            Tutorial.hide();
        }
    });

    describe("Initialization", function() {
        it("should be defined as a global object", function() {
            expect(Tutorial).toBeDefined();
        });

        it("should have init function", function() {
            expect(typeof Tutorial.init).toBe('function');
        });

        it("should have start function", function() {
            expect(typeof Tutorial.start).toBe('function');
        });

        it("should have hide function", function() {
            expect(typeof Tutorial.hide).toBe('function');
        });

        it("should have nextStep function", function() {
            expect(typeof Tutorial.nextStep).toBe('function');
        });

        it("should have prevStep function", function() {
            expect(typeof Tutorial.prevStep).toBe('function');
        });

        it("should have getSteps function", function() {
            expect(typeof Tutorial.getSteps).toBe('function');
        });

        it("should have isRunning function", function() {
            expect(typeof Tutorial.isRunning).toBe('function');
        });
    });

    describe("Panel Creation", function() {
        it("should create tutorial panel element", function() {
            var panel = document.querySelector('.tutorial-panel');
            expect(panel).toBeTruthy();
        });

        it("should have header", function() {
            var header = document.querySelector('.tutorial-panel .tutorial-header');
            expect(header).toBeTruthy();
            expect(header.innerHTML).toContain('教程');
        });

        it("should have close button", function() {
            var closeBtn = document.querySelector('.tutorial-panel .tutorial-close');
            expect(closeBtn).toBeTruthy();
        });

        it("should have footer with navigation buttons", function() {
            var footer = document.querySelector('.tutorial-panel .tutorial-footer');
            expect(footer).toBeTruthy();
            expect(footer.innerHTML).toContain('上一步');
            expect(footer.innerHTML).toContain('下一步');
        });

        it("should have progress bar", function() {
            var progressBar = document.querySelector('.tutorial-progress-bar');
            expect(progressBar).toBeTruthy();
        });

        it("should have content area", function() {
            var content = document.querySelector('.tutorial-content');
            expect(content).toBeTruthy();
        });
    });

    describe("Start/Hide", function() {
        it("should be hidden initially", function() {
            var panel = document.querySelector('.tutorial-panel');
            expect(panel.style.display).toBe('none');
        });

        it("should show panel when start is called", function() {
            Tutorial.start();
            var panel = document.querySelector('.tutorial-panel');
            expect(panel.style.display).toBe('block');
        });

        it("should hide panel when hide is called", function() {
            Tutorial.start();
            Tutorial.hide();
            var panel = document.querySelector('.tutorial-panel');
            expect(panel.style.display).toBe('none');
        });

        it("should update isRunning state", function() {
            expect(Tutorial.isRunning()).toBe(false);
            Tutorial.start();
            expect(Tutorial.isRunning()).toBe(true);
            Tutorial.hide();
            expect(Tutorial.isRunning()).toBe(false);
        });
    });

    describe("Navigation", function() {
        beforeEach(function() {
            Tutorial.start();
        });

        it("should show first step content when started", function() {
            var content = document.querySelector('.tutorial-content');
            expect(content).toBeTruthy();
            // First step is "欢迎来到电梯编程游戏！"
            expect(content.innerHTML).toContain('欢迎来到电梯编程游戏');
        });

        it("should have step counter", function() {
            var stepInfo = document.querySelector('.tutorial-step-info');
            expect(stepInfo).toBeTruthy();
            expect(stepInfo.innerHTML).toContain('1');
        });

        it("should have progress bar that updates", function() {
            var progressFill = document.querySelector('.tutorial-progress-fill');
            expect(progressFill).toBeTruthy();

            var initialWidth = progressFill.style.width;
            Tutorial.nextStep();
            var newWidth = progressFill.style.width;
            expect(parseFloat(newWidth)).toBeGreaterThan(parseFloat(initialWidth));
        });

        it("should disable prev button on first step", function() {
            var prevBtn = document.querySelector('.tutorial-prev');
            expect(prevBtn.disabled).toBe(true);
        });

        it("should enable prev button after going to next step", function() {
            Tutorial.nextStep();
            var prevBtn = document.querySelector('.tutorial-prev');
            expect(prevBtn.disabled).toBe(false);
        });
    });

    describe("Steps", function() {
        it("should have tutorial steps defined", function() {
            var steps = Tutorial.getSteps();
            expect(steps.length).toBeGreaterThan(0);
        });

        it("should have first step with title", function() {
            var steps = Tutorial.getSteps();
            expect(steps[0].title).toBeTruthy();
        });

        it("should have first step with content", function() {
            var steps = Tutorial.getSteps();
            expect(steps[0].content).toBeTruthy();
        });

        it("should have first step with instruction", function() {
            var steps = Tutorial.getSteps();
            expect(steps[0].instruction).toBeTruthy();
        });
    });
});


describe("ExamplesLibrary", function() {

    describe("Initialization", function() {
        it("should be defined as a global object", function() {
            expect(ExamplesLibrary).toBeDefined();
        });

        it("should have getCategories function", function() {
            expect(typeof ExamplesLibrary.getCategories).toBe('function');
        });

        it("should have getExamples function", function() {
            expect(typeof ExamplesLibrary.getExamples).toBe('function');
        });

        it("should have show function", function() {
            expect(typeof ExamplesLibrary.show).toBe('function');
        });

        it("should have hide function", function() {
            expect(typeof ExamplesLibrary.hide).toBe('function');
        });

        it("should have search function", function() {
            expect(typeof ExamplesLibrary.search).toBe('function');
        });
    });

    describe("Categories", function() {
        it("should have categories defined", function() {
            var categories = ExamplesLibrary.getCategories();
            expect(categories.length).toBeGreaterThan(0);
        });

        it("should have basic category", function() {
            var categories = ExamplesLibrary.getCategories();
            var basic = categories.find(function(c) { return c.id === 'basic'; });
            expect(basic).toBeTruthy();
        });

        it("should have algorithms category", function() {
            var categories = ExamplesLibrary.getCategories();
            var algos = categories.find(function(c) { return c.id === 'algorithms'; });
            expect(algos).toBeTruthy();
        });
    });

    describe("Examples", function() {
        it("should have examples in basic category", function() {
            var examples = ExamplesLibrary.getExamples('basic');
            expect(examples.length).toBeGreaterThan(0);
        });

        it("should have code in each example", function() {
            var examples = ExamplesLibrary.getExamples('basic');
            var firstExample = examples[0];
            expect(firstExample.code).toBeTruthy();
        });

        it("should have name in each example", function() {
            var examples = ExamplesLibrary.getExamples('basic');
            var firstExample = examples[0];
            expect(firstExample.name).toBeTruthy();
        });

        it("should have description in each example", function() {
            var examples = ExamplesLibrary.getExamples('basic');
            var firstExample = examples[0];
            expect(firstExample.description).toBeTruthy();
        });

        it("should have id in each example", function() {
            var examples = ExamplesLibrary.getExamples('basic');
            var firstExample = examples[0];
            expect(firstExample.id).toBeTruthy();
        });
    });

    describe("Search", function() {
        it("should find examples by keyword", function() {
            var results = ExamplesLibrary.search('电梯');
            expect(results.length).toBeGreaterThan(0);
        });

        it("should return empty for non-matching search", function() {
            var results = ExamplesLibrary.search('xyznonexistent');
            expect(results.length).toBe(0);
        });
    });
});


describe("ErrorFormatter", function() {

    describe("Initialization", function() {
        it("should be defined as a global object", function() {
            expect(ErrorFormatter).toBeDefined();
        });

        it("should have format function", function() {
            expect(typeof ErrorFormatter.format).toBe('function');
        });

        it("should have generateReport function", function() {
            expect(typeof ErrorFormatter.generateReport).toBe('function');
        });

        it("should have extractLineInfo function", function() {
            expect(typeof ErrorFormatter.extractLineInfo).toBe('function');
        });
    });

    describe("Error Formatting", function() {
        it("should format SyntaxError", function() {
            var error = new SyntaxError('Test syntax error');
            var report = ErrorFormatter.format(error);
            expect(report.title).toBeTruthy();
            expect(report.type).toBe('syntax');
        });

        it("should format ReferenceError", function() {
            var error = new ReferenceError('testVar is not defined');
            var report = ErrorFormatter.format(error);
            expect(report.title).toBeTruthy();
            expect(report.type).toBe('reference');
        });

        it("should format TypeError", function() {
            var error = new TypeError('Cannot read property of undefined');
            var report = ErrorFormatter.format(error);
            expect(report.title).toBeTruthy();
            expect(report.type).toBe('type');
        });

        it("should provide suggestions for errors", function() {
            var error = new ReferenceError('testVar is not defined');
            var report = ErrorFormatter.format(error);
            expect(report.suggestions).toBeTruthy();
            expect(report.suggestions.length).toBeGreaterThan(0);
        });
    });

    describe("Report Generation", function() {
        it("should generate complete report", function() {
            var error = new Error('Test error');
            var report = ErrorFormatter.generateReport(error);
            expect(report.title).toBeTruthy();
            expect(report.message).toBeTruthy();
            expect(report.timestamp).toBeTruthy();
        });

        it("should include line number from stack", function() {
            // Create an error with a stack trace
            try {
                throw new Error('Test error at line 42');
            } catch (e) {
                var lineInfo = ErrorFormatter.extractLineInfo(e.stack);
                // Line info should be a number or null
                expect(typeof lineInfo).toBe('number');
            }
        });
    });
});
