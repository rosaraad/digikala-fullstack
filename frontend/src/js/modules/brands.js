const brands = async () => {
    try {
        const data = await fetch("http://localhost:3000/brands")
        const res = await data.json()
        const mb = res.map((item) => {
            return `
                <a href="${item.url.url}">
                    <div class="w-22.5 h-30 rounded-[10px] border border-gray-200 overflow-hidden">
                        <div class="w-22.5 h-20 bg-[#F0F0F1] lg:bg-white flex items-center justify-center"><img class="w-20 h-auto brightness-95 lg:brightness-100" src="${item.image.url}" alt="${item.image.alt}"></div>
                        <div class="w-22.5 h-10 leading-10 text-center text-[12px] font-extrabold">${item.title}</div>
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