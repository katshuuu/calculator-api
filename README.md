#  Calculator API with Express.js

Современный калькулятор с RESTful API, построенный на Express.js. Контрольная работа по Node.js/Express.js с полным соответствием всем требованиям.

![Calculator Interface](screenshots/main.png)

## ✨ Особенности

- **🎨 Современный дизайн** - Glassmorphism эффект, адаптивная верстка
- **⚡ Полноценный REST API** - GET/POST методы, валидация, обработка ошибок
- **🔧 Архитектура MVC** - Разделение логики на контроллеры и маршруты
- **📊 Middleware логирование** - Кастомный логгер всех запросов
- **⌨️ Интерактивный интерфейс** - Поддержка клавиатуры, анимации
- **📱 Адаптивный дизайн** - Работает на всех устройствах

## 🚀 Быстрый старт

### Предварительные требования
- Node.js 14+
- npm или yarn

### Установка и запуск

```bash
# Клонировать репозиторий
git clone https://github.com/katshuuu/calculator-api.git
cd calculator-api

# Установить зависимости
npm install

# Запустить сервер в режиме разработки
npm run dev

# Или запустить в production режиме
npm start
```

После запуска откройте: [http://localhost:3000](http://localhost:3000)

## 📁 Структура проекта

```
calculator-api/
├── public/                    # Статические файлы фронтенда
│   ├── index.html            # Главная страница
│   ├── style.css             # Стили (Glassmorphism, градиенты)
│   └── script.js             # Логика калькулятора и API
├── src/
│   ├── controllers/          # Контроллеры бизнес-логики
│   │   └── calculatorController.js
│   ├── routes/               # Маршруты Express
│   │   └── calculatorRoutes.js
│   ├── middleware/           # Кастомные middleware
│   │   └── logger.js
│   └── app.js               # Основной файл приложения
├── package.json
├── README.md
└── .gitignore
```

## 📡 API Endpoints

### 🟢 GET `/api/calculate`
Выполняет вычисление через query parameters.

**Пример запроса:**
```bash
GET /api/calculate?a=10&b=5&operation=multiply
```

**Ответ:**
```json
{
  "operation": "10 × 5",
  "result": 50,
  "expression": "10 × 5 = 50",
  "timestamp": "2024-12-11T10:30:00.000Z"
}
```

### 🟡 POST `/api/calculate`
Выполняет вычисление через JSON body.

**Пример запроса:**
```json
POST /api/calculate
{
  "a": 15,
  "b": 3,
  "operation": "divide"
}
```

### 🔵 GET `/api/operations`
Возвращает список доступных операций.

**Ответ:**
```json
{
  "operations": [
    {"name": "add", "symbol": "+", "description": "Сложение"},
    {"name": "subtract", "symbol": "-", "description": "Вычитание"},
    {"name": "multiply", "symbol": "×", "description": "Умножение"},
    {"name": "divide", "symbol": "÷", "description": "Деление"},
    {"name": "power", "symbol": "^", "description": "Возведение в степень"},
    {"name": "modulo", "symbol": "%", "description": "Остаток от деления"}
  ]
}
```

### 🟣 GET `/api/health`
Проверка статуса сервера.

**Ответ:**
```json
{
  "status": "healthy",
  "timestamp": "2024-12-11T10:30:00.000Z",
  "service": "Calculator API"
}
```

## 🎨 Интерфейс калькулятора

### Функциональность
- **Базовые операции**: +, -, ×, ÷
- **Расширенные операции**: ^ (степень), % (остаток)
- **Поддержка клавиатуры**: цифры, операции, Enter, Backspace, Escape
- **Интерактивный дизайн**: hover-эффекты, анимации
- **API тестирование**: прямое тестирование GET/POST запросов
- **Валидация**: проверка ввода, обработка ошибок

### Особенности дизайна
- **Glassmorphism**: эффект матового стекла
- **Градиенты**: яркие цветовые переходы
- **Адаптивность**: корректное отображение на мобильных устройствах
- **Интерактивность**: плавные анимации, feedback при нажатиях

## 🔧 Технологии

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - веб-фреймворк
- **CORS** - обработка кросс-доменных запросов

### Frontend
- **Vanilla JavaScript** - чистая логика без фреймворков
- **CSS3** - Grid, Flexbox, Variables, Animations
- **HTML5** - семантическая разметка

### Стилизация
- **Custom Properties (CSS Variables)** - централизованное управление цветами
- **Glassmorphism** - современный дизайн-тренд
- **Gradients** - градиентные фоны и кнопки
- **Responsive Design** - медиа-запросы для адаптивности

## 📝 Middleware

### Кастомный Logger
Логирует все входящие запросы с timestamp, методом, URL и параметрами:

```javascript
// Пример лога
[2024-12-11T10:30:00.000Z] GET /api/calculate?a=5&b=3&operation=add
   Query: {"a":"5","b":"3","operation":"add"}
   Body: {}
```

## ✅ Выполненные требования контрольной работы

| Требование | Статус | Комментарий |
|------------|--------|-------------|
| Express сервер | ✅ | Полноценный сервер с настройками |
| Маршруты GET/POST | ✅ | `/api/calculate` с двумя методами |
| Работа с параметрами | ✅ | `req.query` и `req.body` |
| Обработка тела запроса | ✅ | `express.json()`, `express.urlencoded()` |
| Кастомный middleware | ✅ | Логгер всех запросов |
| Статические файлы | ✅ | `express.static('public')` |
| MVC архитектура | ✅ | controllers/, routes/ |
| Структурированный репозиторий | ✅ | GitHub с README и скриншотами |
| Современный дизайн | ✅ | Glassmorphism, градиенты, анимации |

## 🐛 Отладка и тестирование

### Проверка работоспособности API

```bash
# Проверка здоровья сервера
curl http://localhost:3000/api/health

# Пример GET запроса
curl "http://localhost:3000/api/calculate?a=10&b=5&operation=add"

# Пример POST запроса
curl -X POST http://localhost:3000/api/calculate \
  -H "Content-Type: application/json" \
  -d '{"a":10,"b":5,"operation":"multiply"}'
```

### Логирование
Сервер логирует все запросы в консоль. Для просмотра логов:

```bash
npm run dev  # Запускает nodemon с выводом логов
```

## 📱 Скриншоты

| Главная страница | API Интерфейс | Мобильная версия |
|-----------------|---------------|------------------|
| ![Главная](screenshots/main.png) | ![API](screenshots/api.png) | ![Мобильная](screenshots/mobile.png) |

## 🚀 Развертывание

### На локальной машине
```bash
git clone https://github.com/katshuuu/calculator-api.git
cd calculator-api
npm install
npm start
```

### На хостинге (Heroku, Render, Railway)
1. Создайте аккаунт на выбранном хостинге
2. Подключите репозиторий
3. Настройте переменные окружения (если нужны)
4. Деплой автоматический при push в main

## 📄 Зависимости

### Production
```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5"
}
```

### Development
```json
{
  "nodemon": "^3.0.1"
}
```

## 🔮 Планы по развитию

1. **База данных** - сохранение истории вычислений
2. **Аутентификация** - пользовательские сессии
3. **Дополнительные операции** - тригонометрия, логарифмы
4. **Темы оформления** - светлая/темная тема
5. **Экспорт истории** - PDF, CSV
6. **Мобильное приложение** - React Native версия

## 👨‍💻 Автор

**katshuuu** - Контрольная работа по Express.js

- GitHub: [@katshuuu](https://github.com/katshuuu)
- Проект: [Calculator API](https://github.com/katshuuu/calculator-api)

## 📄 Лицензия

Этот проект создан для образовательных целей. Свободное использование и модификация разрешены.

---

*Контрольная работа по Express.js выполнена со всеми требованиями. Декабрь 2024.*