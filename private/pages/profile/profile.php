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
    <title><?= $translation['profile']['page_title'] ?></title>

    <link rel="stylesheet" id="main-theme"
        href="<?= $base ?>/public/global/css/main_<?= htmlspecialchars($theme) ?>.css" />
    <link rel="stylesheet" id="base-theme"
        href="<?= $base ?>/private/pages/<?= pathinfo(__FILE__, PATHINFO_FILENAME) ?>/<?= pathinfo(__FILE__, PATHINFO_FILENAME) . "_" . htmlspecialchars($theme) ?>.css" />
</head>


<body>
    <?php require_once "./private/components/create_post/create_post.php"; ?>
    <?php require_once "./private/components/navbar/navbar.php"; ?>

    <main>
        <section class="header">
            <img src="" alt="">
            <img src="" alt="">
            <h2>Name</h2>
        </section>

        <section class="content flex-v">
            <div class="view-selector">
                <a href="http://"><?= $translation['profile']['view_all'] ?></a>
                <a href="http://"><?= $translation['profile']['view_communities'] ?></a>
                <a href="http://"><?= $translation['profile']['view_likes'] ?></a>
            </div>

            <div class="post-container">
                <?php for ($j = 0; $j < 5; $j++) { ?>
                <div class="post flex-v">
                    <div class="info">
                        <img src="" alt="">
                        <h3>ERROR</h3>
                    </div>
                    <div>text</div>
                    <img src="" alt="" class="img-content">
                    <div class="flex-h">
                        <div class="flex-h">
                            <img src="" alt="">
                            <div>0</div>
                        </div>
                        <div class="flex-h">
                            <img src="" alt="">
                            <div>0</div>
                        </div>
                    </div>
                </div>
                <div class="hr"></div>
                <?php }?>
            </div>
        </section>
    </main>
</body>

<script>
const BASE_URL = "<?= $base ?>";
</script>

<script type="module" src="<?= $base ?>/public/global/js/main.js"></script>
<script type="module"
    src="<?= $base ?>/public/pages/<?= pathinfo(__FILE__, PATHINFO_FILENAME) ?>/main_<?= pathinfo(__FILE__, PATHINFO_FILENAME) ?>.js">
</script>

</html>