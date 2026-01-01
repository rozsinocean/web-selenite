<template id="change-profile-template">
    <form id="change-profile-form">
        <div class="flex-h">
            <div class="custom-dropdown" id="user-selector">
                <div class="flex-h selected-item">
                    <img id="avatar-create" src="<?= $base . $translation['base']['avatar'] ?>" alt="Avatar">
                    <h3 id="username-create"><?= $translation['base']['username'] ?></h3>
                    <span class="arrow-down">▼</span>
                </div>

                <div class="dropdown-list" id="dropdown-list"></div>

                <input type="hidden" name="community_id" id="selected-community-id" value="null">
            </div>
            <button id="close-profile-form">X</button>
        </div>

        <div class="hr"></div>

        <div class="hr"></div>

        <div class="flex-h">
            <div>
                <h4><?= $translation['definitions']['profile']['name']['title'] ?></h4>
                <p><?= $translation['definitions']['profile']['name']['sub_title'] ?></p>
            </div>
            <div class="flex-h">
                <div>
                    <input id="input-name" name="input_name" type="text"
                        placeholder="<?= $translation['definitions']['profile']['name']['input'] ?>" />
                </div>
                <button id="change-name"><?= $translation['definitions']['profile']['name']['send'] ?></button>
            </div>
        </div>

        <div class="hr"></div>

        <div class="flex-h">
            <div>
                <h4><?= $translation['definitions']['profile']['avatar']['title'] ?></h4>
                <p><?= $translation['definitions']['profile']['avatar']['sub_title'] ?></p>
            </div>
            <div class="flex-h">
                <div>
                    <input class="hidden" id="file-avatar" name="file_avatar" type="file" accept=".jpg,.png" />
                    <label for="file-avatar"
                        class="file-label"><?= $translation['definitions']['profile']['avatar']['input'] ?></label>
                </div>
                <button id="change-avatar"><?= $translation['definitions']['profile']['avatar']['send'] ?></button>
            </div>
        </div>

        <div class="hr"></div>

        <div class="flex-h">
            <div>
                <h4><?= $translation['definitions']['profile']['background']['title'] ?></h4>
                <p><?= $translation['definitions']['profile']['background']['sub_title'] ?></p>
            </div>
            <div class="flex-h">
                <div>
                    <input class="hidden" id="file-background" name="file_background" type="file" accept=".jpg,.png" />
                    <label for="file-background"
                        class="file-label"><?= $translation['definitions']['profile']['background']['input'] ?></label>
                </div>
                <button
                    id="change-background"><?= $translation['definitions']['profile']['background']['send'] ?></button>
            </div>
        </div>
    </form>
</template>