document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const windowElement = carousel.querySelector("[data-carousel-window]");
    const track = carousel.querySelector("[data-carousel-track]");
    const slides = Array.from(track.querySelectorAll(".carousel-slide"));
    const previousButton = carousel.querySelector("[data-carousel-previous]");
    const nextButton = carousel.querySelector("[data-carousel-next]");
    const status = carousel.parentElement.querySelector("[data-carousel-status]");
    let activeIndex = 0;
    let pointerStartX = null;
    let suppressClick = false;

    const render = () => {
        const activeSlide = slides[activeIndex];
        const offset = windowElement.clientWidth / 2 - activeSlide.offsetLeft - activeSlide.offsetWidth / 2;

        slides.forEach((slide, index) => {
            slide.classList.toggle("is-active", index === activeIndex);
        });

        track.style.transform = `translateX(${offset}px)`;

        if (status) {
            status.textContent = `${activeIndex + 1} / ${slides.length}`;
        }
    };

    const showSlide = (index) => {
        activeIndex = (index + slides.length) % slides.length;
        render();
    };

    previousButton.addEventListener("click", () => showSlide(activeIndex - 1));
    nextButton.addEventListener("click", () => showSlide(activeIndex + 1));

    windowElement.addEventListener("pointerdown", (event) => {
        if (event.isPrimary) {
            pointerStartX = event.clientX;
        }
    });

    window.addEventListener("pointerup", (event) => {
        if (pointerStartX === null) {
            return;
        }

        const distance = event.clientX - pointerStartX;
        pointerStartX = null;

        if (Math.abs(distance) > 45) {
            showSlide(activeIndex + (distance < 0 ? 1 : -1));
            suppressClick = true;
            window.setTimeout(() => {
                suppressClick = false;
            }, 300);
        }
    });

    track.addEventListener("click", (event) => {
        if (suppressClick) {
            event.preventDefault();
            event.stopPropagation();
        }
    }, true);

    window.addEventListener("resize", render);
    render();
});
