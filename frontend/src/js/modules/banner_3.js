const banner_3 = async () => {
    try {
        const data = await fetch("http://localhost:3000/banner_3")
        const res = await data.json()
        const mb = res.map((item) => {
            return `
                <a href="">
                    <div class="item max-w-full aspect-[460/183] rounded-[7px] lg:rounded-[15px] overflow-hidden">
                        <img class="w-full h-full object-cover" src="${item.image.url}" alt="${item.title}">
                    </div>
                </a>
            `
        });
        document.querySelector(".banner_3").innerHTML = mb.join(" ")
    }
    catch (error) {
        console.log(error.message);
    }
};
export default banner_3;