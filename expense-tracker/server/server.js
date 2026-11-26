const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Крок 4: Локальні дані (імітація бази даних на сервері)
const transactions = [
    { id: 101, title: 'Кава з сервера', amount: 60, type: 'витрата', category: 'Їжа', date: '15 листопада 2026', badgeClass: 'category-badge--food', icon: 'assets/food.png' },
    { id: 102, title: 'Квиток на потяг', amount: 450, type: 'витрата', category: 'Транспорт', date: '14 листопада 2026', badgeClass: 'category-badge--transport', icon: 'assets/transport.png' },
    { id: 103, title: 'Фріланс', amount: 5000, type: 'дохід', category: 'Дохід', date: '13 листопада 2026', badgeClass: 'category-badge--income', icon: 'assets/income.jpg' },
    { id: 104, title: 'Кросівки', amount: 2500, type: 'витрата', category: 'Покупки', date: '12 листопада 2026', badgeClass: 'category-badge--shop', icon: 'assets/shop.png' },
    { id: 105, title: 'Похід у кіно', amount: 300, type: 'витрата', category: 'Інше', date: '11 листопада 2026', badgeClass: 'category-badge--other', icon: 'assets/expense.png' },
    { id: 106, title: 'Поїздка на таксі', amount: 150, type: 'витрата', category: 'Транспорт', date: '10 листопада 2026', badgeClass: 'category-badge--transport', icon: 'assets/transport.png' },
    { id: 107, title: 'Премія', amount: 3000, type: 'дохід', category: 'Дохід', date: '09 листопада 2026', badgeClass: 'category-badge--income', icon: 'assets/income.jpg' }
];

// Крок 7: Роздача статичних файлів (HTML, CSS, JS, картинки)
app.use(express.static(path.join(__dirname, '../')));

// Крок 5 та 6: Ендпоінт для списку та фільтрації
app.get('/api/transactions', (req, res) => {
    const categoryQuery = req.query.category;

    // Якщо є query-параметр ?category=..., фільтруємо на сервері
    if (categoryQuery) {
        const filtered = transactions.filter(
            t => t.category.toLowerCase() === categoryQuery.toLowerCase()
        );
        return res.json(filtered);
    }

    // Інакше повертаємо всі транзакції
    res.json(transactions);
});

// Крок 10: Обробка неіснуючих шляхів (404)
app.use((req, res) => {
    res.status(404).json({ error: 'Ресурс не знайдено' });
});

// Крок 8: Запуск сервера
app.listen(PORT, () => {
    console.log(`Сервер запущено на http://localhost:${PORT}`);
});