
const badge = async () => {
    try {
        const data = await fetch("http://localhost:3000/badge");
        const res = await data.json();

        const isLargeScreen = window.innerWidth >= 1024;
        const visibleItems = isLargeScreen ? res.slice(0, 9) : res;

        const mb = visibleItems.map((item) => {
            return `
                <a href="">
                    <div class="w-[13.25 text-center">
                        <div class="w-13.25 h-13.25 mx-auto rounded-full overflow-hidden">
                            <img class="w-full h-full object-cover"
                                src="${item.image.url}"
                                alt="${item.title}">
                        </div>

                        <div class="w-13.25 h-9.5 mt-2 text-[12px] font-bold text-center whitespace-normal break-normal line-clamp-2">
                            ${item.title}
                        </div>
                    </div>
                </a>
            `;
        });

        if (isLargeScreen && res.length > 9) {
            mb.push(`
                <button class="w-13.25 flex flex-col items-center justify-start">
                    <div class="w-13.25 h-13.25 rounded-full bg-[#F0F0F1] flex items-center justify-center">
                        <span class="text-[22px]">...</span>
                    </div>
                    <div class="w-13.25 h-9.5 mt-2 text-[12px] font-bold text-center">
                        بیشتر
                    </div>
                </button>
            `);
        }

        document.querySelector(".badge").innerHTML = mb.join(" ");
    }
    catch (error) {
        console.log(error.message);
    }
};

export default badge;
