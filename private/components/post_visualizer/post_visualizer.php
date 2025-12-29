<template id="post-visualizer-template">
    <div class="post-visualizer flex-v">
        <div id="info-post" class="flex-v"></div>
        <div class="hr"></div>
        <div id="comments">
            <div class="flex-h">
                <input type="text" name="comment" id="comment"
                    placeholder="<?= $translation['post_visualizer']['write'] ?>">
                <button id="send-comment"><?= $translation['post_visualizer']['send'] ?></button>
            </div>
            <div id="user-created-comments"></div>
            <div id="all-comments" class="align-center"><?= $translation['post_visualizer']['no_comments'] ?></div>
        </div>
    </div>
</template>