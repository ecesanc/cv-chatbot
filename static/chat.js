(() => {
  const log = document.getElementById("chat-log");
  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const sendBtn = document.getElementById("chat-send");
  const chips = document.getElementById("chips");

  const history = []; // { role: "user" | "model", text }
  let busy = false;

  function addMessage(role, text, extraClass) {
    const p = document.createElement("p");
    p.className = "msg " + role + (extraClass ? " " + extraClass : "");
    p.textContent = text;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
    return p;
  }

  async function ask(question) {
    if (busy || !question.trim()) return;
    busy = true;
    sendBtn.disabled = true;
    addMessage("user", question);
    const pending = addMessage("bot", "Thinking…", "pending");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, history: history.slice(-6) }),
      });
      const data = await res.json().catch(() => ({}));
      pending.remove();
      if (res.ok && data.answer) {
        addMessage("bot", data.answer);
        history.push({ role: "user", text: question });
        history.push({ role: "model", text: data.answer });
      } else {
        addMessage("bot", data.error || "Something went wrong. Please try again.", "error");
      }
    } catch (err) {
      pending.remove();
      addMessage("bot", "Could not reach the server. Check your connection and try again.", "error");
    } finally {
      busy = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = input.value;
    input.value = "";
    ask(question);
  });

  chips.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (chip) ask(chip.textContent);
  });
})();
