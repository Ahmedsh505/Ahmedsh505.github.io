const copyButton = document.querySelector("[data-copy]");
const feedback = document.querySelector(".copy-feedback");

if (copyButton && feedback && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      feedback.textContent = "Email address copied.";
    } catch {
      feedback.textContent = "Select the email address above to copy it manually.";
    }
  });
}

const syncExample = document.querySelector(".lab-controls");

if (syncExample) {
  const choices = syncExample.querySelectorAll("[data-reconnect]");
  const result = syncExample.querySelector(".lab-result");
  syncExample.hidden = false;

  for (const choice of choices) {
    choice.addEventListener("click", () => {
      for (const option of choices) {
        option.setAttribute("aria-pressed", String(option === choice));
      }
      result.textContent = choice.dataset.reconnect === "today"
        ? "Synced to today’s record. The saved completion still belongs to this Cairo day."
        : "Expired at midnight. The next day’s record stays available for its own entry.";
    });
  }
}
