class CalculatorController {
    // GET /api/calculate
    calculate(req, res) {
        try {
            const { a, b, operation } = req.query;
            
            // Валидация
            if (!a || !b || !operation) {
                return res.status(400).json({
                    error: 'Missing parameters',
                    message: 'Required: a, b, operation'
                });
            }
            
            const numA = parseFloat(a);
            const numB = parseFloat(b);
            
            if (isNaN(numA) || isNaN(numB)) {
                return res.status(400).json({
                    error: 'Invalid numbers',
                    message: 'Parameters a and b must be valid numbers'
                });
            }
            
            let result;
            let operationSymbol;
            
            switch(operation.toLowerCase()) {
                case 'add':
                case '+':
                    result = numA + numB;
                    operationSymbol = '+';
                    break;
                    
                case 'subtract':
                case '-':
                    result = numA - numB;
                    operationSymbol = '-';
                    break;
                    
                case 'multiply':
                case '*':
                    result = numA * numB;
                    operationSymbol = '×';
                    break;
                    
                case 'divide':
                case '/':
                    if (numB === 0) {
                        return res.status(400).json({
                            error: 'Division by zero',
                            message: 'Cannot divide by zero'
                        });
                    }
                    result = numA / numB;
                    operationSymbol = '÷';
                    break;
                    
                case 'power':
                case '^':
                    result = Math.pow(numA, numB);
                    operationSymbol = '^';
                    break;
                    
                case 'modulo':
                case '%':
                    result = numA % numB;
                    operationSymbol = '%';
                    break;
                    
                default:
                    return res.status(400).json({
                        error: 'Invalid operation',
                        message: 'Supported operations: add, subtract, multiply, divide, power, modulo',
                        supported: ['add', 'subtract', 'multiply', 'divide', 'power', 'modulo']
                    });
            }
            
            res.json({
                operation: `${numA} ${operationSymbol} ${numB}`,
                result: result,
                expression: `${numA} ${operationSymbol} ${numB} = ${result}`,
                timestamp: new Date().toISOString()
            });
            
        } catch (error) {
            res.status(500).json({
                error: 'Calculation error',
                message: error.message
            });
        }
    }
    
    // POST /api/calculate
    calculatePost(req, res) {
        try {
            const { a, b, operation } = req.body;
            
            // Используем ту же логику, что и для GET
            req.query = { a, b, operation };
            return this.calculate(req, res);
            
        } catch (error) {
            res.status(500).json({
                error: 'Calculation error',
                message: error.message
            });
        }
    }
    
    // GET /api/history - пример дополнительного маршрута
    getHistory(req, res) {
        // Здесь можно подключить базу данных
        // Для примера возвращаем фиктивные данные
        res.json({
            message: 'History endpoint - connect database for full implementation',
            recent: [
                { expression: '5 + 3 = 8', timestamp: '2024-01-15T10:30:00Z' },
                { expression: '10 × 2 = 20', timestamp: '2024-01-15T10:25:00Z' },
                { expression: '15 ÷ 3 = 5', timestamp: '2024-01-15T10:20:00Z' }
            ]
        });
    }
    
    // GET /api/operations
    getOperations(req, res) {
        res.json({
            operations: [
                { name: 'add', symbol: '+', description: 'Addition' },
                { name: 'subtract', symbol: '-', description: 'Subtraction' },
                { name: 'multiply', symbol: '×', description: 'Multiplication' },
                { name: 'divide', symbol: '÷', description: 'Division' },
                { name: 'power', symbol: '^', description: 'Exponentiation' },
                { name: 'modulo', symbol: '%', description: 'Modulo' }
            ]
        });
    }
}

module.exports = new CalculatorController();