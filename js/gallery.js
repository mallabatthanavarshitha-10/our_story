
document.addEventListener("DOMContentLoaded", function () {
    const gallery = document.getElementById("photoGallery");

    if (!gallery) {
        console.warn("Photo gallery element was not found in index.html.");
        return;
    }

    const images = Array.from(gallery.querySelectorAll("img"));
    
    if (images.length === 0) {
        console.warn("No gallery images found.");
        return;
    }

    // Create the full-screen image viewer.
    const lightbox = document.createElement("div");
    lightbox.className = "gallery-lightbox";
    lightbox.setAttribute("aria-hidden", "true");

    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Close image viewer">&times;</button>
        <button class="lightbox-prev" aria-label="Previous image">&#10094;</button>
        <img class="lightbox-image" src="" alt="Our memory">
        <button class="lightbox-next" aria-label="Next image">&#10095;</button>
        <p class="lightbox-counter"></p>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const closeButton = lightbox.querySelector(".lightbox-close");
    const previousButton = lightbox.querySelector(".lightbox-prev");
    const nextButton = lightbox.querySelector(".lightbox-next");
    const counter = lightbox.querySelector(".lightbox-counter");

    let currentIndex = 0;

    function showImage(index) {
        if (index < 0) {
            index = images.length - 1;
        }

        if (index >= images.length) {
            index = 0;
        }

        currentIndex = index;

        const selectedImage = images[currentIndex];

        lightboxImage.src = selectedImage.currentSrc || selectedImage.src;
        lightboxImage.alt = selectedImage.alt || "Our memory";

        counter.textContent = `${currentIndex + 1} / ${images.length}`;
    }

    function openLightbox(index) {
        showImage(index);
        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    images.forEach(function (image, index) {
        image.style.cursor = "pointer";

        image.addEventListener("click", function () {
            openLightbox(index);
        });
    });

    closeButton.addEventListener("click", closeLightbox);

    previousButton.addEventListener("click", function () {
        showImage(currentIndex - 1);
    });

    nextButton.addEventListener("click", function () {
        showImage(currentIndex + 1);
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        } else if (event.key === "ArrowRight") {
            showImage(currentIndex + 1);
        } else if (event.key === "ArrowLeft") {
            showImage(currentIndex - 1);
        }
    });
});
