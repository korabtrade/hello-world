"""
Конфигурация Telegram-бота Cartel Store.

Настройте ссылки на ваши соцсети, каталог и бота для заказов.
Токен бота задаётся через переменную окружения BOT_TOKEN.
"""

import os

# Telegram Bot Token (из переменной окружения)
BOT_TOKEN = os.getenv("BOT_TOKEN", "")

# ID канала, куда бот будет публиковать посты.
# Формат: "@имя_канала" или числовой ID (например, -1001234567890)
CHANNEL_ID = os.getenv("CHANNEL_ID", "")

# ID администраторов, которые могут отправлять посты через бота.
# Через запятую, например: "123456789,987654321"
ADMIN_IDS = [
    int(x.strip())
    for x in os.getenv("ADMIN_IDS", "").split(",")
    if x.strip().isdigit()
]

# ── Кнопки под постами ──────────────────────────────────────────────
# Каждая строка — это список кнопок в одном ряду.
# Формат: (текст кнопки, URL)

BUTTONS = [
    # Ряд 1 — Каталог товаров (на всю ширину)
    [
        ("\U0001f6cd\ufe0f Каталог товаров", os.getenv("URL_CATALOG", "https://t.me/your_catalog")),
    ],
    # Ряд 2 — Соцсети (две кнопки в ряд)
    [
        ("\U0001f3b5 TikTok", os.getenv("URL_TIKTOK", "https://www.tiktok.com/@your_account")),
        ("\U0001f4f7 Instagram", os.getenv("URL_INSTAGRAM", "https://www.instagram.com/your_account")),
    ],
    # Ряд 3 — Кредит
    [
        ("\U0001f4b0 Как купить в кредит?", os.getenv("URL_CREDIT", "https://t.me/your_credit_info")),
    ],
    # Ряд 4 — Отзывы
    [
        ("\U0001f4ac Отзывы", os.getenv("URL_REVIEWS", "https://t.me/your_reviews")),
    ],
    # Ряд 5 — Сделать заказ
    [
        ("\u2705 Сделать заказ", os.getenv("URL_ORDER", "https://t.me/your_order_bot")),
    ],
]
