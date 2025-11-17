<?php
// Make sure $base and $theme exist even if opened directly
if (!isset($base)) {
    $scriptName = dirname($_SERVER['SCRIPT_NAME']);
    $base = rtrim($scriptName, '/');
}
if (!isset($theme)) {
    $theme = $_GET['theme'] ?? 'light';
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>404 - Page Not Found</title>

    <link rel="stylesheet" href="<?= $base ?>/global/css/global.css">
    <link rel="stylesheet" id="global-theme" href="<?= $base ?>/global/css/<?= htmlspecialchars($theme) ?>.css">

    <style>
    body {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100vh;
        margin: 0;
        background-color: var(--background, #f5f5f5);
        color: var(--text-color, #333);
        font-family: system-ui, sans-serif;
        text-align: center;
    }

    h1 {
        font-size: 5rem;
        margin: 0;
        color: var(--err-color, #e63946);
    }

    h2 {
        margin: 1rem 0;
        font-weight: 400;
    }

    p {
        color: var(--gray, #666);
        margin-bottom: 2rem;
    }

    button {
        background-color: var(--accent, #007bff);
        color: var(--white, #fff);
        border: none;
        border-radius: 0.5rem;
        padding: 0.8rem 1.6rem;
        font-size: 1rem;
        cursor: pointer;
        transition: background 0.2s ease;
    }

    button:hover {
        background-color: var(--accent-hover, #0056b3);
    }
    </style>
</head>

<body>
    <h1>404</h1>
    <h2>Page Not Found</h2>
    <p>Oops! The page you are looking for does not exist or has been moved.</p>

    <button type="button" onclick="window.location.href='<?= $base ?>/';">
        Go to Back
    </button>
</body>

</html>