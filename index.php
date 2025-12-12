<?php
require_once('./config.php');

$scriptName = dirname($_SERVER['SCRIPT_NAME']);
$base = rtrim($scriptName, '/');

$page = isset($_GET['page']) ? $_GET['page'] : 'home';

$routes = [
    'home'          => 'private/pages/home/home.php',
    'login'         => 'private/pages/login/login.php',
    'register'      => 'private/pages/register/register.php',
    'conversations' => 'private/pages/conversations/conversations.php',
    'notifications' => 'private/pages/notifications/notifications.php',
    'definitions'   => 'private/pages/definitions/definitions.php',
    'profile'     => 'private/pages/profile/profile.php',
    'community'     => 'private/pages/profile/profile.php',
];

// Handle routes
if (isset($routes[$page])) {
    require __DIR__ . '/' . $routes[$page];
} elseif ($page === 'profile' || $page === 'community') {
    if (isset($_GET['id']) && ctype_digit($_GET['id'])) {
        require __DIR__ . '/' . $routes[$page];
    } else {
        http_response_code(404);
        require __DIR__ . '/private/pages/404/404.php';
    }
} else {
    http_response_code(404);
    require __DIR__ . '/private/pages/404/404.php';
}