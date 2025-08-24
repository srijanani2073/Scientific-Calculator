class ScientificCalculator {
    constructor() {
        this.display = document.getElementById('display');
        this.currentInput = '0';
        this.shouldResetDisplay = false;
        this.stringMode = false;
        this.stringValue = '';
    }

    updateDisplay() {
        if (this.stringMode) {
            this.display.textContent = `"${this.stringValue}"`;
        } else {
            this.display.textContent = this.currentInput || '0';
        }
    }

    appendNumber(num) {
        if (this.stringMode) {
            this.stringValue += num;
        } else {
            if (this.shouldResetDisplay) {
                this.currentInput = '';
                this.shouldResetDisplay = false;
            }
            
            if (this.currentInput === '0' && num !== '.') {
                this.currentInput = num;
            } else {
                this.currentInput += num;
            }
        }
        this.updateDisplay();
    }

    appendOperator(operator) {
        if (this.stringMode) return;
        
        if (this.shouldResetDisplay) {
            this.shouldResetDisplay = false;
        }
        
        const lastChar = this.currentInput.slice(-1);
        if (['+', '-', '*', '/', '^', '%'].includes(lastChar)) {
            this.currentInput = this.currentInput.slice(0, -1) + operator;
        } else {
            this.currentInput += operator;
        }
        this.updateDisplay();
    }

    appendFunction(func) {
        if (this.stringMode) return;
        
        if (this.shouldResetDisplay) {
            this.currentInput = '';
            this.shouldResetDisplay = false;
        }
        
        if (this.currentInput === '0') {
            this.currentInput = func;
        } else {
            this.currentInput += func;
        }
        this.updateDisplay();
    }

    clearAll() {
        this.currentInput = '0';
        this.stringMode = false;
        this.stringValue = '';
        this.shouldResetDisplay = false;
        this.updateDisplay();
    }

    clearEntry() {
        if (this.stringMode) {
            this.stringValue = '';
        } else {
            this.currentInput = '0';
        }
        this.updateDisplay();
    }

    deleteLast() {
        if (this.stringMode) {
            this.stringValue = this.stringValue.slice(0, -1);
        } else {
            if (this.currentInput.length > 1) {
                this.currentInput = this.currentInput.slice(0, -1);
            } else {
                this.currentInput = '0';
            }
        }
        this.updateDisplay();
    }

    toggleStringMode() {
        this.stringMode = !this.stringMode;
        if (this.stringMode) {
            this.stringValue = '';
        }
        this.updateDisplay();
        
        // Visual feedback
        const btn = event.target;
        btn.style.background = this.stringMode ? '#00C851' : '#007AFF';
        btn.textContent = this.stringMode ? 'Num' : 'Str';
    }

    // String functions
    stringLength() {
        if (this.stringMode) {
            this.stringValue = this.stringValue.length.toString();
            this.stringMode = false;
            this.currentInput = this.stringValue;
            document.querySelector('.string-fn').style.background = '#007AFF';
            document.querySelector('.string-fn').textContent = 'Str';
        }
        this.updateDisplay();
    }

    stringReverse() {
        if (this.stringMode) {
            this.stringValue = this.stringValue.split('').reverse().join('');
        }
        this.updateDisplay();
    }

    stringUpper() {
        if (this.stringMode) {
            this.stringValue = this.stringValue.toUpperCase();
        }
        this.updateDisplay();
    }

    // Mathematical evaluation
    evaluateExpression(expression) {
        try {
            // Replace mathematical functions and operators
            let processedExpression = expression
                .replace(/\^/g, '**')
                .replace(/×/g, '*')
                .replace(/−/g, '-')
                .replace(/sin\(/g, 'Math.sin(')
                .replace(/cos\(/g, 'Math.cos(')
                .replace(/tan\(/g, 'Math.tan(')
                .replace(/log\(/g, 'Math.log10(')
                .replace(/ln\(/g, 'Math.log(')
                .replace(/sqrt\(/g, 'Math.sqrt(')
                .replace(/abs\(/g, 'Math.abs(')
                .replace(/π/g, 'Math.PI')
                .replace(/e/g, 'Math.E');

            // Use Function constructor for safer evaluation
            const result = new Function('return ' + processedExpression)();
            
            if (isNaN(result) || !isFinite(result)) {
                throw new Error('Invalid calculation');
            }
            
            return result;
        } catch (error) {
            throw new Error('Error');
        }
    }

    calculate() {
        if (this.stringMode) return;
        
        try {
            const result = this.evaluateExpression(this.currentInput);
            this.currentInput = result.toString();
            this.shouldResetDisplay = true;
        } catch (error) {
            this.currentInput = 'Error';
            this.shouldResetDisplay = true;
        }
        this.updateDisplay();
    }
}

// Initialize calculator
const calculator = new ScientificCalculator();

// Global functions for HTML onclick events
function appendNumber(num) { calculator.appendNumber(num); }
function appendOperator(op) { calculator.appendOperator(op); }
function appendFunction(func) { calculator.appendFunction(func); }
function clearAll() { calculator.clearAll(); }
function clearEntry() { calculator.clearEntry(); }
function deleteLast() { calculator.deleteLast(); }
function calculate() { calculator.calculate(); }
function toggleStringMode() { calculator.toggleStringMode(); }
function stringLength() { calculator.stringLength(); }
function stringReverse() { calculator.stringReverse(); }
function stringUpper() { calculator.stringUpper(); }

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (!isNaN(key) || key === '.') {
        appendNumber(key);
    } else if (['+', '-', '*', '/', '%'].includes(key)) {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape') {
        clearAll();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    } else if (key === '(' || key === ')') {
        appendNumber(key);
    }
});