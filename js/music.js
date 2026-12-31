
document.addEventListener("DOMContentLoaded", function () {
    const music = document.getElementById("backgroundMusic");
    const musicButton = document.getElementById("musicToggle");
    const musicIcon = document.getElementById("musicIcon");

    if (!music || !musicButton || !musicIcon) {
        console.warn("Music elements were not found in index.html.");
        return;
    }

    let isPlaying = false;

    // Update the button appearance.
    function updateMusicButton() {
        if (isPlaying) {
            musicIcon.textContent = "Ⅱ";
            musicButton.setAttribute("aria-label", "Pause background music");
            musicButton.setAttribute("title", "Pause music");
            musicButton.classList.add("music-playing");
        } else {
            musicIcon.textContent = "♫";
            musicButton.setAttribute("aria-label", "Play background music");
            musicButton.setAttribute("title", "Play music");
            musicButton.classList.remove("music-playing");
        }
    }

    // Play or pause music when the button is clicked.
    musicButton.addEventListener("click", async function () {
        try {
            if (music.paused) {
                await music.play();
                isPlaying = true;
            } else {
                music.pause();
                isPlaying = false;
            }

            updateMusicButton();
        } catch (error) {
            console.error("Unable to play background music:", error);
            isPlaying = false;
            updateMusicButton();
            alert("Please check that your background song is uploaded correctly.");
        }
    });

    // Keep the button in sync if playback changes.
    music.addEventListener("play", function () {
        isPlaying = true;
        updateMusicButton();
    });

    music.addEventListener("pause", function () {
        isPlaying = false;
        updateMusicButton();
    });

    music.addEventListener("ended", function () {
        isPlaying = false;
        updateMusicButton();
    });

    // Start with music paused. The visitor can start it using the button.
    music.pause();
    updateMusicButton();
});

