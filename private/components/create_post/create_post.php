<form id="create-post-form" class="">
    <div class="create-post-header">
        <div class="flex-h">
            <img src="./public/global/img/avatar.svg" alt="Avatar image">
            <h3>Unknown</h3>
        </div>
        <div>
            <select name="exclusive" id="exclusive">
                <option value="0">the post is not exclusive</option>
                <option value="1">the post is exclusive</option>
            </select>
            <button id="close-post-creation">X</button>
        </div>
    </div>
    <textarea id="write-post" name="write_post" rows="4" cols="50" placeholder="Type here..."></textarea>
    <div class="hr"></div>
    <div class="create-post-footer">
        <input id="file-post" name="file_post" type="file" accept=".jpg,.png">
        <button id="submit-post">POST</button>
    </div>
</form>