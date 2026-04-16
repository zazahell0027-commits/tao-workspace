const API_BASE = "http://localhost:3001";
const HISTORY_KEY = "tao-workspace-history";

const healthOutput = document.getElementById("health-output");
const subnetsOutput = document.getElementById("subnets-output");
const chatOutput = document.getElementById("chat-output");
const historyOutput = document.getElementById("history-output");
const providerInput = document.getElementById("provider");
const promptInput = document.getElementById("prompt");

document.getElementById("load-health").addEventListener("click", loadHealth);
document.getElementById("load-subnets").addEventListener("click", loadSubnets);
document.getElementById("send-chat").addEventListener("click", sendChat);

renderHistory();

async function loadHealth() {
  healthOutput.textContent = "Chargement...";

  try {
    const response = await fetch(`${API_BASE}/health`);
    const data = await response.json();
    healthOutput.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    healthOutput.textContent = error.message;
  }
}

async function loadSubnets() {
  subnetsOutput.textContent = "Chargement...";

  try {
    const response = await fetch(`${API_BASE}/api/subnets`);
    const data = await response.json();

    if (!data.data || !data.data.length) {
      subnetsOutput.textContent = "Aucun subnet.";
      return;
    }

    subnetsOutput.innerHTML = data.data
      .map(
        (subnet) => `
          <div class="subnet-card">
            <strong>${escapeHtml(String(subnet.netuid))} — ${escapeHtml(subnet.name)}</strong>
            <div>${escapeHtml(subnet.category)}</div>
            <div>${escapeHtml(subnet.description)}</div>
          </div>
        `
      )
      .join("");
  } catch (error) {
    subnetsOutput.textContent = error.message;
  }
}

async function sendChat() {
  const prompt = promptInput.value.trim();
  const provider = providerInput.value;

  if (!prompt) {
    chatOutput.textContent = "Prompt requis.";
    return;
  }

  chatOutput.textContent = "Envoi...";

  try {
    const response = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt, provider }),
    });

    const data = await response.json();
    chatOutput.textContent = JSON.stringify(data, null, 2);

    saveHistory({
      prompt,
      provider,
      response: data.response || "",
      meta: data.meta || null,
    });
  } catch (error) {
    chatOutput.textContent = error.message;
  }
}

function saveHistory(entry) {
  const currentHistory = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");

  currentHistory.unshift({
    ...entry,
    createdAt: new Date().toISOString(),
  });

  localStorage.setItem(HISTORY_KEY, JSON.stringify(currentHistory.slice(0, 12)));
  renderHistory();
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");

  if (!history.length) {
    historyOutput.textContent = "Aucun historique.";
    return;
  }

  historyOutput.innerHTML = history
    .map(
      (item) => `
        <div class="history-card">
          <strong>${escapeHtml(item.provider)}</strong>
          <div>${new Date(item.createdAt).toLocaleString()}</div>
          <div><strong>Prompt:</strong> ${escapeHtml(item.prompt)}</div>
          <div><strong>Réponse:</strong> ${escapeHtml(item.response || "")}</div>
        </div>
      `
    )
    .join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}