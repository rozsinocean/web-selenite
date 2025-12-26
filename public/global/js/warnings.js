export function warning_err(text) {
  const template = document.getElementById("warning");
  const clone = template.content.cloneNode(true);
  const warningElement = clone.querySelector(".warning-message");
  warningElement.classList.add("error");

  warningElement.textContent = text;

  document.body.appendChild(warningElement);

  setTimeout(() => {
    warningElement.style.transition = "opacity 0.5s ease";
    warningElement.style.opacity = "0";

    setTimeout(() => {
      warningElement.remove();
    }, 500);
  }, 2000);
}

export function warning_success(text) {
  const template = document.getElementById("warning");
  const clone = template.content.cloneNode(true);
  const warningElement = clone.querySelector(".warning-message");
  warningElement.classList.add("success");

  warningElement.textContent = text;

  document.body.appendChild(warningElement);

  setTimeout(() => {
    warningElement.style.transition = "opacity 0.5s ease";
    warningElement.style.opacity = "0";

    setTimeout(() => {
      warningElement.remove();
    }, 500);
  }, 2000);
}
