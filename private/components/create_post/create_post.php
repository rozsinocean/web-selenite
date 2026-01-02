<template id="create-post-template">
    <form id="create-post-form">
        <div class="create-post-header">
            <div class="custom-dropdown" id="user-selector">
                <div class="flex-h selected-item">
                    <img id="avatar-create" src="<?= $base . $translation['base']['avatar'] ?>" alt="Avatar">
                    <h3 id="username-create"><?= $translation['base']['username'] ?></h3>
                    <span class="arrow-down">+</span>
                </div>

                <div class="dropdown-list" id="dropdown-list"></div>

                <input type="hidden" name="community_id" id="selected-community-id" value="null">
            </div>

            <div class="flex-h">
                <select name="exclusive" id="exclusive">
                    <option value="0"><?= $translation['create_post']['exclusive_options']['0'] ?></option>
                    <option value="1"><?= $translation['create_post']['exclusive_options']['1'] ?></option>
                </select>
                <button id="close-post-form" type="button">X</button>
            </div>
        </div>

        <textarea id="write-post" name="write_post" rows="4" cols="50"
            placeholder="<?= $translation['create_post']['textarea'] ?>"></textarea>

        <div class="hr"></div>

        <div class="create-post-footer">
            <div>
                <input id="file-post" name="file_post" type="file" accept=".jpg,.png" />
                <label for="file-post" class="file-label"><?= $translation['create_post']['file_input'] ?></label>
            </div>

            <button id="submit-post">
                <?= $translation['create_post']['submit'] ?>
            </button>
        </div>
    </form>
</template>