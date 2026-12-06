const category = async () => {
    try {
        const data = await fetch("http://localhost:3000/category")
        const res = await data.json()
        const mb = res.map((item) => {
            return `
                <a href="${item.link.url}">
                    <div class="item w-[70px] h-[105px] lg:w-[105px] lg:h-[120px] rounded-full ">
                        <div class="w-[70px] h-[70px] lg:w-[105px] lg:h-[100px]"><img src="${item.image.url}" alt="${item.title}"></div>
                        <div class="text-[12px] text-center mt-[5px]">${item.title}</div>
                    </div>
                </a>
            `
        });
        document.querySelector(".category").innerHTML = mb.join(" ")
    }
    catch (error) {
        console.log(error.message);
    }
};
export default category;