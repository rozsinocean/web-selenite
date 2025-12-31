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
    <title><?= $translation['definitions']['page_title'] ?></title>

    <link rel="stylesheet" id="main-theme"
        href="<?= $base ?>/public/global/css/main_<?= htmlspecialchars($theme) ?>.css" />
    <link rel="stylesheet" id="base-theme"
        href="<?= $base ?>/private/pages/<?= pathinfo(__FILE__, PATHINFO_FILENAME) ?>/<?= pathinfo(__FILE__, PATHINFO_FILENAME) . "_" . htmlspecialchars($theme) ?>.css" />
</head>


<body>
    <?php require_once "./private/components/create_post/create_post.php"; ?>
    <?php require_once "./private/components/navbar/navbar.php"; ?>
    <?php require_once "./private/components/warning/warning.php"; ?>

    <main>
        <section class="header"><?= $translation['definitions']['page_title'] ?></section>

        <section class="content flex-v">
            <div class="info_container">
                <div class="flex-h">
                    <div>
                        <h4><?= $translation['definitions']['theme']['title'] ?></h4>
                        <p><?= $translation['definitions']['theme']['sub_title'] ?></p>
                    </div>
                    <select id="theme-select" name="theme">
                        <option value="light" <?php if ($theme === 'light') echo 'selected'; ?>>
                            <?= $translation['definitions']['theme']['light'] ?></option>
                        <option value="dark" <?php if ($theme === 'dark') echo 'selected'; ?>>
                            <?= $translation['definitions']['theme']['dark'] ?></option>
                    </select>
                </div>
                <div class="hr"></div>
                <div class="flex-h">
                    <div>
                        <h4><?= $translation['definitions']['language']['title'] ?></h4>
                        <p><?= $translation['definitions']['language']['sub_title'] ?></p>
                    </div>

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

                <div class="hr"></div>
                <div>
                    <h4><?= $translation['definitions']['profile'] ?></h4>
                </div>
                <div class="hr"></div>

                <div class="flex-h">
                    <div>
                        <h4><?= $translation['definitions']['name']['title'] ?></h4>
                        <p><?= $translation['definitions']['name']['sub_title'] ?></p>
                    </div>
                    <div class="flex-h">
                        <div>
                            <input id="input-name" name="input_name" type="text"
                                placeholder="<?= $translation['definitions']['name']['input'] ?>" />
                        </div>
                        <button id="change-name"><?= $translation['definitions']['name']['send'] ?></button>
                    </div>
                </div>

                <div class="hr"></div>

                <div class="flex-h">
                    <div>
                        <h4><?= $translation['definitions']['avatar']['title'] ?></h4>
                        <p><?= $translation['definitions']['avatar']['sub_title'] ?></p>
                    </div>
                    <div class="flex-h">
                        <div>
                            <input class="hidden" id="file-avatar" name="file_avatar" type="file" accept=".jpg,.png" />
                            <label for="file-avatar"
                                class="file-label"><?= $translation['definitions']['avatar']['input'] ?></label>
                        </div>
                        <button id="change-avatar"><?= $translation['definitions']['avatar']['send'] ?></button>
                    </div>
                </div>

                <div class="hr"></div>

                <div class="flex-h">
                    <div>
                        <h4><?= $translation['definitions']['background']['title'] ?></h4>
                        <p><?= $translation['definitions']['background']['sub_title'] ?></p>
                    </div>
                    <div class="flex-h">
                        <div>
                            <input class="hidden" id="file-background" name="file_background" type="file"
                                accept=".jpg,.png" />
                            <label for="file-background"
                                class="file-label"><?= $translation['definitions']['background']['input'] ?></label>
                        </div>
                        <button id="change-background"><?= $translation['definitions']['background']['send'] ?></button>
                    </div>
                </div>

                <div class="hr"></div>

                <div class="end">
                    <button id="logout-btn"><?= $translation['definitions']['signout'] ?></button>
                </div>
            </div>
        </section>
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