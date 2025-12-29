<template id="create-community-template">
    <form id="create-community-form">
        <div class="create-community-header">
            <div>
                <h3><?= $translation['create_community']['title'] ?></h3>
                <p><?= $translation['create_community']['description'] ?></p>
            </div>
            <button id="close-community-form">X</button>
        </div>

        <div class="flex-v">
            <div><?= $translation['create_community']['name']['title'] ?></div>
            <input id="community-name" name="community_name"
                placeholder="<?= $translation['create_community']['name']['description'] ?>" />

            <div class="flex-h">
                <div class="flex-v">
                    <div><?= $translation['create_community']['avatar']['title'] ?></div>
                    <input id="community-avatar" name="community_avatar" type="file" accept=".jpg,.png" />
                    <label for="community-avatar"
                        class="file-label"><?= $translation['create_community']['avatar']['description'] ?></label>
                </div>
            </div>

            <div class="flex-h">
                <div class="flex-v">
                    <div><?= $translation['create_community']['background']['title'] ?></div>
                    <input id="community-background" name="community_background" type="file" accept=".jpg,.png" />
                    <label for="community-background"
                        class="file-label"><?= $translation['create_community']['background']['description'] ?></label>
                </div>
            </div>
        </div>

        <div class="hr"></div>

        <div class="create-community-footer">
            <button id="submit-community">
                <?= $translation['create_community']['submit'] ?>
            </button>
        </div>
    </form>
</template>