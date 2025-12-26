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
    <link rel="stylesheet" id="base-theme"
        href="<?= $base ?>/private/pages/<?= pathinfo(__FILE__, PATHINFO_FILENAME) ?>/banner.css" />
</head>


<body>
    <?php require_once "./private/components/navbar/navbar.php"; ?>
    <?php require_once "./private/components/post/post.php"; ?>
    <?php require_once "./private/components/warning/warning.php"; ?>
    <?php require_once "./private/components/create_post/create_post.php"; ?>
    <?php require_once "./private/components/post_visualizer/post_visualizer.php"; ?>
    <?php require_once "./private/components/create_community/create_community.php"; ?>

    <main>
        <section class="header" id="header-name">NOME</section>

        <section class="content flex-v">
            <section class="banner">
                <img id="profile-background" src="<?= $base . $translation['base']['background'] ?>"
                    alt="<?= $translation['base']['background_alt'] ?>">
                <div class="flex-h">
                    <img id="profile-avatar" src="<?= $base . $translation['base']['avatar'] ?>"
                        alt="<?= $translation['base']['avatar_alt'] ?>">
                    <div class="flex-v">
                        <h2 id="profile-name"><?= $translation['base']['username'] ?></h2>
                        <button id="follow-btn"><?= $translation['profile']['follows'] ?>
                            [<span id="followers-count">0</span>]</button>
                    </div>
                </div>
            </section>

            <section class="bottom">
                <div class="view-selector">
                    <a id="view-all"><?= $translation['profile']['view_all'] ?></a>
                    <a id="view-communities"><?= $translation['profile']['view_communities'] ?></a>
                    <a id="view-search"><?= $translation['profile']['view_likes'] ?></a>
                </div>

                <div class="post-container">
                    <img class="align-center" src="<?= $base . $translation['base']['search'] ?>"
                        alt="<?= $translation['base']['search_alt'] ?>" width="40">
                </div>
            </section>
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