const express = require('express');
const serverless = require('serverless-http');

const app = express();
const router = express.Router();

// Ваші дані
const transactions = [
    { id: 101, title: 'Кава з сервера', amount: 60, type: 'витрата', category: 'Їжа', date: '15 листопада 2026', badgeClass: 'category-badge--food', icon: 'assets/food.png' },
    { id: 102, title: 'Квиток на потяг', amount: 450, type: 'витрата', category: 'Транспорт', date: '14 листопада 2026', badgeClass: 'category-badge--transport', icon: 'assets/transport.png' },
    { id: 103, title: 'Фріланс', amount: 5000, type: 'дохід', category: 'Дохід', date: '13 листопада 2026', badgeClass: 'category-badge--income', icon: 'assets/income.jpg' },
    { id: 104, title: 'Кросівки', amount: 2500, type: 'витрата', category: 'Покупки', date: '12 листопада 2026', badgeClass: 'category-badge--shop', icon: 'assets/shop.png' },
    { id: 105, title: 'Похід у кіно', amount: 300, type: 'витрата', category: 'Інше', date: '11 листопада 2026', badgeClass: 'category-badge--other', icon: 'assets/expense.png' },
    { id: 106, title: 'Поїздка на таксі', amount: 150, type: 'витрата', category: 'Транспорт', date: '10 листопада 2026', badgeClass: 'category-badge--transport', icon: 'assets/transport.png' },
    { id: 107, title: 'Премія', amount: 3000, type: 'дохід', category: 'Дохід', date: '09 листопада 2026', badgeClass: 'category-badge--income', icon: 'assets/income.jpg' }
];

// Ендпоінт
router.get('/transactions', (req, res) => {
    const categoryQuery = req.query.category;
    if (categoryQuery) {
        const filtered = transactions.filter(
            t => t.category.toLowerCase() === categoryQuery.toLowerCase()
        );
        return res.json(filtered);
    }
    res.json(transactions);
});

// Прив'язуємо роутер до можливих варіантів шляху
app.use('/.netlify/functions/api', router); // Стандартний шлях Netlify
app.use('/api', router);                    // Якщо Netlify обрізає префікс
app.use('/', router);                       // На всяк випадок

// Обробка 404 (додано вивід шляху для діагностики)
app.use((req, res) => {
    res.status(404).json({ error: 'Ресурс не знайдено', actualPath: req.url });
});

module.exports.handler = serverless(app);