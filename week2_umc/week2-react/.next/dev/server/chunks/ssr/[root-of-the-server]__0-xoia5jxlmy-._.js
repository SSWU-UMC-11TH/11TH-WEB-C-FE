module.exports=[(()=>{"use strict";return["[project]/src/api/api-client.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "apiClient",
    ()=>apiClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$2$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/ky@2.2.0/node_modules/ky/distribution/index.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/env.ts [app-rsc] (ecmascript)");
;
;
const apiClient = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$2$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].create({
    baseUrl: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].apiBaseUrl
});
}),"[project]/src/api/auth-api.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "authApi",
    ()=>authApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/auth-store.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/api-client.ts [app-rsc] (ecmascript)");
;
;
const authApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["apiClient"].extend({
    hooks: {
        beforeRequest: [
            ({ request })=>{
                const accessToken = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useAuthStore"].getState().accessToken;
                if (accessToken) {
                    request.headers.set("Authorization", `Bearer ${accessToken}`);
                }
            }
        ],
        afterResponse: [
            ({ response })=>{
                if (response.status === 401) {
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useAuthStore"].getState().setAccessToken(null);
                }
            }
        ]
    }
});
}),"[project]/src/api/favorites/add-favorite.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "addFavorite",
    ()=>addFavorite
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/auth-api.ts [app-rsc] (ecmascript)");
;
async function addFavorite(movieId) {
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["authApi"].post("favorites", {
        json: {
            movieId
        }
    }).json();
    return response.result;
}
}),"[project]/src/api/favorites/get-favorite-status.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getFavoriteStatus",
    ()=>getFavoriteStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/auth-api.ts [app-rsc] (ecmascript)");
;
async function getFavoriteStatus(movieId) {
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["authApi"].get(`favorites/${movieId}`).json();
    return response.result;
}
}),"[project]/src/api/favorites/remove-favorite.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "removeFavorite",
    ()=>removeFavorite
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/auth-api.ts [app-rsc] (ecmascript)");
;
async function removeFavorite(movieId) {
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["authApi"].delete(`favorites/${movieId}`).json();
}
}),"[project]/src/api/movies/get-movie-detail.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getMovieDetail",
    ()=>getMovieDetail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$tmdb$2d$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/tmdb-client.ts [app-rsc] (ecmascript)");
;
function getMovieDetail(movieId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$tmdb$2d$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tmdbClient"].get(`movie/${movieId}`, {
        searchParams: {
            language: "ko-KR"
        }
    }).json();
}
;
}),"[project]/src/api/ratings/create-rating.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createRating",
    ()=>createRating
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/auth-api.ts [app-rsc] (ecmascript)");
;
async function createRating(body) {
    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["authApi"].post("ratings", {
        json: body
    }).json();
    return res.result;
}
}),"[project]/src/api/ratings/delete-rating.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "deleteRating",
    ()=>deleteRating
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/auth-api.ts [app-rsc] (ecmascript)");
;
async function deleteRating(ratingId) {
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["authApi"].delete(`ratings/${ratingId}`);
}
}),"[project]/src/api/ratings/get-member-ratings.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getMemberRatings",
    ()=>getMemberRatings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/api-client.ts [app-rsc] (ecmascript)");
;
async function getMemberRatings(memberId) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$api$2d$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["apiClient"].get(`members/${memberId}/ratings`).json();
}
}),"[project]/src/api/ratings/update-rating.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "updateRating",
    ()=>updateRating
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/auth-api.ts [app-rsc] (ecmascript)");
;
async function updateRating(ratingId, body) {
    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$auth$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["authApi"].patch(`ratings/${ratingId}`, {
        json: body
    }).json();
    return res.result;
}
}),"[project]/src/api/tmdb-client.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "tmdbClient",
    ()=>tmdbClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$2$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/ky@2.2.0/node_modules/ky/distribution/index.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/env.ts [app-rsc] (ecmascript)");
;
;
const tmdbClient = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$2$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].create({
    baseUrl: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].tmdbApiBaseUrl}/`,
    headers: {
        Authorization: `Bearer ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["env"].tmdbAccessToken}`
    }
});
}),"[project]/src/app/movies/[movieId]/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$pages$2f$movies$2f$movie$2d$detail$2d$page$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/pages/movies/movie-detail-page.tsx [app-rsc] (ecmascript)");
;
;
function Page() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$pages$2f$movies$2f$movie$2d$detail$2d$page$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MovieDetailPage"], {}, void 0, false, {
        fileName: "[project]/src/app/movies/[movieId]/page.tsx",
        lineNumber: 4,
        columnNumber: 10
    }, this);
}
}),"[project]/src/components/bookmark-button.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BookmarkButton",
    ()=>BookmarkButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useNavigate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useNavigate.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useMutation.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$get$2d$favorite$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/favorites/get-favorite-status.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$add$2d$favorite$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/favorites/add-favorite.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$remove$2d$favorite$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/favorites/remove-favorite.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/auth-store.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/cn.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
function BookmarkButton({ movieId, variant = "card" }) {
    const navigate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useNavigate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useNavigate"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useQueryClient"])();
    const accessToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useAuthStore"])((state)=>state.accessToken);
    const isLoggedIn = Boolean(accessToken);
    // 1. 해당 영화의 즐겨찾기 여부 조회 (GET /favorites/{movieId})
    const favoriteStatusQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "favorites",
            "status",
            movieId
        ],
        queryFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$get$2d$favorite$2d$status$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getFavoriteStatus"])(movieId),
        enabled: isLoggedIn && movieId > 0
    });
    const isBookmarked = favoriteStatusQuery.data?.isFavorite ?? false;
    // 2. 즐겨찾기 등록 / 해제 뮤테이션 (POST /favorites, DELETE /favorites/{movieId})
    const toggleMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: async ()=>{
            if (isBookmarked) {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$remove$2d$favorite$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeFavorite"])(movieId);
            } else {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$favorites$2f$add$2d$favorite$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addFavorite"])(movieId);
            }
        },
        onSuccess: ()=>{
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
        },
        onError: ()=>{
            alert("즐겨찾기 처리에 실패했습니다. 다시 시도해 주세요.");
        }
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
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: handleClick,
            disabled: toggleMutation.isPending,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center gap-[8px] px-[18px] py-[10px] rounded-[10px] text-[13px] font-[600] cursor-pointer transition-all duration-200 ease-in-out shadow-sm active:scale-95 border disabled:opacity-60", isBookmarked ? "bg-[#2563eb] hover:bg-[#1d4ed8] text-white border-[#1d4ed8]" : "bg-white hover:bg-[#f9fafb] text-[#374151] border-[#e5e7eb]"),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 24 24",
                    fill: isBookmarked ? "currentColor" : "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/bookmark-button.tsx",
                        lineNumber: 93,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/bookmark-button.tsx",
                    lineNumber: 83,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: isBookmarked ? "즐겨찾기 완료" : "즐겨찾기"
                }, void 0, false, {
                    fileName: "[project]/src/components/bookmark-button.tsx",
                    lineNumber: 96,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/bookmark-button.tsx",
            lineNumber: 72,
            columnNumber: 7
        }, this);
    }
    // 카드용 버튼
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: handleClick,
        disabled: toggleMutation.isPending,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])("absolute top-[8px] right-[8px] w-[28px] h-[28px] rounded-[6px] flex items-center justify-center p-0 cursor-pointer transition-all duration-200 ease-in-out border disabled:opacity-60", isBookmarked ? "bg-[#2563eb] border-[#1d4ed8]" : "bg-black/80 border-white/20"),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: isBookmarked ? "/icons/bookmark.svg" : "/icons/bookmark-outline.svg",
            alt: isBookmarked ? "북마크 취소" : "북마크 하기",
            className: "w-[16px] h-[16px] brightness-0 invert"
        }, void 0, false, {
            fileName: "[project]/src/components/bookmark-button.tsx",
            lineNumber: 114,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/bookmark-button.tsx",
        lineNumber: 103,
        columnNumber: 5
    }, this);
}
}),"[project]/src/config/env.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "env",
    ()=>env
]);
const tmdbApiBaseUrl = ("TURBOPACK compile-time value", "https://api.themoviedb.org/3/");
const tmdbAccessToken = ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhZjNiOTcwMjE4NTQ4NjI5ZmQ4MjJkNWIyMWZlY2E2NyIsIm5iZiI6MTc5MzExNzA0Ny43NzksInN1YiI6IjZhZTBjYjc3ZDc4YjM5NjAxYTEyMTM0YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.-Km8jYDGJuODwUjHQGCeY2lW-i_R7Na8UUUUq8-3H6g");
const apiBaseUrl = ("TURBOPACK compile-time value", "http://localhost:8080/") || "";
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
const env = {
    tmdbApiBaseUrl,
    tmdbAccessToken,
    apiBaseUrl
};
}),"[project]/src/pages/movies/movie-detail-page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MovieDetailPage",
    ()=>MovieDetailPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$link$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/link.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useNavigate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useNavigate.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useParams$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useParams.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useMutation.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$bookmark$2d$button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/bookmark-button.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$movies$2f$tmdb$2d$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/movies/tmdb-image.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$movies$2f$get$2d$movie$2d$detail$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/movies/get-movie-detail.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$movies$2f$get$2d$movie$2d$detail$2d$error$2d$message$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/movies/get-movie-detail-error-message.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/auth-store.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$auth$2f$get$2d$member$2d$id$2d$from$2d$token$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/auth/get-member-id-from-token.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$get$2d$member$2d$ratings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/ratings/get-member-ratings.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$create$2d$rating$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/ratings/create-rating.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$update$2d$rating$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/ratings/update-rating.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$delete$2d$rating$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/ratings/delete-rating.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function MovieDetailPage() {
    const { movieId } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useParams$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useParams"])({
        from: "/movies/$movieId"
    });
    const navigate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useNavigate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useNavigate"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useQueryClient"])();
    const accessToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$auth$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useAuthStore"])((state)=>state.accessToken);
    const memberId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$auth$2f$get$2d$member$2d$id$2d$from$2d$token$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMemberIdFromToken"])(accessToken);
    const parsedMovieId = Number(movieId);
    const isValidMovieId = Number.isInteger(parsedMovieId) && parsedMovieId > 0;
    // 1. 영화 상세 데이터 요청
    const movieDetailQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "movies",
            "detail",
            parsedMovieId
        ],
        queryFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$movies$2f$get$2d$movie$2d$detail$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMovieDetail"])(parsedMovieId),
        enabled: isValidMovieId
    });
    // 2. 내 평점 목록 조회 후 현재 영화의 내 평점 찾기
    const memberRatingsQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "ratings",
            "member",
            memberId
        ],
        queryFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$get$2d$member$2d$ratings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMemberRatings"])(memberId),
        enabled: Boolean(memberId) && isValidMovieId
    });
    const existingRating = memberRatingsQuery.data?.find((item)=>item.movieId === parsedMovieId);
    // 평점 및 후기 입력 상태
    const [rating, setRating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useState"])(0);
    const [hoverRating, setHoverRating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useState"])(0);
    const [review, setReview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useState"])("");
    // 서버에서 기존 평점을 불러오면 입력 폼에 초기값 반영
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (existingRating) {
            setRating(existingRating.score);
            setReview(existingRating.comment ?? "");
        } else {
            setRating(0);
            setReview("");
        }
    }, [
        existingRating
    ]);
    // 3. 평점 등록 / 수정 뮤테이션
    const saveRatingMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: async ()=>{
            if (existingRating) {
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$update$2d$rating$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateRating"])(existingRating.ratingId, {
                    score: rating,
                    comment: review
                });
            }
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$create$2d$rating$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createRating"])({
                movieId: parsedMovieId,
                score: rating,
                comment: review
            });
        },
        onSuccess: async ()=>{
            await queryClient.invalidateQueries({
                queryKey: [
                    "ratings",
                    "member",
                    memberId
                ]
            });
            alert(existingRating ? "평점이 수정되었습니다." : "평점이 등록되었습니다.");
        },
        onError: ()=>{
            alert("평점 저장에 실패했습니다. 다시 시도해 주세요.");
        }
    });
    // 4. 평점 삭제 뮤테이션
    const deleteRatingMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$ratings$2f$delete$2d$rating$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteRating"])(existingRating.ratingId),
        onSuccess: async ()=>{
            await queryClient.invalidateQueries({
                queryKey: [
                    "ratings",
                    "member",
                    memberId
                ]
            });
            setRating(0);
            setReview("");
            alert("평점이 삭제되었습니다.");
        },
        onError: ()=>{
            alert("평점 삭제에 실패했습니다. 다시 시도해 주세요.");
        }
    });
    const isRatingsReady = !memberId || memberRatingsQuery.isSuccess;
    const isRatingUnchanged = existingRating ? rating === existingRating.score && review.trim() === (existingRating.comment ?? "").trim() : false;
    const handleSaveReview = ()=>{
        if (!memberId) {
            if (confirm("로그인이 필요한 기능입니다. 로그인 페이지로 이동할까요?")) {
                navigate({
                    to: "/login"
                });
            }
            return;
        }
        if (!memberRatingsQuery.isSuccess) return;
        if (rating === 0) {
            alert("별점을 선택해 주세요!");
            return;
        }
        if (isRatingUnchanged) {
            alert("변경된 내용이 없습니다.");
            return;
        }
        saveRatingMutation.mutate();
    };
    const handleDeleteReview = ()=>{
        if (!existingRating) return;
        if (confirm("작성한 평점을 삭제할까요?")) {
            deleteRatingMutation.mutate();
        }
    };
    // 잘못된 영화 번호 처리
    if (!isValidMovieId) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full min-h-screen bg-[#f4f5f7] flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "text-center py-[60px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-[18px] font-[700] text-[#111]",
                        children: "올바르지 않은 영화 번호예요."
                    }, void 0, false, {
                        fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                        lineNumber: 135,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$link$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Link"], {
                        to: "/",
                        className: "text-[13px] text-[#2563eb] underline mt-[12px] inline-block",
                        children: "영화 목록으로 돌아가기"
                    }, void 0, false, {
                        fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                        lineNumber: 138,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                lineNumber: 134,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
            lineNumber: 133,
            columnNumber: 7
        }, this);
    }
    // 로딩 상태 UI
    if (movieDetailQuery.isPending) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full min-h-screen bg-[#f4f5f7] flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center py-[60px] text-[#6b7280]",
                children: "영화를 불러오는 중입니다..."
            }, void 0, false, {
                fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                lineNumber: 153,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
            lineNumber: 152,
            columnNumber: 7
        }, this);
    }
    // 에러 상태 또는 데이터가 없는 경우 UI
    if (movieDetailQuery.isError || !movieDetailQuery.data) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full min-h-screen bg-[#f4f5f7] flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "text-center py-[60px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-[18px] font-[700] text-[#111]",
                        children: movieDetailQuery.isError ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$movies$2f$get$2d$movie$2d$detail$2d$error$2d$message$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMovieDetailErrorMessage"])(movieDetailQuery.error) : "영화를 찾을 수 없어요."
                    }, void 0, false, {
                        fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                        lineNumber: 165,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$link$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Link"], {
                        to: "/",
                        className: "text-[13px] text-[#2563eb] underline mt-[12px] inline-block",
                        children: "영화 목록으로 돌아가기"
                    }, void 0, false, {
                        fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                        lineNumber: 170,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                lineNumber: 164,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
            lineNumber: 163,
            columnNumber: 7
        }, this);
    }
    const movie = movieDetailQuery.data;
    const formattedRuntime = movie.runtime ? (()=>{
        const hours = Math.floor(movie.runtime / 60);
        const minutes = movie.runtime % 60;
        return hours > 0 ? `${hours}시간 ${minutes}분` : `${minutes}분`;
    })() : "상영 시간 정보가 없어요.";
    const posterUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$movies$2f$tmdb$2d$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTmdbPosterUrl"])(movie.poster_path);
    const backdropUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$movies$2f$tmdb$2d$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTmdbBackdropUrl"])(movie.backdrop_path);
    const isSubmitting = saveRatingMutation.isPending || deleteRatingMutation.isPending;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full min-h-screen bg-[#f4f5f7] font-sans text-[#111] flex flex-col justify-between",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "relative w-full h-[360px] bg-black text-white overflow-hidden",
                        children: [
                            backdropUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: backdropUrl,
                                alt: "",
                                "aria-hidden": "true",
                                className: "absolute inset-0 w-full h-full object-cover opacity-60"
                            }, void 0, false, {
                                fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                lineNumber: 202,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40"
                            }, void 0, false, {
                                fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                lineNumber: 209,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative max-w-[1080px] mx-auto h-full px-[20px] py-[20px] flex flex-col justify-between box-border",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$link$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Link"], {
                                        to: "/",
                                        className: "text-[13px] text-[#e5e7eb] hover:text-white no-underline flex items-center gap-[4px] w-fit",
                                        children: "< 영화 목록"
                                    }, void 0, false, {
                                        fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                        lineNumber: 212,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-[10px]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "text-[32px] font-[800] text-white mb-[8px] leading-tight",
                                                children: movie.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                lineNumber: 220,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[13px] text-[#d1d5db] mb-[6px]",
                                                children: movie.original_title
                                            }, void 0, false, {
                                                fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                lineNumber: 223,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[12px] text-[#9ca3af]",
                                                children: [
                                                    movie.release_date,
                                                    " ",
                                                    movie.genres.map((g)=>g.name).join(" · "),
                                                    " ·",
                                                    " ",
                                                    formattedRuntime
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                lineNumber: 226,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                        lineNumber: 219,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                        lineNumber: 200,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "max-w-[1080px] mx-auto px-[20px] py-[32px] box-border",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col lg:flex-row gap-[32px] items-start justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col md:flex-row gap-[28px] items-start flex-1",
                                    children: [
                                        posterUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: posterUrl,
                                            alt: `${movie.title} 포스터`,
                                            className: "w-[180px] h-[260px] object-cover rounded-[12px] shadow-md shrink-0"
                                        }, void 0, false, {
                                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                            lineNumber: 241,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-[180px] h-[260px] bg-[#e5e7eb] rounded-[12px] shadow-md shrink-0 flex items-center justify-center text-[12px] text-[#9ca3af]",
                                            children: "이미지 없음"
                                        }, void 0, false, {
                                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                            lineNumber: 247,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col justify-start gap-[12px] flex-1",
                                            children: [
                                                movie.tagline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "text-[18px] font-[700] text-[#111111]",
                                                    children: movie.tagline
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                    lineNumber: 254,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[13px] text-[#4b5563] leading-relaxed max-w-[500px]",
                                                    children: movie.overview
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                    lineNumber: 258,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-[16px]",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$bookmark$2d$button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BookmarkButton"], {
                                                        movieId: movie.id,
                                                        variant: "detail"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                        lineNumber: 263,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                    lineNumber: 262,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                            lineNumber: 252,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                    lineNumber: 239,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full lg:w-[320px] shrink-0 border-t lg:border-t-0 lg:border-l border-[#e5e7eb] pt-[24px] lg:pt-0 lg:pl-[32px]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-[18px] font-[700] text-[#111111]",
                                            children: "내 평점"
                                        }, void 0, false, {
                                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                            lineNumber: 270,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[11px] text-[#94979c] mb-[10px]",
                                            children: "별점은 필수, 후기는 선택이에요."
                                        }, void 0, false, {
                                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                            lineNumber: 273,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-start gap-[4px] mb-[8px]",
                                            children: [
                                                1,
                                                2,
                                                3,
                                                4,
                                                5
                                            ].map((star)=>{
                                                const activeRating = hoverRating || rating;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setRating(star),
                                                    onMouseEnter: ()=>setHoverRating(star),
                                                    onMouseLeave: ()=>setHoverRating(0),
                                                    className: "w-[35px] h-[35px] flex items-center justify-center bg-white border border-[#e5e7eb] rounded-[10px] transition-colors hover:border-[#2563eb] active:scale-95 cursor-pointer",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        width: "23",
                                                        height: "23",
                                                        viewBox: "0 0 24 24",
                                                        fill: activeRating >= star ? "#2563eb" : "#464749",
                                                        className: "transition-colors duration-150",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                            lineNumber: 297,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                        lineNumber: 290,
                                                        columnNumber: 23
                                                    }, this)
                                                }, star, false, {
                                                    fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                    lineNumber: 282,
                                                    columnNumber: 21
                                                }, this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                            lineNumber: 278,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                            value: review,
                                            onChange: (e)=>setReview(e.target.value),
                                            placeholder: "영화를 보고 느낀 점을 남겨보세요.",
                                            className: "w-full h-[100px] p-[12px] text-[12px] bg-white border border-[#e5e7eb] rounded-[10px] resize-none focus:outline-none focus:border-[#2563eb] placeholder:text-[#9ca3af] box-border mb-[12px]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                            lineNumber: 305,
                                            columnNumber: 15
                                        }, this),
                                        memberId && memberRatingsQuery.isError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>memberRatingsQuery.refetch(),
                                            className: "w-full py-[12px] bg-white hover:bg-[#f9fafb] text-[#dc2626] border border-[#fecaca] text-[13px] font-[600] rounded-[10px] transition-colors cursor-pointer",
                                            children: "평점 정보 불러오기 실패 · 다시 시도"
                                        }, void 0, false, {
                                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                            lineNumber: 314,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-[8px]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: handleSaveReview,
                                                    disabled: isSubmitting || !isRatingsReady || isRatingUnchanged,
                                                    className: "flex-1 py-[12px] bg-[#1e293b] hover:bg-[#0f172a] text-white text-[13px] font-[600] rounded-[10px] transition-colors active:scale-95 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed",
                                                    children: memberId && memberRatingsQuery.isPending ? "평점 불러오는 중..." : existingRating ? "평점 수정" : "평점 저장"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                    lineNumber: 323,
                                                    columnNumber: 19
                                                }, this),
                                                existingRating && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: handleDeleteReview,
                                                    disabled: isSubmitting || !isRatingsReady,
                                                    className: "px-[16px] py-[12px] bg-white hover:bg-[#fef2f2] text-[#dc2626] border border-[#fecaca] text-[13px] font-[600] rounded-[10px] transition-colors active:scale-95 cursor-pointer disabled:opacity-60",
                                                    children: "삭제"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                                    lineNumber: 337,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                            lineNumber: 322,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                                    lineNumber: 269,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                            lineNumber: 237,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                        lineNumber: 236,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "w-full border-t border-[#e5e7eb] bg-white py-[16px] mt-[40px]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-[1080px] mx-auto px-[20px] flex items-center justify-end gap-[8px] text-[11px] text-[#6b7280]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/icons/tmdb-logo.svg",
                            alt: "TMDB Logo",
                            className: "h-[12px] object-contain"
                        }, void 0, false, {
                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                            lineNumber: 356,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "This product uses the TMDB API but is not endorsed or certified by TMDB."
                        }, void 0, false, {
                            fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                            lineNumber: 361,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                    lineNumber: 355,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
                lineNumber: 354,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/pages/movies/movie-detail-page.tsx",
        lineNumber: 197,
        columnNumber: 5
    }, this);
}
}),"[project]/src/stores/auth-store.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useAuthStore",
    ()=>useAuthStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$15_$40$types$2b$react_1d3343de41622c3922efe8a4379f9676$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.0.15_@types+react_1d3343de41622c3922efe8a4379f9676/node_modules/zustand/esm/react.mjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$15_$40$types$2b$react_1d3343de41622c3922efe8a4379f9676$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.0.15_@types+react_1d3343de41622c3922efe8a4379f9676/node_modules/zustand/esm/middleware.mjs [app-rsc] (ecmascript)");
;
;
const useAuthStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$15_$40$types$2b$react_1d3343de41622c3922efe8a4379f9676$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$15_$40$types$2b$react_1d3343de41622c3922efe8a4379f9676$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["persist"])((set)=>({
        accessToken: null,
        setAccessToken: (accessToken)=>set({
                accessToken
            })
    }), {
    name: "umcine-auth-store",
    storage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$15_$40$types$2b$react_1d3343de41622c3922efe8a4379f9676$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createJSONStorage"])(()=>localStorage),
    partialize: (state)=>({
            accessToken: state.accessToken
        })
}));
}),"[project]/src/utils/auth/get-member-id-from-token.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getMemberIdFromToken",
    ()=>getMemberIdFromToken
]);
function getMemberIdFromToken(token) {
    if (!token) return null;
    try {
        const payloadBase64 = token.split(".")[1];
        if (!payloadBase64) return null;
        // Base64Url -> Base64 변환 후 디코딩
        const normalized = payloadBase64.replace(/-/g, "+").replace(/_/g, "/");
        const payload = JSON.parse(atob(normalized));
        const memberId = Number(payload.sub);
        return Number.isInteger(memberId) && memberId > 0 ? memberId : null;
    } catch  {
        return null;
    }
}
}),"[project]/src/utils/cn.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tailwind$2d$merge$40$3$2e$7$2e$0$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tailwind-merge@3.7.0/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-rsc] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tailwind$2d$merge$40$3$2e$7$2e$0$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),"[project]/src/utils/movies/get-movie-detail-error-message.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getMovieDetailErrorMessage",
    ()=>getMovieDetailErrorMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$2$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$utils$2f$type$2d$guards$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/ky@2.2.0/node_modules/ky/distribution/utils/type-guards.js [app-rsc] (ecmascript)");
;
function getMovieDetailErrorMessage(error) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$ky$40$2$2e$2$2e$0$2f$node_modules$2f$ky$2f$distribution$2f$utils$2f$type$2d$guards$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isHTTPError"])(error) && error.response.status === 404) {
        return "영화를 찾을 수 없어요.";
    }
    return "영화 정보를 불러오지 못했어요.";
}
}),"[project]/src/utils/movies/tmdb-image.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/src/app/movies/[movieId]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/movies/[movieId]/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0-xoia5jxlmy-._.js.map