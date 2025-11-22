<form id="create-community-form" class="hidden">
    <div class="create-community-header">
        <h3>CREATE</h3>
        <button id="close-community-creation">X</button>
    </div>

    <label for="community_avatar">Name</label>
    <input id="community-name" name="community_name" placeholder="Write name here..." />

    <label for="community_avatar">Avatar</label>
    <input id="community-avatar" name="community_avatar" type="file" accept=".jpg,.png"
        placeholder="<?= $translation['create_community']['file_input'] ?>">

    <label for="community_background">background</label>
    <input id="community-background" name="community_background" type="file" accept=".jpg,.png"
        placeholder="<?= $translation['create_community']['file_input'] ?>">

    <div class="hr"></div>

    <div class="create-community-footer">
        <button id="submit-community">
            <?= $translation['create_community']['submit'] ?>
        </button>
    </div>
</form>