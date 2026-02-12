const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static('public'));

// Логирование
app.use((req, res, next) => {
    console.log(`${new Date().toLocaleString()} - ${req.method} ${req.url}`);
    next();
});

// База данных товаров
let products = [
    { id: 1, name: 'Смартфон Apple iPhone 17 Pro Max', price: 79990 },
    { id: 2, name: 'Ноутбук Apple MacBook Air', price: 124990 },
    { id: 3, name: 'Наушники Apple AirPods 3', price: 12990 },
    { id: 4, name: 'Планшет Apple iPad', price: 45990 },
    { id: 5, name: 'Умные часы AppleWatch', price: 19990 }
];

// CRUD операции
app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);
    product ? res.json(product) : res.status(404).json({ message: 'Товар не найден' });
});

app.post('/products', (req, res) => {
    const { name, price } = req.body;
    if (!name || !price || typeof price !== 'number' || price <= 0) {
        return res.status(400).json({ message: 'Некорректные данные' });
    }
    const newProduct = { id: Date.now(), name, price };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.put('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price } = req.body;
    const product = products.find(p => p.id === id);
    if (!product) return res.status(404).json({ message: 'Товар не найден' });
    if (!name || !price || typeof price !== 'number' || price <= 0) {
        return res.status(400).json({ message: 'Некорректные данные' });
    }
    product.name = name;
    product.price = price;
    res.json(product);
});

app.patch('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price } = req.body;
    const product = products.find(p => p.id === id);
    if (!product) return res.status(404).json({ message: 'Товар не найден' });
    if (name !== undefined) product.name = name;
    if (price !== undefined) {
        if (typeof price !== 'number' || price <= 0) {
            return res.status(400).json({ message: 'Цена должна быть положительным числом' });
        }
        product.price = price;
    }
    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = products.length;
    products = products.filter(p => p.id !== id);
    products.length < initialLength 
        ? res.json({ message: 'Товар удален' })
        : res.status(404).json({ message: 'Товар не найден' });
});

app.get('/', (req, res) => {
    res.send(`
        <h1>API управления товарами</h1>
        <p>Сервер работает! Endpoints:</p>
        <ul>
            <li>GET /products - все товары</li>
            <li>GET /products/:id - товар по ID</li>
            <li>POST /products - добавить товар</li>
            <li>PUT /products/:id - обновить товар</li>
            <li>PATCH /products/:id - частичное обновление</li>
            <li>DELETE /products/:id - удалить товар</li>
        </ul>
    `);
});

app.listen(port, () => {
    console.log(`🚀 Сервер запущен на http://localhost:${port}`);
});