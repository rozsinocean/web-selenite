<form id="create-community-form" class="hidden">
    <div class="create-community-header">
        <h3><?= $translation['create_community']['title'] ?></h3>
        <button id="close-community-creation">X</button>
    </div>

    <label for="community_avatar"><?= $translation['create_community']['name']['title'] ?></label>
    <input id="community-name" name="community_name"
        placeholder="<?= $translation['create_community']['name']['description'] ?>" />

    <label for="community_avatar"><?= $translation['create_community']['avatar']['title'] ?></label>
    <input id="community-avatar" name="community_avatar" type="file" accept=".jpg,.png" />
    <label for="community-avatar"
        class="file-label"><?= $translation['create_community']['avatar']['description'] ?></label>

    <label for="community_background"><?= $translation['create_community']['background']['title'] ?></label>
    <input id="community-background" name="community_background" type="file" accept=".jpg,.png" />
    <label for="community-background"
        class="file-label"><?= $translation['create_community']['background']['description'] ?></label>

    <div class="hr"></div>

    <div class="create-community-footer">
        <button id="submit-community">
            <?= $translation['create_community']['submit'] ?>
        </button>
    </div>
</form>