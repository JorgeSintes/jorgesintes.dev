// Adds a copy button to every code block and handles clicks on all .copy-button elements
// (code blocks and the copyurl shortcode's pill).
const copyIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" aria-hidden="true"><path d="M208 0H332.1c12.7 0 24.9 5.1 33.9 14.1l67.9 67.9c9 9 14.1 21.2 14.1 33.9V336c0 26.5-21.5 48-48 48H208c-26.5 0-48-21.5-48-48V48c0-26.5 21.5-48 48-48zM48 128h80v64H64V448H256V416h64v48c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V176c0-26.5 21.5-48 48-48z"/></svg>';

document.querySelectorAll("pre > code").forEach((code) => {
  const pre = code.parentNode;
  const wrapper = document.createElement("div");
  wrapper.className = "code-wrapper";
  pre.before(wrapper);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-button";
  button.setAttribute("aria-label", "Copy code");
  button.innerHTML = copyIcon;
  wrapper.append(button, pre);
});

document.addEventListener("click", async (event) => {
  const button = event.target.closest(".copy-button");
  if (!button) return;

  const isPill = button.classList.contains("copy-url-pill");
  const text = isPill ? button.dataset.copyText : button.nextElementSibling.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    console.error("Copy failed:", error);
    return;
  }

  if (isPill) {
    button.dataset.copied = "true";
    setTimeout(() => (button.dataset.copied = "false"), 2000);
  } else {
    button.textContent = "Yanked!";
    setTimeout(() => (button.innerHTML = copyIcon), 2000);
  }
});
