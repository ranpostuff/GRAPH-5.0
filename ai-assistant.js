/* ==========================================================================
   RESCUEPRIORITY — AI ASSISTANT (UI PROTOTYPE)
   This is a visual prototype only — it is NOT connected to any AI model
   (no OpenAI / Claude / Gemini / other LLM API). Suggested prompts fill
   the input box, and sending a message shows the user's bubble plus a
   static placeholder reply so the interface reads correctly and is ready
   for a real integration later. Runs independently of script.js.
========================================================================== */

function initAIAssistant() {
    const form = document.getElementById("ai-chat-form");
    const input = document.getElementById("ai-chat-input");
    const messagesEl = document.getElementById("ai-chat-messages");
    const emptyState = document.getElementById("ai-chat-empty-state");
    const clearBtn = document.getElementById("ai-chat-clear");
    const promptButtons = document.querySelectorAll(".ai-suggested-prompt");

    if (!form || !input || !messagesEl) return;

    function addMessage(role, text) {
        const bubble = document.createElement("div");
        bubble.className = `ai-chat-bubble ai-chat-bubble-${role}`;
        bubble.textContent = text;
        messagesEl.appendChild(bubble);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    promptButtons.forEach(button => {
        button.addEventListener("click", () => {
            input.value = button.textContent;
            input.focus();
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const text = input.value.trim();
        if (!text) return;

        if (emptyState) emptyState.classList.add("hidden");
        addMessage("user", text);
        input.value = "";

        // No live model is connected yet — this placeholder keeps the
        // conversation UI demonstrable without pretending AI is working.
        setTimeout(() => {
            addMessage(
                "assistant",
                "This is a UI preview \u2014 the AI Assistant isn't connected to a live model yet. Once integrated, it will answer using real campus data."
            );
        }, 350);
    });

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            messagesEl.innerHTML = "";
            if (emptyState) emptyState.classList.remove("hidden");
        });
    }
}

document.addEventListener("DOMContentLoaded", initAIAssistant);
