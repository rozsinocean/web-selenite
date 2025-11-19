const create_post_form = document.getElementById("create-post-form");
const create_post_btn = document.getElementById("add-post-btn");

document.addEventListener("click", (e) => {
  if (
    create_post_form.classList.value == "" &&
    !create_post_form.contains(e.target) &&
    !create_post_btn.contains(e.target)
  ) {
    create_post_form.classList.add("hidden");
  }
});
