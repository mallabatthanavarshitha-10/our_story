
document.addEventListener("DOMContentLoaded", function () {

    const music = document.getElementById("backgroundMusic");
    const musicToggle = document.getElementById("musicToggle");

    if (!music || !musicToggle) return;

    const START_TIME = 31;

    function updateMusicButton() {
        if (music.paused) {
            musicToggle.innerHTML = "♫ Play Music";
            musicToggle.setAttribute("aria-pressed", "false");
        } else {
            musicToggle.innerHTML = "♫ Stop Music";
            musicToggle.setAttribute("aria-pressed", "true");
        }
    }

    // Set song starting position
    function playMusicFrom31Seconds() {
        music.currentTime = START_TIME;

        music.play()
            .then(updateMusicButton)
            .catch(function (error) {
                console.log("Music could not play:", error);
                updateMusicButton();
            });
    }

    // Wait until audio is ready, then attempt autoplay
    music.addEventListener("loadedmetadata", function () {
        playMusicFrom31Seconds();
    }, { once: true });

    if (music.readyState >= 1) {
        playMusicFrom31Seconds();
    } else {
        music.load();
    }

    // Play / Stop button
    musicToggle.addEventListener("click", function () {

        if (music.paused) {
            playMusicFrom31Seconds();
        } else {
            music.pause();
            updateMusicButton();
        }

    });

    // Keep button synchronized
    music.addEventListener("play", updateMusicButton);
    music.addEventListener("pause", updateMusicButton);

    // Stop music when leaving website
    window.addEventListener("pagehide", function () {
        music.pause();
        music.currentTime = 0;
    });

});
