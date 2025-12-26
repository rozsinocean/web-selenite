<?php
$theme = $_COOKIE['theme'] ?? 'light';

$lang = $_COOKIE['lang'] ?? 'en';
$translation = include __DIR__ . "/../../langs/$lang.php";
?>

<!DOCTYPE html>
<html lang="<?= $lang ?>">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title><?= $translation['register']['page_title'] ?></title>

    <link rel="stylesheet" id="main-theme"
        href="<?= $base ?>/public/global/css/main_<?= htmlspecialchars($theme) ?>.css" />
    <link rel="stylesheet" id="base-theme"
        href="<?= $base ?>/private/pages/<?= pathinfo(__FILE__, PATHINFO_FILENAME) ?>/<?= pathinfo(__FILE__, PATHINFO_FILENAME) . "_" . htmlspecialchars($theme) ?>.css" />
</head>

<body>
    <?php require_once "./private/components/warning/warning.php"; ?>

    <main>
        <form id="register-form">
            <div>
                <h2><?= $translation['register']['title'] ?></h2>
                <p><?= $translation['register']['subtitle'] ?></p>
            </div>

            <div class="flex-v">
                <input type="text" name="name" placeholder="<?= $translation['register']['username'] ?>" />
                <input type="text" name="email" placeholder="<?= $translation['register']['email'] ?>" />
                <input type="password" name="password" placeholder="<?= $translation['register']['password'] ?>" />
                <input type="password" name="password_confirmation"
                    placeholder="<?= $translation['register']['confirm_password'] ?>" />
            </div>

            <div class="flex-v">
                <div>
                    <b><?= $translation['register']['birth'] ?></b>
                    <p><?= $translation['register']['birth_sub'] ?></p>
                </div>

                <div class="flex-h">
                    <input type="number" name="day" id="day" placeholder="<?= $translation['register']['day'] ?>" min=0
                        max=31 />
                    <input type="number" name="month" id="month" placeholder="<?= $translation['register']['month'] ?>"
                        min=1 max=12 />
                    <input type="number" name="year" id="year" placeholder="<?= $translation['register']['year'] ?>" />
                </div>
            </div>

            <div class="flex-h">
                <p><?= $translation['register']['signin_text'] ?></p>
                <a href="<?= $base ?>?page=login"><?= $translation['register']['signin_link'] ?></a>
            </div>

            <button><?= $translation['register']['button'] ?></button>
        </form>

        <div class="flex-h">
            <select id="theme-select" name="theme">
                <option value="light" <?php if ($theme === 'light') echo 'selected'; ?>>
                    <?= $translation['definitions']['theme']['light'] ?></option>
                <option value="dark" <?php if ($theme === 'dark') echo 'selected'; ?>>
                    <?= $translation['definitions']['theme']['dark'] ?></option>
            </select>

            <?php
                $path = __DIR__ . '/../../langs';
                $files = array_diff(scandir($path), ['.', '..']);

                $langs = [];

                foreach ($files as $file) {
                    $code = pathinfo($file, PATHINFO_FILENAME);
                    $translations = include $path . '/' . $file;

                    $displayName = $translations['definitions']['language']['name'] ?? strtoupper($code);

                    $langs[$code] = $displayName;
                }
            ?>

            <select id="lang-select" name="lang">
                <?php foreach ($langs as $code => $name): ?>
                <option value="<?= $code ?>" <?= ($lang === $code) ? 'selected' : '' ?>><?= $name ?></option>
                <?php endforeach; ?>
            </select>
        </div>
    </main>
</body>

<script>
const BASE_URL = "<?= $base ?>";
const URL = "<?= URL ?>";
const TRANSLATION = <?php echo json_encode($translation); ?>;
</script>

<script type="module" src="<?= $base ?>/public/global/js/main.js"></script>
<script type="module"
    src="<?= $base ?>/public/pages/<?= pathinfo(__FILE__, PATHINFO_FILENAME) ?>/main_<?= pathinfo(__FILE__, PATHINFO_FILENAME) ?>.js">
</script>

</html>