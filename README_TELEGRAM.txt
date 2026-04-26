Куда приходят заявки

Форма отправляет данные сначала в /lead.php. Этот файл отправляет заявку в Telegram.
Если /lead.php недоступен, script.js пробует запасной путь /api/lead.

Как подключить Telegram:
1. Откройте @BotFather в Telegram и создайте нового бота командой /newbot.
2. Скопируйте токен бота.
3. Напишите любое сообщение вашему боту.
4. Узнайте chat_id через ссылку:
   https://api.telegram.org/botВАШ_ТОКЕН/getUpdates
5. Вариант для обычного PHP-хостинга:
   откройте lead.php и замените:
   PASTE_TELEGRAM_BOT_TOKEN_HERE
   PASTE_TELEGRAM_CHAT_ID_HERE
6. Вариант для Vercel/Render:
   добавьте переменные окружения TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID.

Что усилено:
- SEO title, description, keywords, Open Graph.
- Сильное УТП на первом экране.
- Блок цен-ориентиров.
- Блок доверия: договор, смета, без 100% предоплаты.
- Форма передает тип проекта: кухня, шкаф-купе, гардеробная.
- Мобильная нижняя панель: WhatsApp, звонок, расчет.

Что нужно заменить перед запуском:
- Номер телефона +7 (918) 555-55-55 на реальный.
- Telegram username your_username на реальный.
- Домен https://margo-furniture.ru/ на ваш домен в index.html, robots.txt, sitemap.xml.
- Позже заменить фотографии на реальные работы.
