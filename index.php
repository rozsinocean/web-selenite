<?php
$scriptName = dirname($_SERVER['SCRIPT_NAME']);
$base = rtrim($scriptName, '/');

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = str_replace($base, '', rtrim($uri, '/'));
$path = $path === '' ? '/' : $path; 

$routes = [
    '/'         => 'private/pages/home/home.php',
    '/home'  => 'private/pages/home/home.php',
    '/login'    => 'private/pages/login/login.php',
    '/register' => 'private/pages/register/register.php',
    '/conversations'  => 'private/pages/conversations/conversations.php',
    '/notifications'  => 'private/pages/notifications/notifications.php',
    '/definitions'  => 'private/pages/definitions/definitions.php',
];

if (isset($routes[$path])) {
    require __DIR__ . '/' . $routes[$path];
} elseif (preg_match("#^/profile/(\d+)$#", $path, $matches)) {
    $userId = (int)$matches[1];
    $_GET['id'] = $userId;
    require __DIR__ . '/private/pages/profile/profile.php';
} elseif (preg_match("#^/community/(\d+)$#", $path, $matches)) {
    $communityId = (int)$matches[1];
    $_GET['id'] = $communityId;
    require __DIR__ . '/private/pages/profile/profile.php';
} else {
    http_response_code(404);
    require __DIR__ . '/private/pages/404/404.php';
}