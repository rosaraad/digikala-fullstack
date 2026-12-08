const products_8 = async () => {
    try {
        const data = await fetch("http://localhost:3000/products_8")
        const res = await data.json()
        const mb = res.products.map((item) => {
            return `
                <a href="">
                    <div class="item w-[140px] h-[275px] lg:w-[160px] lg:h-[295px] border-[1px] border-gray-200 rounded-[10px] overflow-hidden flex flex-col justify-between items-center">
                        <div>
                            <div class="w-full h-[140px] lg:h-[160px] mx-auto relative">
                                <img class="w-full h-full object-cover absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2" src="${item.image.url}" alt="">
                                <div class="w-[40px] h-[20px] text-[12px] font-extrabold flex items-center justify-between px-[4px] rounded-full bg-white absolute right-2 bottom-0 translate-y-1/2  border-[1px] border-gray-200">
                                    <img class="w-[10px] h-[10px]" src="./src/images/star.svg" alt="">
                                    <div class="">${(item.rating.rate / 20).toFixed(1)}</div>
                                </div>
                            </div>
                            <div class="title line-clamp-2 mt-[15px] text-[14px] lg:text-[17px] font-bold px-[8px] text-zinc-600">${item.title}</div>
                        </div>
                        <div class="py-2">
                            ${Number(item.price.exact_discount_percent) > 0 ? `
                                <div class="flex gap-x-[6px] justify-end items-center text-[13px]">
                                    <div class="old text-gray-400 line-through">${(Number(item.price.rrp_price) / 10).toLocaleString("fa-IR")}</div>
                                    <div class="discount w-[33px] h-[18px] leading-[17px] p-[3px] font-bold rounded-full bg-[#e80d3e] text-white flex justify-center items-center">%<span>${item.price.exact_discount_percent}</span></div>
                                </div>
                            ` : ""}
                            <div class="new text-[15px] font-extrabold flex justify-end items-center gap-x-[4px]">${(Number(item.price.selling_price) / 10).toLocaleString("fa-IR")}<span class="text-[10px]">تومان</span></div>
                        </div>
                    </div>
                </a>
            `
        });
        document.querySelector(".products_8 .btm").innerHTML = mb.join(" ")
        document.querySelector(".products_8 .top .title").innerHTML = res.title
        document.querySelector(".products_8 .top .desc").innerHTML = res.description
    }
    catch (error) {
        console.log(error.message);
    }
};
export default products_8;