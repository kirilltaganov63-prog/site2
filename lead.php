<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['ok'=>false]); exit; }

$input = json_decode(file_get_contents('php://input'), true);
$phone = trim($input['phone'] ?? '');
$page = trim($input['page'] ?? '');
if (mb_strlen($phone) < 10) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'bad_phone']); exit; }

// Впишите сюда данные от BotFather и ваш chat_id, если сайт на PHP-хостинге.
$token = getenv('TELEGRAM_BOT_TOKEN') ?: 'PASTE_TELEGRAM_BOT_TOKEN_HERE';
$chatId = getenv('TELEGRAM_CHAT_ID') ?: 'PASTE_TELEGRAM_CHAT_ID_HERE';

$text = "🪑 Новая заявка с сайта Марго\n📞 Телефон: {$phone}\n🌐 Страница: {$page}\n🕒 " . date('d.m.Y H:i:s');

if (strpos($token, 'PASTE_') === 0 || strpos($chatId, 'PASTE_') === 0) {
  http_response_code(500);
  echo json_encode(['ok'=>false,'error'=>'telegram_not_configured']);
  exit;
}

$url = "https://api.telegram.org/bot{$token}/sendMessage";
$payload = ['chat_id'=>$chatId, 'text'=>$text];
$options = ['http'=>['header'=>"Content-Type: application/json\r\n", 'method'=>'POST', 'content'=>json_encode($payload, JSON_UNESCAPED_UNICODE), 'timeout'=>10]];
$result = @file_get_contents($url, false, stream_context_create($options));
if ($result === false) { http_response_code(502); echo json_encode(['ok'=>false]); exit; }
echo json_encode(['ok'=>true]);
