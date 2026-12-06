const banner_2 = async () => {
    try {
        const data = await fetch("http://localhost:3000/banner_2")
        const res = await data.json()
        const mb = res.map((item) => {
            return `
                <a href="">
                    <div class="item w-full h-[115px] lg:h-[235px] rounded-[7px] lg:rounded-[15px] overflow-hidden">
                        <img class="w-full h-full object-cover" src="${item.image.url}" alt="${item.title}">
                    </div>
                </a>
            `
        });
        document.querySelector(".banner_2").innerHTML = mb.join(" ")
    }
    catch (error) {
        console.log(error.message);
    }
};
export default banner_2;