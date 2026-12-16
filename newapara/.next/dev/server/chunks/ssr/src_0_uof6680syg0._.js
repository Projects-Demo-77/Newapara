module.exports = [
"[project]/src/Data/projectsData.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "projectsData",
    ()=>projectsData
]);
const projectsData = [
    {
        id: 1,
        title: "Amarterra Villas Resort Nusa Dua, Autograph Collection",
        service: "Hotel Management",
        market: "Indonesia",
        location: "Nusa Dua, Bali, Indonesia",
        image: "/projects/amarterra-villas-nusa-dua.webp",
        text: "A collection of private pool villas inspired by Balinese heritage, Amarterra offers an intimate sanctuary within the exclusive enclave of Nusa Dua. Contemporary design, personalised service and tranquil surroundings create a uniquely immersive island escape.",
        link: "/services#hotel-management"
    },
    {
        id: 2,
        title: "The Halcyon Private Isles Maldives, Autograph Collection",
        service: "Hotel Management",
        market: "Maldives",
        location: "Maldives",
        image: "/projects/halcyon-private-isles-maldives.webp",
        text: "A secluded two-island retreat, The Halcyon Private Isles redefines Maldivian luxury through unparalleled privacy, bespoke experiences and untouched natural beauty. Here, every journey is crafted around freedom, exclusivity and meaningful connection.",
        link: "/services#hotel-management"
    },
    {
        id: 3,
        title: "The Westin Jakarta",
        service: "Hotel Asset Management",
        market: "Indonesia",
        location: "Jakarta, Indonesia",
        image: "/projects/the-westin-jakarta.jpg",
        text: "Soaring above Jakarta’s skyline, The Westin Jakarta delivers a refined city escape where modern luxury, wellness and personalised service come together. From its acclaimed dining venues and expansive city views to its restorative experiences designed to enhance every stay, the hotel offers an elevated perspective on Indonesia’s vibrant capital.",
        link: "/services#hotel-asset-management"
    },
    {
        id: 4,
        title: "Madi Paidi Bangkok, Autograph Collection",
        service: "Hotel Asset Management",
        market: "Thailand",
        location: "Bangkok, Thailand",
        image: "/projects/madi-paidi-bangkok.jpeg",
        text: "Rooted in the individuality that defines the Autograph Collection, Madi Paidi Bangkok is a refined sanctuary in the heart of the city where modern luxury meets Bangkok’s dynamic energy. Thoughtfully curated spaces, elevated dining experiences and bespoke service create a destination that is both intimately local and unmistakably distinctive.",
        link: "/services#hotel-asset-management"
    },
    {
        id: 5,
        title: "Howard Plaza Taipei, Autograph Collection",
        service: "Hotel Design & Project Management",
        market: "Taiwan",
        location: "Taipei, Taiwan",
        image: "/projects/howard-plaza-taipei.png",
        text: "Howard Plaza Hotel Taipei reflects the warmth of traditional Taiwanese hospitality combined with the convenience and sophistication of a modern city retreat. Located in one of Taipei’s most vibrant districts, the hotel offers an inviting blend of comfort, authentic dining experiences and personalised service, providing a welcoming gateway to the culture, commerce and energy of Taiwan’s capital.",
        link: "/services#hotel-design-project-management"
    },
    {
        id: 6,
        title: "Montien Riverside Hotel Bangkok",
        service: "Hotel Design & Project Management",
        market: "Thailand",
        location: "Bangkok, Thailand",
        image: "/projects/montien-riverside-hotel.jpeg",
        text: "Framed by panoramic views of the Chao Phraya River, Montien Riverside Hotel Bangkok invites guests to experience Bangkok from a more relaxed perspective. Rich in Thai heritage and renowned for its genuine hospitality, the hotel combines riverside tranquillity, local culture and thoughtful service to create a memorable urban retreat",
        link: "/services#hotel-design-project-management"
    },
    {
        id: 7,
        title: "JW Marriott Gold Coast Resort & Spa",
        service: "Hotel Advisory",
        market: "Australia",
        location: "Gold Coast, Australia",
        image: "/projects/jw-marriott-gold-coast.jpeg",
        text: "JW Marriott Gold Coast Resort & Spa blends the energy of Australia’s most iconic beach destination with the warmth and refinement of a world-class resort. From its award-winning restaurants and tranquil spa to its unique saltwater lagoon and family-friendly experiences, every stay is designed to inspire connection, relaxation and discovery.",
        link: "/services/#hotel-advisory"
    },
    {
        id: 8,
        title: "The St. Regis Goa Resort",
        service: "Hotel Advisory",
        market: "India",
        location: "Goa, India",
        image: "/projects/the-st-regis-goa.jpg",
        text: "Set amid lush gardens, tranquil lagoons and direct access to pristine beaches, The St. Regis Goa offers an elevated coastal escape infused with bespoke luxury and signature St. Regis traditions. A destination where indulgence, culture and effortless sophistication come together.",
        link: "/services/#hotel-advisory"
    }
];
}),
"[project]/src/components/Projects/ProjectsList.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectsList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Data$2f$projectsData$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/Data/projectsData.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
// Filter options are made from the data, so a new project with a new market
// or service shows up in the filter by itself. [...new Set()] removes duplicates.
const services = [
    ...new Set(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Data$2f$projectsData$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["projectsData"].map((item)=>item.service))
];
const markets = [
    ...new Set(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Data$2f$projectsData$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["projectsData"].map((item)=>item.market))
];
function ProjectsList() {
    // "all" = no filter on that dropdown
    const [service, setService] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("all");
    const [market, setMarket] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("all");
    // A project is shown when it matches BOTH selected filters
    // (a filter set to "all" matches every project)
    const filtered = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$Data$2f$projectsData$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["projectsData"].filter((item)=>(service === "all" || item.service === service) && (market === "all" || item.market === market));
    // Reset both filters
    const reset = ()=>{
        setService("all");
        setMarket("all");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "bg-white pb-16 lg:pb-24",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "border-b border-[#e3e3e3] py-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[15px] font-semibold uppercase tracking-[0.10em] text-secondary",
                            children: "Refine the selection"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                            lineNumber: 38,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-3 flex flex-wrap items-end gap-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            htmlFor: "service",
                                            className: "block text-[15px] font-semibold uppercase tracking-[0.1em] text-primary mb-2",
                                            children: "Service"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                            lineNumber: 46,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            id: "service",
                                            value: service,
                                            onChange: (e)=>setService(e.target.value),
                                            className: "mt-1 w-[280px] border border-gray-300 bg-white px-3 py-2 text-[15px] text-primary focus:outline-none focus-visible:border-secondary",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "all",
                                                    children: "All services"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                                    lineNumber: 58,
                                                    columnNumber: 33
                                                }, this),
                                                services.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: item,
                                                        children: item
                                                    }, item, false, {
                                                        fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                                        lineNumber: 61,
                                                        columnNumber: 37
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                            lineNumber: 52,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                    lineNumber: 45,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            htmlFor: "market",
                                            className: "block text-[15px] font-semibold uppercase tracking-[0.1em] text-primary mb-2",
                                            children: "Market"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                            lineNumber: 68,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            id: "market",
                                            value: market,
                                            onChange: (e)=>setMarket(e.target.value),
                                            className: "mt-1 w-[200px] border border-gray-300 bg-white px-3 py-2 text-[15px] text-primary focus:outline-none focus-visible:border-secondary",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "all",
                                                    children: "All markets"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                                    lineNumber: 80,
                                                    columnNumber: 33
                                                }, this),
                                                markets.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: item,
                                                        children: item
                                                    }, item, false, {
                                                        fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                                        lineNumber: 83,
                                                        columnNumber: 37
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                            lineNumber: 74,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                    lineNumber: 67,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: reset,
                                    className: "btn-primary py-[7px]",
                                    children: "Reset filters"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                    lineNumber: 89,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                            lineNumber: 42,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "sr-only",
                            "aria-live": "polite",
                            children: [
                                filtered.length,
                                " projects shown"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                            lineNumber: 95,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                    lineNumber: 37,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-16 grid grid-cols-1 gap-x-20 gap-y-20 md:grid-cols-2",
                    children: filtered.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                            className: "group flex h-full flex-col",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.link,
                                    className: "relative block aspect-[3/2] overflow-hidden",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                        src: item.image,
                                        alt: item.title,
                                        fill: true,
                                        sizes: "(min-width: 768px) 50vw, 100vw",
                                        className: "object-cover transition-transform duration-500 group-hover:scale-105"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                        lineNumber: 111,
                                        columnNumber: 33
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                    lineNumber: 110,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-semibold uppercase tracking-[0.10em] text-secondary",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: item.service
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                            lineNumber: 122,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: item.location
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                            lineNumber: 123,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                    lineNumber: 121,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "mt-3 text-[42px] font-medium leading-[1.2]",
                                    children: item.title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                    lineNumber: 127,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-3 mb-6 text-[15px] leading-[1.9]",
                                    children: item.text
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                    lineNumber: 129,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-auto border-t border-gray-300 pt-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: item.link,
                                        className: "btn-third text-[15px] font-semibold",
                                        children: [
                                            "Explore ",
                                            item.service
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                        lineNumber: 133,
                                        columnNumber: 33
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                                    lineNumber: 132,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, item.id, true, {
                            fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                            lineNumber: 106,
                            columnNumber: 25
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                    lineNumber: 102,
                    columnNumber: 17
                }, this),
                filtered.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-12 text-[15px]",
                    children: "No projects match your selection. Please reset the filters."
                }, void 0, false, {
                    fileName: "[project]/src/components/Projects/ProjectsList.jsx",
                    lineNumber: 143,
                    columnNumber: 21
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Projects/ProjectsList.jsx",
            lineNumber: 34,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Projects/ProjectsList.jsx",
        lineNumber: 33,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=src_0_uof6680syg0._.js.map