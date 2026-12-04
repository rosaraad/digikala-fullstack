const slider = async () => {
    try {
        const data = await fetch("http://localhost:3000/slider")
        const res = await data.json()
        const mb = res.map((item) => {
            return `
            <div class="w-[445px] h-[182px] shrink-0 rounded-[10px] overflow-hidden">
                <a href="${item.url.url}">
                    <img
                        class="w-full h-full object-cover"
                        src="${item.image.url}"
                        alt="${item.title}"
                    >
                </a>
            </div>
            `
        });
        document.querySelector(".slider").innerHTML = mb.join(" ")
    }
    catch (error) {
        console.log(error.message);
    }
};
export default slider;