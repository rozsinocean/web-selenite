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
    <title><?= $translation['home']['page_title'] ?></title>

    <link rel="stylesheet" id="main-theme"
        href="<?= $base ?>/public/global/css/main_<?= htmlspecialchars($theme) ?>.css" />
    <link rel="stylesheet" id="base-theme"
        href="<?= $base ?>/private/pages/<?= pathinfo(__FILE__, PATHINFO_FILENAME) ?>/<?= pathinfo(__FILE__, PATHINFO_FILENAME) . "_" . htmlspecialchars($theme) ?>.css" />
</head>

<body>
    <?php require_once "./private/components/post/post.php"; ?>
    <?php require_once "./private/components/create_post/create_post.php"; ?>
    <?php require_once "./private/components/post_visualizer/post_visualizer.php"; ?>
    <?php require_once "./private/components/navbar/navbar.php"; ?>
    <?php require_once "./private/components/warning/warning.php"; ?>

    <main>
        <section class="header">
            <div class="view-selector">
                <a id="view-all"><?= $translation['home']['view_all'] ?></a>
                <a id="view-communities"><?= $translation['home']['view_communities'] ?></a>
                <a id="view-search"><?= $translation['home']['view_search'] ?></a>
            </div>
        </section>

        <section class="content">
            <div class="post-container">
                <img class="align-center" src="<?=$base . $translation['base']['search'] ?>"
                    alt="<?= $translation['base']['search_alt'] ?>" width="40">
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