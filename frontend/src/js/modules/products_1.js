const products_1 = async () => {
    try {
        const data = await fetch("http://localhost:3000/products_1")
        const res = await data.json()
        const mb = res.map((item) => {
            return `
            <a href="">
                <div class="item relative w-32.5 h-67.5 bg-white pb-1 rounded-[10px] overflow-hidden flex flex-col justify-between items-center">
                    <div class="absolute inset-0 z-10 bg-yellow-50/70 pointer-events-none"></div>
                    <div class="relative z-0">
                        <div class="w-full h-35 mx-auto relative">
                            <img class="w-full h-full object-cover absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2" src="${item.image.url}" alt="">
                            <div class="w-10 h-5 text-[12px] font-extrabold flex items-center justify-between px-1 rounded-full bg-white absolute right-2 bottom-0 translate-y-1/2 border border-gray-200">
                                <img class="w-2.5 h-2.5" src="./src/images/star.svg" alt="">
                                <div>${(item.rating.rate / 20).toFixed(1)}</div>
                            </div>
                        </div>
                        <div class="title line-clamp-2 mt-3.75 text-[14px] lg:text-[17px] font-bold px-2 text-zinc-600">${item.title}</div>
                    </div>
                    <div class="relative z-0">
                        ${Number(item.price.exact_discount_percent) > 0 ? `
                            <div class="flex gap-x-1.5 justify-end items-center text-[13px]">
                                <div class="old text-gray-400 line-through">${(Number(item.price.rrp_price) / 10).toLocaleString("fa-IR")}</div>
                                <div class="discount w-8.25 h-4.5 leading-4.25 p-0.75 font-bold rounded-full bg-[#e80d3e] text-white flex justify-center items-center">%<span>${item.price.exact_discount_percent}</span></div>
                            </div>
                        ` : ""}
                        <div class="new text-[15px] font-extrabold flex justify-end items-center gap-x-1">${(Number(item.price.selling_price) / 10).toLocaleString("fa-IR")}<span class="text-[10px]">تومان</span></div>
                    </div>
                </div>
            </a>
            `
        });
        document.querySelector(".products_1 .btm").innerHTML = mb.join(" ")
    }
    catch (error) {
        console.log(error.message);
    }
};
export default products_1;