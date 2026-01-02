export default function post_template(posts_data, container) {
  const template_post = document.getElementById("post-template");
  if (!template_post) return;

  posts_data.forEach((post) => {
    const new_post = template_post.content.cloneNode(true);

    const post_div = new_post.querySelector(".post");
    post_div.id = post.post_id;

    const info_link = new_post.querySelector(".info");
    const avatar = new_post.querySelector(".small-avatar");

    if (post.community_id) {
      info_link.href = `${BASE_URL}?page=community&id=${post.community_id}`;
    } else {
      info_link.href = `${BASE_URL}?page=profile&id=${post.author_id}`;
    }

    if (post.avatar) {
      avatar.src = `data:${post.avatar_mime};base64,${post.avatar}`;
    }

    new_post.querySelector(".name").textContent = post.name || "ERROR";
    new_post.querySelector(".text").textContent = post.text || "";

    const img = new_post.querySelector(".img-content");
    if (post.image) {
      img.src = `data:${post.mime};base64,${post.image}`;
    } else {
      img.remove();
    }

    new_post.querySelector(".likes-count").textContent = post.likes || 0;
    new_post.querySelector(".comments-count").textContent = post.comments || 0;

    const like_btn = new_post.querySelector(".like-btn");
    if (post.is_liked) {
      like_btn.classList.add("liked");
    }

    container.appendChild(new_post);

    const hr_div = document.createElement("div");
    hr_div.className = "hr";
    container.appendChild(hr_div);
  });

  const end = document.createElement("p");
  end.classList.add("end");
  end.textContent = TRANSLATION.base.anywhere;
  container.appendChild(end);
}
