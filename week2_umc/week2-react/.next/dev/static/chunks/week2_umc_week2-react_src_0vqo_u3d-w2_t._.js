(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/week2_umc/week2-react/src/api/favorites/add-favorite.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "addFavorite",
    ()=>addFavorite
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/api/auth-api.ts [app-client] (ecmascript)");
;
async function addFavorite(movieId) {
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authApi"].post("favorites", {
        json: {
            movieId
        }
    }).json();
    return response.result;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/week2_umc/week2-react/src/api/favorites/get-favorite-status.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getFavoriteStatus",
    ()=>getFavoriteStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/api/auth-api.ts [app-client] (ecmascript)");
;
async function getFavoriteStatus(movieId) {
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authApi"].get(`favorites/${movieId}`).json();
    return response.result;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/week2_umc/week2-react/src/api/favorites/remove-favorite.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "removeFavorite",
    ()=>removeFavorite
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/api/auth-api.ts [app-client] (ecmascript)");
;
async function removeFavorite(movieId) {
    await __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authApi"].delete(`favorites/${movieId}`).json();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/week2_umc/week2-react/src/api/movies/get-movies.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getMovies",
    ()=>getMovies
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$tmdb$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/api/tmdb-client.ts [app-client] (ecmascript)");
;
function getMovies({ page = 1 } = {}) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$tmdb$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tmdbClient"].get("movie/popular", {
        searchParams: {
            language: "ko-KR",
            page
        }
    }).json();
}
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/week2_umc/week2-react/src/api/tmdb-client.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "tmdbClient",
    ()=>tmdbClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$2$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/ky@2.2.0/node_modules/ky/distribution/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$config$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/config/env.ts [app-client] (ecmascript)");
;
;
const tmdbClient = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$2$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].create({
    baseUrl: `${__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$config$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["env"].tmdbApiBaseUrl}/`,
    headers: {
        Authorization: `Bearer ${__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$config$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["env"].tmdbAccessToken}`
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/week2_umc/week2-react/src/components/bookmark-button.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BookmarkButton",
    ()=>BookmarkButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useNavigate$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useNavigate.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useMutation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$favorites$2f$get$2d$favorite$2d$status$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/api/favorites/get-favorite-status.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$favorites$2f$add$2d$favorite$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/api/favorites/add-favorite.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$favorites$2f$remove$2d$favorite$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/api/favorites/remove-favorite.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/stores/auth-store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/utils/cn.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
function BookmarkButton({ movieId, variant = "card" }) {
    _s();
    const navigate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useNavigate$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNavigate"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"])();
    const accessToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"])({
        "BookmarkButton.useAuthStore[accessToken]": (state)=>state.accessToken
    }["BookmarkButton.useAuthStore[accessToken]"]);
    const isLoggedIn = Boolean(accessToken);
    // 1. 해당 영화의 즐겨찾기 여부 조회 (GET /favorites/{movieId})
    const favoriteStatusQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "favorites",
            "status",
            movieId
        ],
        queryFn: {
            "BookmarkButton.useQuery[favoriteStatusQuery]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$favorites$2f$get$2d$favorite$2d$status$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFavoriteStatus"])(movieId)
        }["BookmarkButton.useQuery[favoriteStatusQuery]"],
        enabled: isLoggedIn && movieId > 0
    });
    const isBookmarked = favoriteStatusQuery.data?.isFavorite ?? false;
    // 2. 즐겨찾기 등록 / 해제 뮤테이션 (POST /favorites, DELETE /favorites/{movieId})
    const toggleMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: {
            "BookmarkButton.useMutation[toggleMutation]": async ()=>{
                if (isBookmarked) {
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$favorites$2f$remove$2d$favorite$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removeFavorite"])(movieId);
                } else {
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$favorites$2f$add$2d$favorite$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addFavorite"])(movieId);
                }
            }
        }["BookmarkButton.useMutation[toggleMutation]"],
        onSuccess: {
            "BookmarkButton.useMutation[toggleMutation]": ()=>{
                queryClient.invalidateQueries({
                    queryKey: [
                        "favorites",
                        "status",
                        movieId
                    ]
                });
                queryClient.invalidateQueries({
                    queryKey: [
                        "favorites"
                    ]
                });
            }
        }["BookmarkButton.useMutation[toggleMutation]"],
        onError: {
            "BookmarkButton.useMutation[toggleMutation]": ()=>{
                alert("즐겨찾기 처리에 실패했습니다. 다시 시도해 주세요.");
            }
        }["BookmarkButton.useMutation[toggleMutation]"]
    });
    const handleClick = (e)=>{
        e.preventDefault();
        e.stopPropagation();
        if (!isLoggedIn) {
            if (confirm("로그인이 필요한 기능입니다. 로그인 페이지로 이동할까요?")) {
                navigate({
                    to: "/login"
                });
            }
            return;
        }
        if (toggleMutation.isPending) return;
        toggleMutation.mutate();
    };
    // 상세 페이지용 버튼
    if (variant === "detail") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: handleClick,
            disabled: toggleMutation.isPending,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center gap-[8px] px-[18px] py-[10px] rounded-[10px] text-[13px] font-[600] cursor-pointer transition-all duration-200 ease-in-out shadow-sm active:scale-95 border disabled:opacity-60", isBookmarked ? "bg-[#2563eb] hover:bg-[#1d4ed8] text-white border-[#1d4ed8]" : "bg-white hover:bg-[#f9fafb] text-[#374151] border-[#e5e7eb]"),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 24 24",
                    fill: isBookmarked ? "currentColor" : "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
                    }, void 0, false, {
                        fileName: "[project]/week2_umc/week2-react/src/components/bookmark-button.tsx",
                        lineNumber: 93,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/week2_umc/week2-react/src/components/bookmark-button.tsx",
                    lineNumber: 83,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: isBookmarked ? "즐겨찾기 완료" : "즐겨찾기"
                }, void 0, false, {
                    fileName: "[project]/week2_umc/week2-react/src/components/bookmark-button.tsx",
                    lineNumber: 96,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/week2_umc/week2-react/src/components/bookmark-button.tsx",
            lineNumber: 72,
            columnNumber: 7
        }, this);
    }
    // 카드용 버튼
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: handleClick,
        disabled: toggleMutation.isPending,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute top-[8px] right-[8px] w-[28px] h-[28px] rounded-[6px] flex items-center justify-center p-0 cursor-pointer transition-all duration-200 ease-in-out border disabled:opacity-60", isBookmarked ? "bg-[#2563eb] border-[#1d4ed8]" : "bg-black/80 border-white/20"),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: isBookmarked ? "/icons/bookmark.svg" : "/icons/bookmark-outline.svg",
            alt: isBookmarked ? "북마크 취소" : "북마크 하기",
            className: "w-[16px] h-[16px] brightness-0 invert"
        }, void 0, false, {
            fileName: "[project]/week2_umc/week2-react/src/components/bookmark-button.tsx",
            lineNumber: 114,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/week2_umc/week2-react/src/components/bookmark-button.tsx",
        lineNumber: 103,
        columnNumber: 5
    }, this);
}
_s(BookmarkButton, "bCJ2oDsIZIjULpQ6ppLCpj0hXCc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useNavigate$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNavigate"],
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"],
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"]
    ];
});
_c = BookmarkButton;
var _c;
__turbopack_context__.k.register(_c, "BookmarkButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MovieCard",
    ()=>MovieCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$components$2f$bookmark$2d$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/components/bookmark-button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$utils$2f$movies$2f$tmdb$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/utils/movies/tmdb-image.ts [app-client] (ecmascript)");
;
;
;
;
function MovieCard({ movie }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-start w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full aspect-[1/1.05] rounded-[12px] overflow-hidden bg-[#e5e7eb]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                        to: "/movies/$movieId",
                        params: {
                            movieId: String(movie.id)
                        },
                        className: "block w-full h-full",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$utils$2f$movies$2f$tmdb$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTmdbPosterUrl"])(movie.poster_path) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$utils$2f$movies$2f$tmdb$2d$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTmdbPosterUrl"])(movie.poster_path),
                            alt: movie.title,
                            className: "w-full h-full object-cover"
                        }, void 0, false, {
                            fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx",
                            lineNumber: 21,
                            columnNumber: 11
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full h-full bg-[#e5e7eb] flex items-center justify-center text-[11px] text-[#9ca3af]",
                            children: "이미지 없음"
                        }, void 0, false, {
                            fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx",
                            lineNumber: 27,
                            columnNumber: 3
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$components$2f$bookmark$2d$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BookmarkButton"], {
                        movieId: movie.id
                    }, void 0, false, {
                        fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx",
                        lineNumber: 33,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-[6px] text-left w-full",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-[12px] font-bold text-[#1f2937] m-0 whitespace-nowrap overflow-hidden text-ellipsis",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                            to: "/movies/$movieId",
                            params: {
                                movieId: String(movie.id)
                            },
                            className: "text-inherit no-underline",
                            children: movie.title
                        }, void 0, false, {
                            fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] font-normal text-[#9ca3af] mt-[2px] mb-0",
                        children: movie.release_date
                    }, void 0, false, {
                        fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_c = MovieCard;
var _c;
__turbopack_context__.k.register(_c, "MovieCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/week2_umc/week2-react/src/components/movies/movie-grid.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MovieGrid",
    ()=>MovieGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$components$2f$movies$2f$movie$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/components/movies/movie-card.tsx [app-client] (ecmascript)");
;
;
function MovieGrid({ movies }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-5 gap-[14px] w-full",
        children: movies.map((movie)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$components$2f$movies$2f$movie$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MovieCard"], {
                movie: movie
            }, movie.id, false, {
                fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-grid.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/week2_umc/week2-react/src/components/movies/movie-grid.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = MovieGrid;
var _c;
__turbopack_context__.k.register(_c, "MovieGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/week2_umc/week2-react/src/components/movies/pagination.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Pagination",
    ()=>Pagination
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Pagination({ page, totalPages, onPageChange }) {
    const startPage = Math.max(1, Math.min(page - 2, totalPages - 4));
    const visiblePages = Array.from({
        length: Math.min(5, totalPages)
    }, (_, index)=>startPage + index);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center justify-center gap-2 mt-10 mb-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>onPageChange(page - 1),
                disabled: page === 1,
                className: "px-3 h-9 rounded-lg text-sm font-medium\r\n\n          text-gray-600 hover:bg-gray-200\r\n\n          disabled:opacity-30 disabled:cursor-not-allowed\r\n\n          transition-colors",
                children: "<"
            }, void 0, false, {
                fileName: "[project]/week2_umc/week2-react/src/components/movies/pagination.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            visiblePages.map((pageNumber)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>onPageChange(pageNumber),
                    className: `w-9 h-9 rounded-lg text-sm font-semibold
            transition-all duration-200
            ${page === pageNumber ? "bg-[#111827] text-white shadow-md" : "text-gray-600 hover:bg-gray-200"}`,
                    children: pageNumber
                }, pageNumber, false, {
                    fileName: "[project]/week2_umc/week2-react/src/components/movies/pagination.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>onPageChange(page + 1),
                disabled: page === totalPages,
                className: "px-3 h-9 rounded-lg text-sm font-medium\r\n\n          text-gray-600 hover:bg-gray-200\r\n\n          disabled:opacity-30 disabled:cursor-not-allowed\r\n\n          transition-colors",
                children: ">"
            }, void 0, false, {
                fileName: "[project]/week2_umc/week2-react/src/components/movies/pagination.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/week2_umc/week2-react/src/components/movies/pagination.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c = Pagination;
var _c;
__turbopack_context__.k.register(_c, "Pagination");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MovieListPage",
    ()=>MovieListPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$components$2f$movies$2f$movie$2d$grid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/components/movies/movie-grid.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$components$2f$movies$2f$pagination$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/components/movies/pagination.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$movies$2f$get$2d$movies$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/src/api/movies/get-movies.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const MovieListPage = ()=>{
    _s();
    // 현재 페이지 번호 관리
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    // 영화 목록 데이터 요청
    const moviesQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "movies",
            "list",
            {
                page
            }
        ],
        queryFn: {
            "MovieListPage.useQuery[moviesQuery]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$api$2f$movies$2f$get$2d$movies$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getMovies"])({
                    page
                })
        }["MovieListPage.useQuery[moviesQuery]"]
    });
    // API 응답 데이터 가져오기
    const movies = moviesQuery.data?.results ?? [];
    const totalPages = moviesQuery.data?.total_pages ?? 0;
    // 페이지 변경 함수
    const handlePageChange = (nextPage)=>{
        setPage(nextPage);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full min-h-screen flex flex-col bg-[#f4f5f7] font-sans text-[#111]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "w-full max-w-[1080px] mx-auto px-[20px] py-[16px] box-border flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-[22px] font-[800] text-left mt-[12px] mb-[16px] text-[#111]",
                        children: "영화 목록"
                    }, void 0, false, {
                        fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    moviesQuery.isPending ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-[40px] text-center text-[#6b7280]",
                        children: "영화를 불러오는 중입니다..."
                    }, void 0, false, {
                        fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)) : moviesQuery.isError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-[40px] text-center text-[#ef4444]",
                        children: moviesQuery.error.message
                    }, void 0, false, {
                        fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)) : movies.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-[40px] text-center text-[#6b7280]",
                        children: "표시할 영화가 없어요."
                    }, void 0, false, {
                        fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$components$2f$movies$2f$movie$2d$grid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MovieGrid"], {
                                movies: movies
                            }, void 0, false, {
                                fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$src$2f$components$2f$movies$2f$pagination$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pagination"], {
                                page: page,
                                totalPages: totalPages,
                                onPageChange: handlePageChange
                            }, void 0, false, {
                                fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "w-full border-t border-[#e5e7eb] bg-white py-[16px] mt-[40px]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-[1080px] mx-auto px-[20px] flex items-center justify-end gap-[8px] text-[11px] text-[#6b7280]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/icons/tmdb-logo.svg",
                            alt: "TMDB Logo",
                            className: "h-[12px] object-contain"
                        }, void 0, false, {
                            fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                            lineNumber: 63,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "This product uses the TMDB API but is not endorsed or certified by TMDB."
                        }, void 0, false, {
                            fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/week2_umc/week2-react/src/pages/movies/movie-list-page.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(MovieListPage, "FVd15TJK4tpXee+tTABBroSSzkc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"]
    ];
});
_c = MovieListPage;
var _c;
__turbopack_context__.k.register(_c, "MovieListPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/week2_umc/week2-react/src/utils/movies/tmdb-image.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getTmdbBackdropUrl",
    ()=>getTmdbBackdropUrl,
    "getTmdbPosterUrl",
    ()=>getTmdbPosterUrl
]);
const TMDB_POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";
const TMDB_BACKDROP_BASE_URL = "https://image.tmdb.org/t/p/w1280";
function getTmdbPosterUrl(posterPath) {
    return posterPath ? `${TMDB_POSTER_BASE_URL}${posterPath}` : null;
}
function getTmdbBackdropUrl(backdropPath) {
    return backdropPath ? `${TMDB_BACKDROP_BASE_URL}${backdropPath}` : null;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=week2_umc_week2-react_src_0vqo_u3d-w2_t._.js.map