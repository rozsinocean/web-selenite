import { warning_err } from "../../global/js/warnings.js";
import getCookie from "./../../global/js/utils/read_cookie.js";
import getMessages from "./get_curr_conversation.js";

let conversationInterval = null;
export async function getConversation() {
  if (conversationInterval) {
    clearInterval(conversationInterval);
    conversationInterval = null;
  }

  const token = getCookie("authToken");

  try {
    const res = await fetch(`${URL}?endpoint=conversations&method=GET`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const conversations = await res.json();

    if (!res.ok) {
      throw new Error(conversations.error || "Fetch conversations failed");
    }

    const container = document.querySelector("#conversations");
    container.innerHTML = "";

    conversations.forEach((conversation) => {
      const conversation_container = document.createElement("div");
      conversation_container.classList.add("conversation");

      if (conversation.is_unread) {
        conversation_container.classList.add("not-read");
      }

      {
        //AVATAR AND INFO
        const img = document.createElement("img");
        img.src = conversation.avatar
          ? `data:${conversation.avatar_mime};base64,${conversation.avatar}`
          : `${BASE_URL}/public/global/img/avatar.svg`;
        img.alt = "Community Avatar";

        const info = document.createElement("div");
        info.classList.add("flex-v");

        const name = document.createElement("h4");
        name.textContent = conversation.name;

        const last_message = document.createElement("p");
        last_message.textContent = conversation.last_message_author
          ? `${conversation.last_message_author}: ${
              conversation.text || TRANSLATION.conversations.image.send
            }`
          : TRANSLATION.conversations.conversation.none;

        info.appendChild(name);
        info.appendChild(last_message);

        const info_container = document.createElement("div");
        info_container.classList.add("flex-h");

        info_container.appendChild(img);
        info_container.appendChild(info);

        conversation_container.appendChild(info_container);
      }
      {
        // TIME
        const timeContainer = document.createElement("div");
        timeContainer.classList.add("time");
        const date_time = conversation.last_message_time || "";
        const [date_str, time_str] = date_time.includes(" ")
          ? date_time.split(" ")
          : ["", ""];

        const time_h5 = document.createElement("h5");
        time_h5.textContent = time_str;

        const date_h5 = document.createElement("h5");
        date_h5.textContent = date_str;

        timeContainer.appendChild(time_h5);
        timeContainer.appendChild(date_h5);

        conversation_container.appendChild(timeContainer);
      }

      conversation_container.addEventListener("click", (e) => {
        e.preventDefault();

        if (conversationInterval) clearInterval(conversationInterval);
        getMessages(conversation);
      });

      container.appendChild(conversation_container);

      const hr = document.createElement("div");
      hr.classList.add("hr");
      container.appendChild(hr);
    });

    const end = document.createElement("p");
    end.classList.add("end");
    end.textContent = TRANSLATION.conversations.conversation.end;
    container.appendChild(end);

    conversationInterval = setInterval(getConversation, 5000);
  } catch (err) {
    console.error("Conversation error:", err);
    warning_err(TRANSLATION.warnings.conversations.conversations);
  }
}

getConversation();
