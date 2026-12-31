
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. LOAD RELATIONSHIP TIMELINE
    // ==========================================

    const timelineContainer = document.getElementById("storyTimeline");

    if (timelineContainer && Array.isArray(window.loveStoryData)) {
        timelineContainer.innerHTML = "";

        window.loveStoryData.forEach(function (item, index) {
            const timelineItem = document.createElement("article");
            timelineItem.className = "timeline-item";

            const content = document.createElement("div");
            content.className = "timeline-content";

            const icon = document.createElement("span");
            icon.className = "timeline-icon";
            icon.textContent = item.icon || "♡";

            const date = document.createElement("span");
            date.className = "timeline-date";
            date.textContent = item.date;

            const title = document.createElement("h3");
            title.textContent = item.title;

            const description = document.createElement("p");
            description.textContent = item.short;

            content.appendChild(icon);
            content.appendChild(date);
            content.appendChild(title);
            content.appendChild(description);

            if (item.image) {
                const image = document.createElement("img");
                image.src = item.image;
                image.alt = item.title;
                image.loading = "lazy";
                image.className = "timeline-image";
                content.appendChild(image);
            }

            const fullText = document.createElement("p");
            fullText.className = "timeline-full-text";
            fullText.textContent = item.full;

            content.appendChild(fullText);
            timelineItem.appendChild(content);

            if (index % 2 === 0) {
                timelineItem.classList.add("timeline-left");
            } else {
                timelineItem.classList.add("timeline-right");
            }

            timelineContainer.appendChild(timelineItem);
        });
    }


    // ==========================================
    // 2. DISPLAY COMPLETE LOVE STORY
    // ==========================================

    const fullStoryContainer = document.getElementById("fullStory");

    if (fullStoryContainer && window.fullLoveStory) {
        fullStoryContainer.innerHTML = "";

        const paragraphs = window.fullLoveStory
            .trim()
            .split(/\n\s*\n/);

        paragraphs.forEach(function (paragraph) {
            const p = document.createElement("p");
            p.textContent = paragraph.trim();

            if (paragraph.trim()) {
                fullStoryContainer.appendChild(p);
            }
        });
    }


    // ==========================================
    // 3. LOAD SPECIAL MESSAGES
    // ==========================================

    if (window.specialMessages) {
        document.querySelectorAll("[data-message]").forEach(function (element) {
            const messageKey = element.dataset.message;
            const messageData = window.specialMessages[messageKey];

            if (!messageData) return;

            if (element.dataset.messagePart === "title") {
                element.textContent = messageData.title;
            } else {
                element.textContent = messageData.message;
            }
        });
    }


    // ==========================================
    // 4. LOAD PROMISE CARDS
    // ==========================================

    const promisesContainer =
        document.getElementById("promisesGrid") ||
        document.querySelector(".promises-grid") ||
        document.querySelector(".promise-grid");

    if (promisesContainer && Array.isArray(window.promisesData)) {
        promisesContainer.innerHTML = "";

        window.promisesData.forEach(function (promise) {
            const card = document.createElement("div");
            card.className = "promise-card";

            const icon = document.createElement("div");
            icon.className = "promise-icon";
            icon.textContent = promise.icon;

            const title = document.createElement("h3");
            title.textContent = promise.title;

            const message = document.createElement("p");
            message.textContent = promise.message;

            card.appendChild(icon);
            card.appendChild(title);
            card.appendChild(message);

            promisesContainer.appendChild(card);
        });
    }


    // ==========================================
    // 5. MOBILE NAVIGATION
    // ==========================================

    const menuButton =
        document.getElementById("menuToggle") ||
        document.querySelector(".menu-toggle");

    const navigation =
        document.getElementById("navLinks") ||
        document.querySelector(".nav-links");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("active");

            const isOpen = navigation.classList.contains("active");

            menuButton.setAttribute("aria-expanded", String(isOpen));
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
            });
        });
    }


    // ==========================================
    // 6. SMOOTH SCROLLING
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // ==========================================
    // 7. SCROLL REVEAL ANIMATIONS
    // ==========================================

    const revealElements = document.querySelectorAll(
        ".reveal, .timeline-item, .memory-card, .gallery-item, .promise-card"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            function (entries, observerInstance) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observerInstance.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }


    // ==========================================
    // 8. CURRENT YEAR
    // ==========================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ==========================================
    // 9. BACK TO TOP BUTTON
    // ==========================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // ==========================================
    // 10. CONSOLE MESSAGE
    // ==========================================

    console.log(
        "❤️ Welcome to Varshitha & Abhishek's Love Story!"
    );

});
