const category = async () => {
    try {
        const data = await fetch("http://localhost:3000/category")
        const res = await data.json()
        const mb = res.map((item) => {
            return `
                <a href="${item.link.url}">
                    <div class="item w-17.5 h-26.25 lg:w-26.25 lg:h-30 rounded-full ">
                        <div class="w-17.5 h-17.5 lg:w-26.25 lg:h-25"><img src="${item.image.url}" alt="${item.title}"></div>
                        <div class="text-[12px] text-center mt-1.25">${item.title}</div>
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