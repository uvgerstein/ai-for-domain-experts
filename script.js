const instructionElement = document.querySelector("#main-instruction");
const statusElement = document.querySelector("#main-instruction-status");

async function loadMainInstruction() {
  try {
    const response = await fetch("./about-me-for-ai.txt", { cache: "no-store" });

    if (!response.ok) {
      throw new Error("Instruction text request failed");
    }

    const text = await response.text();
    instructionElement.textContent = text.trim();
  } catch (error) {
    instructionElement.textContent =
      "The instruction text did not load. Open the full file on GitHub instead.";
    statusElement.textContent =
      "The instruction text did not load. Open the full file on GitHub instead.";
  }
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      // Use the fallback below when clipboard permission is unavailable.
    }
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.top = "-999px";
  document.body.appendChild(textArea);
  textArea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textArea);

  if (!copied) {
    throw new Error("Copy command failed");
  }
}

function setButtonMessage(button, message) {
  const originalText = button.textContent;
  button.textContent = message;
  window.setTimeout(() => {
    button.textContent = originalText;
  }, 1600);
}

function handleCopyClick(event) {
  const button = event.currentTarget;
  const targetId = button.dataset.copyTarget;
  const target = document.getElementById(targetId);
  const text = target ? target.textContent.trim() : "";

  if (!text) {
    setButtonMessage(button, "Nothing to copy");
    return;
  }

  copyText(text)
    .then(() => {
      setButtonMessage(button, "Copied");
      if (targetId === "main-instruction") {
        statusElement.textContent = "Copied. Paste it into your AI tool's instructions.";
      }
    })
    .catch(() => {
      setButtonMessage(button, "Copy failed");
      if (targetId === "main-instruction") {
        statusElement.textContent = "Copy failed. Select the text and copy it manually.";
      }
    });
}

document.querySelectorAll("[data-copy-target]").forEach((button) => {
  button.addEventListener("click", handleCopyClick);
});

loadMainInstruction();
