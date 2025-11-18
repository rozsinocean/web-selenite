const create_post = document.getElementById("add-post-btn");
const create_post_form = document.getElementById("create-post-form");
const submit_post = document.getElementById("submit-post");
const close_post_creation = document.getElementById("close-post-creation");

if (create_post) {
  create_post.addEventListener("click", (e) => {
    e.preventDefault();
    create_post_form.classList.remove("hidden");
  });
}

if (close_post_creation) {
  close_post_creation.addEventListener("click", (e) => {
    e.preventDefault();
    create_post_form.classList.add("hidden");
  });
}

if (submit_post) {
  submit_post.addEventListener("click", (e) => {});
}
