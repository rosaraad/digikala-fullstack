const fs = require("fs");
const http = require("http");

const routes = [
    { url: "/slider", key: "slider" },
    { url: "/badge", key: "badge" },
    { url: "/incredible", key: "incredible" },
    { url: "/banner_1", key: "banner_1" },
    { url: "/products_1", key: "products_1" },
    { url: "/banner_2", key: "banner_2" },
    { url: "/products_2", key: "products_2" },
    { url: "/category", key: "category" },
    { url: "/banner_3", key: "banner_3" },
    { url: "/products_3", key: "products_3" },
    { url: "/products_4", key: "products_4" },
    { url: "/banner_4", key: "banner_4" },
    { url: "/products_5", key: "products_5" },
    { url: "/products_6", key: "products_6" },
    { url: "/products_7", key: "products_7" },
    { url: "/products_8", key: "products_8" },
    { url: "/brands", key: "brands" },
    { url: "/products_9", key: "products_9" },
    { url: "/trending", key: "trending" },
    { url: "/hottest", key: "hottest" },
    { url: "/mobile_header", key: "mobile_header" },
    { url: "/desktop_header", key: "desktop_header" }
];

const server = http.createServer((req, res) => {
    const route = routes.find(item => item.url === req.url);
    if (route && req.method === "GET") {
        fs.readFile("./data-home.json", "utf-8", (error, data) => {
            if (error) {
                res.writeHead(500);
                res.end("Server Error");
                return;
            }
            const db = JSON.parse(data);
            const result = db[route.key];
            res.writeHead(200, {
                "content-type": "application/json",
                "access-control-allow-origin": "*"
            });
            res.end(JSON.stringify(result));
        });
    } else {
        res.writeHead(404);
        res.end("Not Found");
    }
});

server.listen(3000, () => {
    console.log("server is listening on port 3000");
});
