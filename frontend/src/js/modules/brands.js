const brands = async () => {
    try {
        const data = await fetch("http://localhost:3000/brands")
        const res = await data.json()
        const mb = res.map((item) => {
            return `
                <a href="${item.url.url}">
                    <div class="w-[90px] h-[120px] rounded-[10px] border-[1px] border-gray-200 rounded-[10px] overflow-hidden">
                        <div class="w-[90px] h-[80px] bg-[#F0F0F1] lg:bg-white flex items-center justify-center"><img class="w-[80px] h-auto brightness-95 lg:brightness-100" src="${item.image.url}" alt="${item.image.alt}"></div>
                        <div class="w-[90px] h-[40px] leading-[40px] text-center text-[12px] font-extrabold">${item.title}</div>
                    </div>
                </a>
            `
        });
        document.querySelector(".brands .main").innerHTML = mb.join(" ")
    }
    catch (error) {
        console.log(error.message);
    }
};
export default brands;