import mobile_header from "./modules/mobile_header"
import desktop_header from "./modules/desktop_header"
import slider from "./modules/slider"
import badge from "./modules/badge"
import incredible from "./modules/incredible"
import banner_1 from "./modules/banner_1"
import banner_2 from "./modules/banner_2"
import banner_3 from "./modules/banner_3"
import banner_4 from "./modules/banner_4"
import products_1 from "./modules/products_1"
import products_2 from "./modules/products_2"
import products_3 from "./modules/products_3"
import products_4 from "./modules/products_4"
import products_5 from "./modules/products_5"
import products_6 from "./modules/products_6"
import products_7 from "./modules/products_7"
import products_8 from "./modules/products_8"
import products_9 from "./modules/products_9"
import category from "./modules/category"
import brands from "./modules/brands"
import hottest from "./modules/hottest"
import trending from "./modules/trending"

mobile_header()
desktop_header()
slider()
badge()
incredible()
banner_1()
banner_2()
banner_3()
banner_4()
products_1()
products_2()
products_3()
products_4()
products_5()
products_6()
products_7()
products_8()
products_9()
category()
brands()
trending()
hottest()


const description = document.getElementById("description");
const readMore = document.getElementById("readMore");
const readLess = document.getElementById("readLess");

readMore.addEventListener("click", () => {
    description.classList.remove("line-clamp-4");
    readMore.classList.add("hidden");
    readLess.classList.remove("hidden");
});

readLess.addEventListener("click", () => {
    description.classList.add("line-clamp-4");
    readLess.classList.add("hidden");
    readMore.classList.remove("hidden");
});
