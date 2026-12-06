/**
 * Cấu hình Telegram Bot — dữ liệu form gửi thẳng vào đây sau Submit.
 *
 * Lấy token: @BotFather → /newbot
 * Chat ID: @userinfobot hoặc nhóm (bot phải trong nhóm)
 * Yes/No: Cloudflare Worker (1 lần) — xem cloudflare-worker/HUONG-DAN.txt
 *
 * Lưu ý deploy Surge: nếu js/telegram.config.js nằm trong .surgeignore thì
 * xóa dòng đó trước khi deploy để host có file config.
 */
window.TELEGRAM_CONFIG = {
  bot_token: '8837832847:AAF4Fwt7YY2WdO46G6avTHpKzaWqOdWwK58',
  // ID Telegram CỦA BẠN (số dương) hoặc nhóm -100… — KHÔNG dùng số bot trong token
  // Lấy: nhắn bot /start → mở @userinfobot hoặc getUpdates của bot
  chat_id: '-5081055817'
};