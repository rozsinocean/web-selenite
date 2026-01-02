import getCookie from "../../global/js/utils/read_cookie.js";
import { warning_err } from "../../global/js/warnings.js";
import { refreshMessagesOnly } from "./get_curr_conversation.js";

export async function sendMessage(form, conversation) {
  const token = getCookie("authToken");

  form.onsubmit = async (e) => {
    e.preventDefault();

    const text_input = form.querySelector('input[type="text"]');
    const text = text_input.value.trim();

    const preview_image =
      form.parentElement.querySelector("#image-preview img");
    const has_image =
      preview_image &&
      preview_image.src &&
      preview_image.src.startsWith("data:image");

    const b64 = has_image ? preview_image.src.split(",")[1] : null;
    const mime = has_image
      ? preview_image.src.split(";")[0].split(":")[1]
      : null;

    if (!text && !has_image) return;

    try {
      const res = await fetch(`${URL}?endpoint=messages&method=POST`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          conversation_id: conversation.conversation_id,
          text: text,
          image: b64,
          mime: mime,
        }),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error);

      form.reset();
      const cancelBtn = form.parentElement.querySelector(
        "#image-preview button"
      );
      if (cancelBtn) cancelBtn.click();

      refreshMessagesOnly(conversation.conversation_id);
    } catch (err) {
      console.error(err);
      warning_err(TRANSLATION.warnings.conversations.send_message);
    }
  };
}
