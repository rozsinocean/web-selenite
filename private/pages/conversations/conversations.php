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
    <title><?= $translation['conversations']['page_title'] ?></title>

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
        <section class="header"><?= $translation['conversations']['page_title'] ?></section>

        <section class="content flex-v">
            <div class="info_container">
                <?php for ($j = 0; $j < 5; $j++) { ?>
                <div class="flex-h">
                    <div>
                        <h4>title</h4>
                        <p>text</p>
                    </div>
                    <div>time</div>
                </div>
                <div class="hr"></div>
                <?php }?>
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