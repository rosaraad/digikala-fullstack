const slider = async () => {
    try {
        const data = await fetch("http://localhost:3000/slider");
        const res = await data.json();

        const sliderElement = document.querySelector(".slider");
        const wrapper = document.querySelector(".slider-wrapper");

        const mb = res.map((item) => {
            return `
            <div class="w-[90%] lg:w-full h-[182px] lg:h-[400px] shrink-0 rounded-[10px] overflow-hidden">
                <a href="${item.url.url}">
                    <img
                        class="w-full h-full object-cover"
                        src="${item.image.url}"
                        alt="${item.title}"
                    >
                </a>
            </div>
            `;
        });

        wrapper.innerHTML = mb.join("");

        let currentIndex = 0;

        const moveSlider = () => {
            const sliderWidth = sliderElement.offsetWidth;
            const slideWidth = wrapper.children[0].offsetWidth;
            const gap = 8;

            const centerOffset = (sliderWidth - slideWidth) / 2;

            const moveDistance =
                currentIndex * (slideWidth + gap) - centerOffset;

            wrapper.style.transform = `translateX(${moveDistance}px)`;
        };

        // Next Button
        document.querySelector(".slider-next").addEventListener("click", () => {
            currentIndex++;

            if (currentIndex >= res.length) {
                currentIndex = 0;
            }

            moveSlider();
        });

        // Previous Button
        document.querySelector(".slider-prev").addEventListener("click", () => {
            currentIndex--;

            if (currentIndex < 0) {
                currentIndex = res.length - 1;
            }

            moveSlider();
        });

        // Auto Slide
        const autoSlide = setInterval(() => {
            currentIndex++;

            if (currentIndex >= res.length) {
                currentIndex = 0;
            }

            moveSlider();
        }, 4000);

        moveSlider();

        // Responsive
        window.addEventListener("resize", moveSlider);

    } catch (error) {
        console.log(error.message);
    }
};

export default slider;