const create_post = document.getElementById("add-post-btn");
const create_post_container = document.getElementById("create-post-container");
const submit_post = document.getElementById("submit-post");

if (create_post) {
  create_post.addEventListener("click", (e) => {
    e.preventDefault();
    create_post_container.classList.remove("hidden");
  });
}

if (submit_post) {
  submit_post.addEventListener("click", (e) => {
    e.preventDefault();
    create_post_container.classList.add("hidden");
  });
}
