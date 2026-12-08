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
                    <div class="item w-32.5 h-57.5 lg:w-41.25 lg:h-70 bg-white p-2 flex flex-col justify-between ${radius}">
                        <img class="w-28.75 h-28.75 block mx-auto" src="${item.image.url}" alt="">
                        <div class="title line-clamp-2 mt-1.75 text-[14px] lg:text-[17px]">${item.title}</div>
                        <div class="text-center">
                            <div class="flex gap-x-1 mt-1.25 items-center text-[13px]">
                                <div class="discount w-9.25 h-4.25 leading-4.25 p-0.75 font-bold rounded-full bg-[#D43232] text-white flex justify-center items-center">%<span>${item.price.exact_discount_percent}</span></div>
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