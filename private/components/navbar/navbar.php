<nav>
    <div class="flex-v">
        <a id="profile-link" href="<?= $base ?>" class="info">
            <img id="avatar" src="<?= $base . $translation['base']['avatar'] ?>"
                alt="<?= $translation['base']['avatar_alt'] ?>" />
            <h3 id="username"><?= $translation['base']['username'] ?></h3>
        </a>

        <ul>
            <li><a href="<?= $base ?>"><?= $translation['navbar']['home'] ?></a></li>
            <li><a href="<?= $base ?>?page=conversations"><?= $translation['navbar']['conversation'] ?></a></li>
            <li><a href="<?= $base ?>?page=notifications"><?= $translation['navbar']['notification'] ?></a></li>
            <li><a href="<?= $base ?>?page=definitions"><?= $translation['navbar']['definition'] ?></a></li>
        </ul>
    </div>

    <div class="flex-v">
        <button id="add-post-btn"><?= $translation['navbar']['add_post'] ?></button>
        <button id="logout-btn"><?= $translation['navbar']['signout'] ?></button>
    </div>
</nav>