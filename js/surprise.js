
document.addEventListener("DOMContentLoaded", function () {
    const surpriseButton = document.getElementById("surpriseButton");
    const surpriseMessage = document.getElementById("surpriseMessage");

    if (!surpriseButton || !surpriseMessage) {
        console.warn("Surprise section elements were not found in index.html.");
        return;
    }

    const messageTitle = window.specialMessages?.finalMessage?.title
        || "One Little Surprise for You ❤️";

    const messageText = window.specialMessages?.finalMessage?.message
        || "You are a very special part of my story. With lots of love, Your Ammu. ❤️";

    // Prepare the message content.
    surpriseMessage.innerHTML = "";

    const content = document.createElement("div");
    content.className = "surprise-content";

    const heart = document.createElement("div");
    heart.className = "surprise-heart";
    heart.textContent = "❤";

    const title = document.createElement("h3");
    title.textContent = messageTitle;

    const message = document.createElement("p");
    message.textContent = messageText;

    const closeButton = document.createElement("button");
    closeButton.className = "surprise-close";
    closeButton.textContent = "Close";
    closeButton.type = "button";

    content.appendChild(heart);
    content.appendChild(title);
    content.appendChild(message);
    content.appendChild(closeButton);

    surpriseMessage.appendChild(content);

    function createFloatingHearts() {
        const container = document.createElement("div");
        container.className = "surprise-floating-hearts";

        const heartSymbols = ["❤", "♡", "💕", "💗", "♥"];

        for (let i = 0; i < 15; i++) {
            const floatingHeart = document.createElement("span");

            floatingHeart.textContent =
                heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

            floatingHeart.style.left = `${Math.random() * 100}%`;
            floatingHeart.style.animationDelay = `${Math.random() * 2}s`;
            floatingHeart.style.fontSize = `${14 + Math.random() * 18}px`;

            container.appendChild(floatingHeart);
        }

        surpriseMessage.appendChild(container);
    }

    function openSurprise() {
        surpriseMessage.classList.add("show");
        surpriseMessage.setAttribute("aria-hidden", "false");

        surpriseButton.textContent = "Your Surprise Is Opened ❤️";
        surpriseButton.disabled = true;

        createFloatingHearts();

        surpriseMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    function closeSurprise() {
        surpriseMessage.classList.remove("show");
        surpriseMessage.setAttribute("aria-hidden", "true");

        surpriseButton.textContent = "Open Your Surprise ❤️";
        surpriseButton.disabled = false;
    }

    surpriseButton.addEventListener("click", openSurprise);
    closeButton.addEventListener("click", closeSurprise);
});
