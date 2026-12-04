const products_1 = async () => {
    try {
        const data = await fetch("http://localhost:3000/products_1")
        const res = await data.json()
        const mb = res.map((item) => {
            return `
                <a href="">
                    <div class="item relative w-[130px] h-[270px] bg-white p-[8px] rounded-[5px] flex flex-col justify-between">
                        <div class="absolute inset-0 bg-yellow-50/70"></div>
                        <div>
                            <img class="w-[120px] h-[120px] block mx-auto object-cover" src="${item.image.url}" alt="">
                            <div class="title line-clamp-2 mt-[7px] text-[14px] font-bold">${item.title}</div>
                        </div>
                        <div>
                            <div class="flex gap-x-[4px] items-center text-[13px]">
                                <div class="old text-gray-400 line-through">
                                    ${Number(item.price.rrp_price).toLocaleString("fa-IR")}</div>
                                <div class="discount w-[37px] h-[17px] leading-[17px] p-[3px] font-bold rounded-full bg-[#D43232] text-white flex justify-center items-center">%<span>${item.price.exact_discount_percent}</span></div>
                            </div>
                            <div class="new text-[15px] font-extrabold">${Number(item.price.selling_price).toLocaleString("fa-IR")}<span class="text-[10px]">تومان</span></div>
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