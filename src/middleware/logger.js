const logger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.url;
    const query = JSON.stringify(req.query);
    const body = JSON.stringify(req.body);
    
    console.log(`[${timestamp}] ${method} ${url}`);
    console.log(`   Query: ${query}`);
    console.log(`   Body: ${body}`);
    
    // Добавляем информацию в response headers
    res.setHeader('X-Request-Time', timestamp);
    
    next();
};

module.exports = logger;