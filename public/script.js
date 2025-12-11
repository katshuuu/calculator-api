class Calculator {
    constructor() {
        this.currentInput = '0';
        this.expression = '';
        this.waitingForSecondOperand = false;
        this.operator = null;
        this.previousInput = null;
        
        this.init();
        this.updateTime();
        this.checkServerStatus();
        this.updateResponseStatus('Ожидание запроса...', 'info');
    }
    
    init() {
        // Инициализация калькулятора
        document.querySelectorAll('.btn[data-num]').forEach(button => {
            button.addEventListener('click', () => this.inputNumber(button.dataset.num));
        });
        
        document.querySelectorAll('.btn[data-op]').forEach(button => {
            button.addEventListener('click', () => this.inputOperation(button.dataset.op));
        });
        
        document.getElementById('equals').addEventListener('click', () => this.calculate());
        document.getElementById('clear').addEventListener('click', () => this.clear());
        document.getElementById('delete').addEventListener('click', () => this.delete());
        
        // Инициализация API кнопок
        document.getElementById('apiGet').addEventListener('click', () => this.makeApiRequest('GET'));
        document.getElementById('apiPost').addEventListener('click', () => this.makeApiRequest('POST'));
        
        // Обработка клавиатуры
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Обновление времени каждую секунду
        setInterval(() => this.updateTime(), 1000);
    }
    
    inputNumber(num) {
        if (this.waitingForSecondOperand) {
            this.currentInput = num;
            this.waitingForSecondOperand = false;
        } else {
            this.currentInput = this.currentInput === '0' ? num : this.currentInput + num;
        }
        
        this.updateDisplay();
    }
    
    inputOperation(op) {
        const inputValue = parseFloat(this.currentInput);
        
        if (this.operator && this.waitingForSecondOperand) {
            this.operator = op;
            this.expression = this.expression.replace(/[\+\-\×\÷\^\%]$/, this.getOperationSymbol(op));
            this.updateDisplay();
            return;
        }
        
        if (this.previousInput === null) {
            this.previousInput = inputValue;
        } else if (this.operator) {
            const result = this.performCalculation();
            this.currentInput = String(result);
            this.previousInput = result;
        }
        
        this.operator = op;
        this.expression = `${this.currentInput} ${this.getOperationSymbol(op)}`;
        this.waitingForSecondOperand = true;
        this.updateDisplay();
    }
    
    calculate() {
        if (this.operator && this.previousInput !== null) {
            const result = this.performCalculation();
            this.currentInput = String(result);
            this.expression = `${this.previousInput} ${this.getOperationSymbol(this.operator)} ${parseFloat(this.currentInput)} =`;
            this.operator = null;
            this.previousInput = null;
            this.waitingForSecondOperand = false;
            this.updateDisplay();
        }
    }
    
    performCalculation() {
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        
        switch(this.operator) {
            case 'add': return prev + current;
            case 'subtract': return prev - current;
            case 'multiply': return prev * current;
            case 'divide': 
                if (current === 0) {
                    alert('Ошибка: деление на ноль!');
                    return prev;
                }
                return prev / current;
            case 'power': return Math.pow(prev, current);
            case 'modulo': return prev % current;
            default: return current;
        }
    }
    
    clear() {
        this.currentInput = '0';
        this.expression = '';
        this.previousInput = null;
        this.operator = null;
        this.waitingForSecondOperand = false;
        this.updateDisplay();
    }
    
    delete() {
        if (this.currentInput.length > 1 && this.currentInput !== '0') {
            this.currentInput = this.currentInput.slice(0, -1);
        } else {
            this.currentInput = '0';
        }
        this.updateDisplay();
    }
    
    getOperationSymbol(op) {
        const symbols = {
            'add': '+',
            'subtract': '-',
            'multiply': '×',
            'divide': '÷',
            'power': '^',
            'modulo': '%'
        };
        return symbols[op] || op;
    }
    
    getOperationName(op) {
        const names = {
            'add': 'Сложение',
            'subtract': 'Вычитание',
            'multiply': 'Умножение',
            'divide': 'Деление',
            'power': 'Возведение в степень',
            'modulo': 'Остаток от деления'
        };
        return names[op] || op;
    }
    
    updateDisplay() {
        document.getElementById('result').textContent = this.formatNumber(this.currentInput);
        document.getElementById('expression').textContent = this.expression || '0';
    }
    
    formatNumber(num) {
        const number = parseFloat(num);
        if (isNaN(number)) return '0';
        
        // Форматирование больших чисел
        if (Math.abs(number) > 999999) {
            return number.toExponential(4);
        }
        
        // Ограничение десятичных знаков
        const stringNum = number.toString();
        if (stringNum.includes('.') && stringNum.split('.')[1].length > 6) {
            return number.toFixed(6);
        }
        
        return stringNum;
    }
    
    handleKeyboard(e) {
        if (e.key >= '0' && e.key <= '9') this.inputNumber(e.key);
        if (e.key === '.') this.inputNumber('.');
        if (e.key === '+') this.inputOperation('add');
        if (e.key === '-') this.inputOperation('subtract');
        if (e.key === '*') this.inputOperation('multiply');
        if (e.key === '/') {
            e.preventDefault();
            this.inputOperation('divide');
        }
        if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            this.calculate();
        }
        if (e.key === 'Escape') this.clear();
        if (e.key === 'Backspace') this.delete();
    }
    
    async makeApiRequest(method) {
        const a = document.getElementById('numA').value;
        const b = document.getElementById('numB').value;
        const operation = document.getElementById('operation').value;
        
        const responseElement = document.getElementById('apiResponse');
        const operationName = this.getOperationName(operation);
        
        if (!a || !b) {
            this.updateResponseStatus('Ошибка: введите оба числа', 'error');
            responseElement.textContent = JSON.stringify({
                ошибка: 'Отсутствуют параметры',
                сообщение: 'Необходимо указать оба числа (A и B)',
                решение: 'Введите числовые значения в оба поля'
            }, null, 2);
            return;
        }
        
        try {
            this.updateResponseStatus('Отправка запроса...', 'loading');
            
            let response;
            let requestDetails = {};
            
            if (method === 'GET') {
                // GET запрос с query parameters
                const url = `/api/calculate?a=${a}&b=${b}&operation=${operation}`;
                requestDetails = {
                    метод: 'GET',
                    url: url,
                    параметры: { a, b, operation }
                };
                response = await fetch(url);
            } else {
                // POST запрос с JSON body
                const body = { a, b, operation };
                requestDetails = {
                    метод: 'POST',
                    url: '/api/calculate',
                    тело: body
                };
                response = await fetch('/api/calculate', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(body)
                });
            }
            
            const data = await response.json();
            
            // Форматирование ответа
            const formattedResponse = {
                метаданные: {
                    метод: method,
                    время: new Date().toLocaleString('ru-RU'),
                    операция: operationName,
                    статус: response.status
                },
                запрос: requestDetails,
                результат: data
            };
            
            // Отображение ответа
            responseElement.textContent = JSON.stringify(formattedResponse, null, 2);
            this.syntaxHighlight(responseElement);
            
            // Обновление статуса
            if (response.ok) {
                this.updateResponseStatus('Успешно ✓', 'success');
                
                // Обновляем калькулятор результатом из API
                if (data.result !== undefined) {
                    this.currentInput = String(data.result);
                    this.expression = data.expression || `${a} ${this.getOperationSymbol(operation)} ${b} =`;
                    this.updateDisplay();
                }
            } else {
                this.updateResponseStatus('Ошибка сервера ✗', 'error');
            }
            
        } catch (error) {
            this.updateResponseStatus('Ошибка сети ✗', 'error');
            responseElement.textContent = JSON.stringify({
                ошибка: 'Сбой запроса',
                сообщение: error.message,
                возможные_причины: [
                    'Сервер не запущен',
                    'Проблемы с сетью',
                    'Неверный URL'
                ],
                решение: 'Проверьте подключение и запуск сервера'
            }, null, 2);
            console.error('API Request Error:', error);
        }
    }
    
    updateResponseStatus(text, type) {
        const statusElement = document.getElementById('responseStatus');
        statusElement.textContent = text;
        
        // Очистка предыдущих классов
        statusElement.className = 'response-status';
        
        // Добавление класса в зависимости от типа
        switch(type) {
            case 'success':
                statusElement.style.background = '#10b981';
                statusElement.style.color = 'white';
                break;
            case 'error':
                statusElement.style.background = '#ef4444';
                statusElement.style.color = 'white';
                break;
            case 'loading':
                statusElement.style.background = '#f59e0b';
                statusElement.style.color = 'white';
                break;
            case 'info':
                statusElement.style.background = '#3b82f6';
                statusElement.style.color = 'white';
                break;
        }
    }
    
    syntaxHighlight(element) {
        const json = element.textContent;
        let highlighted = json
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        
        highlighted = highlighted.replace(
            /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
            function (match) {
                let cls = 'number';
                if (/^"/.test(match)) {
                    if (/:$/.test(match)) {
                        cls = 'key';
                    } else {
                        cls = 'string';
                    }
                } else if (/true|false/.test(match)) {
                    cls = 'boolean';
                } else if (/null/.test(match)) {
                    cls = 'null';
                }
                return `<span class="${cls}">${match}</span>`;
            }
        );
        
        // Добавляем стили для подсветки
        const style = document.createElement('style');
        style.textContent = `
            .string { color: #10b981; }
            .number { color: #3b82f6; }
            .boolean { color: #f59e0b; }
            .null { color: #ef4444; }
            .key { color: #8b5cf6; }
        `;
        document.head.appendChild(style);
        
        element.innerHTML = highlighted;
    }
    
    async checkServerStatus() {
        const statusElement = document.getElementById('serverStatus');
        const indicator = document.getElementById('statusIndicator');
        
        try {
            const response = await fetch('/api/health');
            if (response.ok) {
                statusElement.textContent = 'Сервер: Онлайн ✓';
                indicator.classList.add('active');
                indicator.style.background = '#10b981';
            } else {
                statusElement.textContent = 'Сервер: Ошибка ✗';
                indicator.classList.remove('active');
                indicator.style.background = '#ef4444';
            }
        } catch (error) {
            statusElement.textContent = 'Сервер: Отключен ✗';
            indicator.classList.remove('active');
            indicator.style.background = '#6b7280';
        }
        
        // Повторная проверка каждые 30 секунд
        setTimeout(() => this.checkServerStatus(), 30000);
    }
    
    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        document.getElementById('currentTime').textContent = timeString;
    }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    window.calculator = new Calculator();
    
    // Загрузка доступных операций при старте
    fetch('/api/operations')
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        })
        .then(data => {
            console.log('Доступные операции API:', data);
        })
        .catch(error => {
            console.warn('Не удалось загрузить список операций:', error.message);
        });
    
    // Добавляем анимацию при нажатии кнопок
    document.querySelectorAll('.btn, .api-btn').forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
});