"""
Telegram-бот для Cartel Store.

Публикует новости в канал с инлайн-кнопками (соцсети, каталог, заказ).
Администратор отправляет боту текст / фото / видео / документ —
бот пересылает в канал с кнопками.
"""

import logging
import sys

from telegram import InlineKeyboardButton, InlineKeyboardMarkup, Update
from telegram.ext import (
    Application,
    CommandHandler,
    ContextTypes,
    MessageHandler,
    filters,
)

from config import ADMIN_IDS, BOT_TOKEN, BUTTONS, CHANNEL_ID

logging.basicConfig(
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    level=logging.INFO,
)
logger = logging.getLogger(__name__)


def build_keyboard() -> InlineKeyboardMarkup:
    """Собирает инлайн-клавиатуру из конфига."""
    keyboard = [
        [InlineKeyboardButton(text=text, url=url) for text, url in row]
        for row in BUTTONS
    ]
    return InlineKeyboardMarkup(keyboard)


def is_admin(user_id: int) -> bool:
    """Проверяет, является ли пользователь администратором."""
    return user_id in ADMIN_IDS


# ── Обработчики ──────────────────────────────────────────────────────


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Команда /start."""
    if not update.effective_user:
        return
    user_id = update.effective_user.id
    if is_admin(user_id):
        await update.message.reply_text(
            "Привет, админ! \U0001f44b\n\n"
            "Отправь мне текст, фото, видео или документ — "
            "я опубликую его в канал с кнопками.\n\n"
            f"Твой user ID: {user_id}"
        )
    else:
        await update.message.reply_text(
            f"Привет! Этот бот управляет каналом Cartel Store.\n"
            f"Твой user ID: {user_id}"
        )


async def help_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Команда /help."""
    await update.message.reply_text(
        "Команды:\n"
        "/start — Начало работы\n"
        "/help — Справка\n"
        "/post <текст> — Опубликовать текстовый пост в канал\n\n"
        "Или просто отправь мне фото/видео/документ с подписью — "
        "я опубликую его в канал с кнопками."
    )


async def post_command(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Команда /post <текст> — публикует текстовый пост в канал."""
    if not is_admin(update.effective_user.id):
        await update.message.reply_text("У вас нет прав для публикации.")
        return

    text = update.message.text.partition("/post")[2].strip()
    if not text:
        await update.message.reply_text("Использование: /post <текст поста>")
        return

    keyboard = build_keyboard()
    try:
        await context.bot.send_message(
            chat_id=CHANNEL_ID,
            text=text,
            reply_markup=keyboard,
            parse_mode="HTML",
        )
        await update.message.reply_text("\u2705 Пост опубликован в канал!")
    except Exception as e:
        logger.error("Ошибка публикации: %s", e)
        await update.message.reply_text(f"\u274c Ошибка: {e}")


async def handle_photo(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Обработка фото — публикует в канал с подписью и кнопками."""
    if not is_admin(update.effective_user.id):
        await update.message.reply_text("У вас нет прав для публикации.")
        return

    keyboard = build_keyboard()
    photo = update.message.photo[-1]  # наибольший размер
    caption = update.message.caption or ""

    try:
        await context.bot.send_photo(
            chat_id=CHANNEL_ID,
            photo=photo.file_id,
            caption=caption,
            reply_markup=keyboard,
            parse_mode="HTML",
        )
        await update.message.reply_text("\u2705 Фото опубликовано в канал!")
    except Exception as e:
        logger.error("Ошибка публикации фото: %s", e)
        await update.message.reply_text(f"\u274c Ошибка: {e}")


async def handle_video(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Обработка видео — публикует в канал с подписью и кнопками."""
    if not is_admin(update.effective_user.id):
        await update.message.reply_text("У вас нет прав для публикации.")
        return

    keyboard = build_keyboard()
    video = update.message.video
    caption = update.message.caption or ""

    try:
        await context.bot.send_video(
            chat_id=CHANNEL_ID,
            video=video.file_id,
            caption=caption,
            reply_markup=keyboard,
            parse_mode="HTML",
        )
        await update.message.reply_text("\u2705 Видео опубликовано в канал!")
    except Exception as e:
        logger.error("Ошибка публикации видео: %s", e)
        await update.message.reply_text(f"\u274c Ошибка: {e}")


async def handle_document(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Обработка документа — публикует в канал с подписью и кнопками."""
    if not is_admin(update.effective_user.id):
        await update.message.reply_text("У вас нет прав для публикации.")
        return

    keyboard = build_keyboard()
    document = update.message.document
    caption = update.message.caption or ""

    try:
        await context.bot.send_document(
            chat_id=CHANNEL_ID,
            document=document.file_id,
            caption=caption,
            reply_markup=keyboard,
            parse_mode="HTML",
        )
        await update.message.reply_text("\u2705 Документ опубликован в канал!")
    except Exception as e:
        logger.error("Ошибка публикации документа: %s", e)
        await update.message.reply_text(f"\u274c Ошибка: {e}")


async def handle_text(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Обработка обычного текста — публикует как пост в канал."""
    if not is_admin(update.effective_user.id):
        await update.message.reply_text("У вас нет прав для публикации.")
        return

    keyboard = build_keyboard()
    text = update.message.text

    try:
        await context.bot.send_message(
            chat_id=CHANNEL_ID,
            text=text,
            reply_markup=keyboard,
            parse_mode="HTML",
        )
        await update.message.reply_text("\u2705 Пост опубликован в канал!")
    except Exception as e:
        logger.error("Ошибка публикации: %s", e)
        await update.message.reply_text(f"\u274c Ошибка: {e}")


def main() -> None:
    """Запуск бота."""
    if not BOT_TOKEN:
        logger.error("BOT_TOKEN не задан! Установите переменную окружения BOT_TOKEN.")
        sys.exit(1)

    if not CHANNEL_ID:
        logger.error("CHANNEL_ID не задан! Установите переменную окружения CHANNEL_ID.")
        sys.exit(1)

    app = Application.builder().token(BOT_TOKEN).build()

    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("help", help_cmd))
    app.add_handler(CommandHandler("post", post_command))
    app.add_handler(MessageHandler(filters.PHOTO & ~filters.COMMAND, handle_photo))
    app.add_handler(MessageHandler(filters.VIDEO & ~filters.COMMAND, handle_video))
    app.add_handler(MessageHandler(filters.Document.ALL & ~filters.COMMAND, handle_document))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_text))

    logger.info("Бот запущен!")
    app.run_polling(allowed_updates=Update.ALL_TYPES)


if __name__ == "__main__":
    main()
