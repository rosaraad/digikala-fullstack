const desktop_header = async () => {
    try {
        const response = await fetch("http://localhost:3000/desktop_header");
        const res = await response.json();

        const categories = Array.isArray(res) ? res : res.desktop_header;

        const header = document.querySelector(".header-btm");
        const trigger = document.querySelector(".desktop-category-trigger");
        const panel = document.querySelector(".desktop-mega-menu");
        const mainCategories = document.querySelector(".desktop-main-categories");
        const subcategories = document.querySelector(".desktop-subcategories");

        mainCategories.innerHTML = categories.map((item, index) => `
            <div
                class="desktop-main-category flex items-center justify-between h-[58px] px-[15px] cursor-pointer text-[13px] font-bold text-zinc-700 hover:bg-white hover:text-[#E40238] transition-colors duration-200 ${index === 0 ? 'bg-white text-[#E40238]' : ''}"
                data-index="${index}">
                <span>${item.title}</span>
            </div>
        `).join("");

        const renderSubcategories = (category) => {
            const columns = {};

            (category.children || []).forEach(item => {
                const columnNumber = item.column_number || 1;

                if (!columns[columnNumber]) {
                    columns[columnNumber] = [];
                }

                columns[columnNumber].push(item);
            });

            const sortedColumns = Object.keys(columns).sort((a, b) => Number(a) - Number(b));

            subcategories.innerHTML = `
                <div class="flex items-center justify-start mb-[25px]">
                    <a href="${category.plp_url?.url || category.url?.url || '#'}"
                       class="text-[13px] font-bold text-sky-800 hover:text-[#E40238]">
                        همه محصولات ${category.title}
                    </a>
                </div>

                <div class="grid grid-cols-4 gap-x-[2%] gap-y-[15px] w-full">
                    ${sortedColumns.map(columnNumber => `
                        <div class="flex flex-col gap-y-[18px]">
                            ${columns[columnNumber]
                                .sort((a, b) => (a.row_number || 0) - (b.row_number || 0))
                                .map(item => `
                                    <div class="flex flex-col gap-y-[13px]">

                                        <a href="${item.url?.url || '#'}"
                                           class="text-[14px] font-extrabold text-zinc-800 hover:text-[#E40238]">
                                            <span class="text-[#E40238] ml-[5px]">|</span>
                                            ${item.title}
                                        </a>

                                        ${(item.children || []).map(child => `
                                            <a href="${child.url?.url || '#'}"
                                               class="text-[13px] text-zinc-500 hover:text-[#E40238] transition-colors duration-200">
                                                ${child.title}
                                            </a>
                                        `).join("")}

                                    </div>
                                `).join("")}
                        </div>
                    `).join("")}
                </div>
            `;
        };

        const categoryItems = document.querySelectorAll(".desktop-main-category");

        categoryItems.forEach(element => {
            element.addEventListener("mouseenter", () => {
                categoryItems.forEach(item => {
                    item.classList.remove("bg-white", "text-[#E40238]");
                });

                element.classList.add("bg-white", "text-[#E40238]");

                const category = categories[Number(element.dataset.index)];
                renderSubcategories(category);
            });
        });

        trigger.addEventListener("mouseenter", () => {
            panel.classList.remove("hidden");

            if (categories.length > 0) {
                renderSubcategories(categories[0]);
            }
        });

        const categoryWrapper = document.querySelector(".desktop-category-wrapper");
        categoryWrapper.addEventListener("mouseleave", () => {
            panel.classList.add("hidden");
        });

        const menu = document.querySelector(".header-menu");
        const items = document.querySelectorAll(".desktop-header-menu-item:not(.desktop-category-trigger)");
        const underline = document.querySelector(".desktop-header-menu-underline");

        items.forEach(item => {
            item.addEventListener("mouseenter", () => {
                const itemRect = item.getBoundingClientRect();
                const menuRect = menu.getBoundingClientRect();

                underline.style.width = itemRect.width + "px";
                underline.style.right = (menuRect.right - itemRect.right) + "px";
            });
        });

        menu.addEventListener("mouseleave", () => {
            underline.style.width = "0";
        });

    } catch (error) {
        console.log(error.message);
    }
};

export default desktop_header;