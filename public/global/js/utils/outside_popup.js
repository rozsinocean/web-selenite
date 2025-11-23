const create_post_form = document.getElementById("create-post-form");
const create_post_btn = document.getElementById("add-post-btn");
const post_visualizer = document.querySelector(".post-visualizer");

document.addEventListener("click", (e) => {
  if (
    create_post_form.classList.value == "" &&
    !create_post_form.contains(e.target) &&
    !create_post_btn.contains(e.target)
  ) {
    create_post_form.classList.add("hidden");
  }

  // general outside click, other one in click_post_handler
  if (post_visualizer && !post_visualizer.classList.contains("hidden")) {
    const posts = document.querySelectorAll(".post");
    const clickedInsideVisualizer = post_visualizer.contains(e.target);
    const clickedInsidePost = Array.from(posts).some((post) =>
      post.contains(e.target)
    );

    if (!clickedInsideVisualizer && !clickedInsidePost) {
      post_visualizer.classList.add("hidden");
    }
  }
});
