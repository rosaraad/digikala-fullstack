const incredible = async () => {
    try {
        const data = await fetch("http://localhost:3000/incredible")
        const res = await data.json()
        const mb = res.map((item, index) => {

            let radius = "";

            if (index === 0) {
                radius = "rounded-r-[10px]";
            } 

            return `
                <a href="">
                    <div class="item w-[130px] h-[230px] lg:w-[165px] lg:h-[280px] bg-white p-[8px] flex flex-col justify-between ${radius}">
                        <img class="w-[115px] h-[115px] block mx-auto" src="${item.image.url}" alt="">
                        <div class="title line-clamp-2 mt-[7px] text-[14px] lg:text-[17px]">${item.title}</div>
                        <div class="text-center">
                            <div class="flex gap-x-[4px] mt-[5px] items-center text-[13px]">
                                <div class="discount w-[37px] h-[17px] leading-[17px] p-[3px] font-bold rounded-full bg-[#D43232] text-white flex justify-center items-center">%<span>${item.price.exact_discount_percent}</span></div>
                                <div class="old text-gray-400 line-through">
                                ${(Number(item.price.rrp_price) / 10).toLocaleString("fa-IR")}</div>
                            </div>
                            <div class="new text-[15px] font-extrabold">${(Number(item.price.selling_price) / 10).toLocaleString("fa-IR")}<span class="text-[10px]">تومان</span></div>
                        </div>
                    </div>
                </a>
            `
        });
        document.querySelector(".inc-btm-items").innerHTML = mb.join(" ")
    }
    catch (error) {
        console.log(error.message);
    }
};
export default incredible;