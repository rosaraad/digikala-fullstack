const mobile_header = async () => {
    try {
        const data = await fetch("http://localhost:3000/mobile_header")
        const res = await data.json()
        const mb = res.map((item) => {
            return `
                <a href="" class="flex-1 min-w-16.25">
                    <div
                        class="w-full h-16.25 flex flex-col justify-between rounded-[10px] bg-white hover:bg-[#E40238] hover:text-white transition-all duration-300 border border-gray-300 p-1.5">

                        <div class="flex items-center justify-center w-8 h-8 mx-auto">
                            <img class="w-full h-full" src="${item.image}" alt="${item.alt}">
                        </div>

                        <div>${item.title}</div>
                    </div>
                </a>
            `
        });
        document.querySelector(".mobile-header-items").innerHTML = mb.join(" ")
    }
    catch (error) {
        console.log(error.message);
    }
};
export default mobile_header;