const trending = async () => {
    try {
        const data = await fetch("http://localhost:3000/trending")
        const res = await data.json()
        const mb = res.products.map((item, index) => {
            return `
                <a href="">
                    <div class="item w-full h-[75px] border-[1px] border-gray-200 lg:border-none rounded-[10px] overflow-hidden flex items-center">
                        <div class="w-[75px] h-[75px] shrink-0 rounded-[10px]">
                            <img class="w-full h-full rounded-[10px] object-cover" src="${item.image.url}" alt="">
                        </div>
                        <div class="flex-1 min-w-0 px-[20px] flex items-start gap-x-[8px]">
                            <div class="w-[22px] h-[22px] rounded-full bg-[#EF4056] text-white shrink-0 flex justify-center items-center text-[16px] font-extrabold">${index + 1}</div>
                            <div class="line-clamp-2 text-[12px] text-gray-600">${item.title}</div>
                        </div>
                    </div>
                </a>
            `;
        });
        document.querySelector(".trending .main").innerHTML = mb.join(" ")
        document.querySelector(".trending .title").innerHTML = res.title
    }
    catch (error) {
        console.log(error.message);
    }
};
export default trending;