import getCookie from "../../global/js/utils/read_cookie.js";
import { state } from "../../global/js/state.js";
import { warning_err } from "../../global/js/warnings.js";
import { sendMessage } from "./create_message.js";
import { getConversation } from "./get_conversations.js";
import { encodeImageFileAsBase64 } from "../../global/js/utils/encodeBase64.js";

let chatRefreshInterval = null;
export default async function getMessages(conversation) {
  const token = getCookie("authToken");

  const container = document.querySelector("#conversations");
  const { conversation_id, name, avatar, avatar_mime } = conversation;

  try {
    const res = await fetch(
      `${URL}?endpoint=messages&id=${conversation_id}&method=GET`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const messages = await res.json();
    if (!res.ok) throw new Error(messages.error || "Fetch messages failed");

    container.innerHTML = "";

    // HEADER
    {
      const header = document.createElement("div");
      header.classList.add("conversation-header");

      const back_btn = document.createElement("button");
      back_btn.id = "back-to-list";
      back_btn.textContent = TRANSLATION.conversations.back;

      const img = document.createElement("img");
      img.src = avatar
        ? `data:${avatar_mime};base64,${avatar}`
        : `${BASE_URL}/public/global/img/avatar.svg`;
      img.alt = "Avatar";

      const infoDiv = document.createElement("div");
      const h4 = document.createElement("h4");
      h4.textContent = name;
      const p = document.createElement("p");
      p.textContent = TRANSLATION.conversations.sub_title;

      infoDiv.appendChild(h4);
      infoDiv.appendChild(p);

      header.appendChild(back_btn);
      header.appendChild(img);
      header.appendChild(infoDiv);

      container.appendChild(header);
    }

    const hr = document.createElement("div");
    hr.classList.add("hr");
    container.appendChild(hr);

    const messages_container = document.createElement("div");
    messages_container.id = "messages";

    // MESSAGES
    messages.forEach((message) => {
      const message_container = document.createElement("div");
      if (message.user_id == state.current_profile.user_id) {
        message_container.classList.add("us");
      }

      const avatar = document.createElement("img");
      avatar.src = message.avatar
        ? `data:${message.avatar_mime};base64,${message.avatar}`
        : `${BASE_URL}/public/global/img/avatar.svg`;
      avatar.classList.add("small-avatar");
      avatar.alt = "User Avatar";

      const info = document.createElement("div");
      info.classList.add("flex-v");

      const name = document.createElement("div");
      name.textContent = message.name;

      const message_info = document.createElement("div");
      message_info.classList.add("message-info");

      if (message.image && message.mime) {
        const image = document.createElement("img");
        image.src = `data:${message.mime};base64,${message.image}`;
        message_info.appendChild(image);
      }

      if (message.text) {
        const text = document.createElement("p");
        text.textContent = message.text;
        message_info.appendChild(text);
      }

      info.appendChild(name);
      info.appendChild(message_info);

      message_container.appendChild(avatar);
      message_container.appendChild(info);

      messages_container.appendChild(message_container);
    });
    container.appendChild(messages_container);

    // INPUTS
    {
      const footer = document.createElement("div");
      footer.classList.add("conversation-footer");

      const preview_container = document.createElement("div");
      preview_container.id = "image-preview";
      preview_container.style.display = "none";

      const preview_image = document.createElement("img");
      preview_image.alt = "Preview";

      const cancel_image = document.createElement("button");
      cancel_image.textContent = "CANCEL";

      preview_container.appendChild(preview_image);
      preview_container.appendChild(cancel_image);

      const form = document.createElement("form");
      form.id = "conversation-form";

      const image_label = document.createElement("label");
      image_label.textContent = TRANSLATION.conversations.image.button;
      const image_input = document.createElement("input");
      image_input.type = "file";
      image_input.accept = "image/*";
      image_input.classList.add("hidden");
      image_label.appendChild(image_input);

      const message_input = document.createElement("input");
      message_input.type = "text";
      message_input.placeholder = TRANSLATION.conversations.message;

      const sendBtn = document.createElement("button");
      sendBtn.type = "submit";
      sendBtn.textContent = TRANSLATION.conversations.send;

      form.appendChild(image_label);
      form.appendChild(message_input);
      form.appendChild(sendBtn);

      footer.appendChild(preview_container);
      footer.appendChild(form);

      container.appendChild(footer);

      // --- 2. Lógica de Imagem e Envio (Usando as referências acima) ---
      let image_data = null;

      image_input.onchange = async (e) => {
        const file = e.target.files[0];
        if (file) {
          const encoded = await encodeImageFileAsBase64(file);

          if (encoded.base64) {
            image_data = encoded;
            preview_image.src = `data:${encoded.mime};base64,${encoded.base64}`;
            preview_container.style.display = "block";

            const messages = document.querySelector("#messages");
            if (messages) messages.scrollTop = messages.scrollHeight;
          } else {
            warning_err(TRANSLATION.warnings.image);
            image_input.value = "";
          }
        }
      };

      cancel_image.onclick = () => {
        image_input.value = "";
        preview_container.style.display = "none";
        preview_image.src = "";
        image_data = null;
      };

      sendMessage(form, conversation);
    }

    if (chatRefreshInterval) {
      clearInterval(chatRefreshInterval);
    }

    chatRefreshInterval = setInterval(async () => {
      const messages_container = document.querySelector("#messages");

      if (messages_container) {
        await refreshMessagesOnly(conversation_id);
      } else {
        clearInterval(chatRefreshInterval);
      }
    }, 2000);

    setTimeout(() => {
      messages_container.scrollTop = messages_container.scrollHeight;
    }, 100);

    document.querySelector("#back-to-list").onclick = () => {
      clearInterval(chatRefreshInterval);
      getConversation();
    };
  } catch (err) {
    console.error(err);
    warning_err(TRANSLATION.warnings.conversations.messages);
  }
}

export async function refreshMessagesOnly(conversationId) {
  const token = getCookie("authToken");
  const messages_container = document.querySelector("#messages");

  try {
    const res = await fetch(
      `${URL}?endpoint=messages&id=${conversationId}&method=GET`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const messages = await res.json();

    if (messages.length !== messages_container.children.length) {
      messages_container.innerHTML = "";

      messages.forEach((message) => {
        const message_container = document.createElement("div");
        if (message.user_id == state.current_profile.user_id) {
          message_container.classList.add("us");
        }

        const avatar = document.createElement("img");
        avatar.src = message.avatar
          ? `data:${message.avatar_mime};base64,${message.avatar}`
          : `${BASE_URL}/public/global/img/avatar.svg`;
        avatar.classList.add("small-avatar");
        avatar.alt = "User Avatar";

        const info = document.createElement("div");
        info.classList.add("flex-v");

        const name = document.createElement("div");
        name.textContent = message.name;

        const message_info = document.createElement("div");
        message_info.classList.add("message-info");

        if (message.image && message.mime) {
          const image = document.createElement("img");
          image.src = `data:${message.mime};base64,${message.image}`;
          message_info.appendChild(image);
        }

        if (message.text) {
          const text = document.createElement("p");
          text.textContent = message.text;
          message_info.appendChild(text);
        }

        info.appendChild(name);
        info.appendChild(message_info);

        message_container.appendChild(avatar);
        message_container.appendChild(info);

        messages_container.appendChild(message_container);
      });

      messages_container.scrollTop = messages_container.scrollHeight;
    }
  } catch (err) {
    console.error("Error auto-refresh:", err);
    warning_err(TRANSLATION.warnings.conversations.reload);
  }
}
