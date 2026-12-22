(()=>{"use strict";module.exports=["[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+history@1.162.4/node_modules/@tanstack/history/dist/esm/index.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createBrowserHistory",
    ()=>createBrowserHistory,
    "createHashHistory",
    ()=>createHashHistory,
    "createHistory",
    ()=>createHistory,
    "createMemoryHistory",
    ()=>createMemoryHistory,
    "createServerHistory",
    ()=>createServerHistory,
    "normalizeProtocolRelative",
    ()=>normalizeProtocolRelative,
    "parseHref",
    ()=>parseHref
]);
//#region src/index.ts
var stateIndexKey = "__TSR_index";
var popStateEvent = "popstate";
var beforeUnloadEvent = "beforeunload";
/**
* Turn protocol-relative inputs such as "//evil.example" into paths
* such as "/evil.example", keeping navigation on the current origin.
*
* For HTTP(S) URLs, WHATWG parsing ignores leading C0 controls and spaces,
* removes tabs/newlines, and treats backslashes as slashes, so inputs like
* "/\evil.example" also need normalization. This only allocates when those
* rules would make the input protocol-relative.
*/ var protocolRelativePrefix = /^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;
function normalizeProtocolRelative(url) {
    const match = protocolRelativePrefix.exec(url);
    return match ? "/" + url.slice(match[0].length) : url;
}
function normalizeHref(href) {
    if (/[\x00-\x1f\x7f]/.test(href)) href = href.replace(/[\x00-\x1f\x7f]/g, (character)=>"	\n\r".includes(character) ? "" : encodeURIComponent(character));
    return normalizeProtocolRelative(href);
}
function createHistory(opts) {
    let location = opts.getLocation();
    const subscribers = /* @__PURE__ */ new Set();
    const notify = (action)=>{
        location = opts.getLocation();
        subscribers.forEach((subscriber)=>subscriber({
                location,
                action
            }));
    };
    const handleIndexChange = (action)=>{
        if (opts.notifyOnIndexChange ?? true) notify(action);
        else location = opts.getLocation();
    };
    const tryNavigation = async ({ task, navigateOpts, ...actionInfo })=>{
        if (navigateOpts?.ignoreBlocker ?? false) {
            task();
            return;
        }
        const blockers = opts.getBlockers?.() ?? [];
        const isPushOrReplace = actionInfo.type === "PUSH" || actionInfo.type === "REPLACE";
        if (typeof document !== "undefined" && blockers.length && isPushOrReplace) for (const blocker of blockers){
            const nextLocation = parseHref(actionInfo.path, actionInfo.state);
            if (await blocker.blockerFn({
                currentLocation: location,
                nextLocation,
                action: actionInfo.type
            })) {
                opts.onBlocked?.();
                return;
            }
        }
        task();
    };
    return {
        get location () {
            return location;
        },
        get length () {
            return opts.getLength();
        },
        subscribers,
        subscribe: (cb)=>{
            subscribers.add(cb);
            return ()=>{
                subscribers.delete(cb);
            };
        },
        push: (path, state, navigateOpts)=>{
            const currentIndex = location.state[stateIndexKey];
            state = assignKeyAndIndex(currentIndex + 1, state);
            tryNavigation({
                task: ()=>{
                    opts.pushState(path, state);
                    notify({
                        type: "PUSH"
                    });
                },
                navigateOpts,
                type: "PUSH",
                path,
                state
            });
        },
        replace: (path, state, navigateOpts)=>{
            const currentIndex = location.state[stateIndexKey];
            state = assignKeyAndIndex(currentIndex, state);
            tryNavigation({
                task: ()=>{
                    opts.replaceState(path, state);
                    notify({
                        type: "REPLACE"
                    });
                },
                navigateOpts,
                type: "REPLACE",
                path,
                state
            });
        },
        go: (index, navigateOpts)=>{
            tryNavigation({
                task: ()=>{
                    opts.go(index, navigateOpts?.ignoreBlocker ?? false);
                    handleIndexChange({
                        type: "GO",
                        index
                    });
                },
                navigateOpts,
                type: "GO"
            });
        },
        back: (navigateOpts)=>{
            tryNavigation({
                task: ()=>{
                    opts.back(navigateOpts?.ignoreBlocker ?? false);
                    handleIndexChange({
                        type: "BACK"
                    });
                },
                navigateOpts,
                type: "BACK"
            });
        },
        forward: (navigateOpts)=>{
            tryNavigation({
                task: ()=>{
                    opts.forward(navigateOpts?.ignoreBlocker ?? false);
                    handleIndexChange({
                        type: "FORWARD"
                    });
                },
                navigateOpts,
                type: "FORWARD"
            });
        },
        canGoBack: ()=>location.state[stateIndexKey] !== 0,
        createHref: (str)=>opts.createHref(str),
        block: (blocker)=>{
            if (!opts.setBlockers) return ()=>{};
            const blockers = opts.getBlockers?.() ?? [];
            opts.setBlockers([
                ...blockers,
                blocker
            ]);
            return ()=>{
                const blockers = opts.getBlockers?.() ?? [];
                opts.setBlockers?.(blockers.filter((b)=>b !== blocker));
            };
        },
        flush: ()=>opts.flush?.(),
        destroy: ()=>opts.destroy?.(),
        notify,
        _getBlockers: ()=>opts.getBlockers?.() ?? []
    };
}
function assignKeyAndIndex(index, state) {
    const key = createRandomKey();
    return {
        ...state,
        key,
        __TSR_key: key,
        [stateIndexKey]: index
    };
}
/**
* Creates a history object that can be used to interact with the browser's
* navigation. This is a lightweight API wrapping the browser's native methods.
* It is designed to work with TanStack Router, but could be used as a standalone API as well.
* IMPORTANT: This API implements history throttling via a microtask to prevent
* excessive calls to the history API. In some browsers, calling history.pushState or
* history.replaceState in quick succession can cause the browser to ignore subsequent
* calls. This API smooths out those differences and ensures that your application
* state will *eventually* match the browser state. In most cases, this is not a problem,
* but if you need to ensure that the browser state is up to date, you can use the
* `history.flush` method to immediately flush all pending state changes to the browser URL.
* @param opts
* @param opts.getHref A function that returns the current href (path + search + hash)
* @param opts.createHref A function that takes a path and returns a href (path + search + hash)
* @returns A history instance
*/ function createBrowserHistory(opts) {
    const win = opts?.window ?? (typeof document !== "undefined" ? window : void 0);
    const originalPushState = win.history.pushState;
    const originalReplaceState = win.history.replaceState;
    let blockers = [];
    const _getBlockers = ()=>blockers;
    const _setBlockers = (newBlockers)=>blockers = newBlockers;
    const createHref = (path)=>normalizeHref(opts?.createHref ? opts.createHref(path) : path);
    const parseLocation = opts?.parseLocation ?? (()=>parseHref(`${win.location.pathname}${win.location.search}${win.location.hash}`, win.history.state));
    if (!win.history.state?.__TSR_key && !win.history.state?.key) {
        const addedKey = createRandomKey();
        win.history.replaceState({
            [stateIndexKey]: 0,
            key: addedKey,
            __TSR_key: addedKey
        }, "");
    }
    let currentLocation = parseLocation();
    let rollbackLocation;
    let nextPopIsGo = false;
    let ignoreNextPop = false;
    let skipBlockerNextPop = false;
    let ignoreNextBeforeUnload = false;
    const getLocation = ()=>currentLocation;
    let next;
    const flush = ()=>{
        if (!next) return;
        history._ignoreSubscribers = true;
        (next[2] ? win.history.pushState : win.history.replaceState)(next[1], "", next[0]);
        history._ignoreSubscribers = false;
        next = void 0;
        rollbackLocation = void 0;
    };
    const queueHistoryAction = (isPush, destHref, state)=>{
        const href = opts?.createHref ? createHref(destHref) : void 0;
        const hasPendingAction = !!next;
        if (!hasPendingAction) rollbackLocation = currentLocation;
        currentLocation = parseHref(destHref, state);
        next = [
            href ?? currentLocation.href,
            state,
            next?.[2] || isPush
        ];
        if (!hasPendingAction) queueMicrotask(()=>flush());
    };
    const onPushPop = (type)=>{
        currentLocation = parseLocation();
        history.notify({
            type
        });
    };
    const onPushPopEvent = async ()=>{
        ignoreNextBeforeUnload = false;
        if (ignoreNextPop) {
            ignoreNextPop = false;
            return;
        }
        const nextLocation = parseLocation();
        const delta = nextLocation.state[stateIndexKey] - currentLocation.state[stateIndexKey];
        const isForward = delta === 1;
        const isBack = delta === -1;
        const isGo = !isForward && !isBack || nextPopIsGo;
        nextPopIsGo = false;
        const action = isGo ? "GO" : isBack ? "BACK" : "FORWARD";
        const notify = isGo ? {
            type: "GO",
            index: delta
        } : {
            type: isBack ? "BACK" : "FORWARD"
        };
        if (skipBlockerNextPop) skipBlockerNextPop = false;
        else {
            const blockers = _getBlockers();
            if (typeof document !== "undefined" && blockers.length) {
                for (const blocker of blockers)if (await blocker.blockerFn({
                    currentLocation,
                    nextLocation,
                    action
                })) {
                    ignoreNextPop = true;
                    win.history.go(-delta);
                    history.notify(notify);
                    return;
                }
            }
        }
        currentLocation = parseLocation();
        history.notify(notify);
    };
    const onBeforeUnload = (e)=>{
        if (ignoreNextBeforeUnload) {
            ignoreNextBeforeUnload = false;
            return;
        }
        let shouldBlock = false;
        const blockers = _getBlockers();
        if (typeof document !== "undefined" && blockers.length) for (const blocker of blockers){
            const shouldHaveBeforeUnload = blocker.enableBeforeUnload ?? true;
            if (shouldHaveBeforeUnload === true) {
                shouldBlock = true;
                break;
            }
            if (typeof shouldHaveBeforeUnload === "function" && shouldHaveBeforeUnload() === true) {
                shouldBlock = true;
                break;
            }
        }
        if (shouldBlock) {
            e.preventDefault();
            return e.returnValue = "";
        }
    };
    const history = createHistory({
        getLocation,
        getLength: ()=>win.history.length,
        pushState: (href, state)=>queueHistoryAction(true, href, state),
        replaceState: (href, state)=>queueHistoryAction(false, href, state),
        back: (ignoreBlocker)=>{
            if (ignoreBlocker) {
                skipBlockerNextPop = true;
                ignoreNextBeforeUnload = true;
            }
            return win.history.back();
        },
        forward: (ignoreBlocker)=>{
            if (ignoreBlocker) {
                skipBlockerNextPop = true;
                ignoreNextBeforeUnload = true;
            }
            win.history.forward();
        },
        go: (n, ignoreBlocker)=>{
            nextPopIsGo = true;
            if (ignoreBlocker) {
                skipBlockerNextPop = true;
                ignoreNextBeforeUnload = true;
            }
            win.history.go(n);
        },
        createHref: (href)=>createHref(href),
        flush,
        destroy: ()=>{
            win.history.pushState = originalPushState;
            win.history.replaceState = originalReplaceState;
            win.removeEventListener(beforeUnloadEvent, onBeforeUnload, {
                capture: true
            });
            win.removeEventListener(popStateEvent, onPushPopEvent);
        },
        onBlocked: ()=>{
            if (rollbackLocation && currentLocation !== rollbackLocation) currentLocation = rollbackLocation;
        },
        getBlockers: _getBlockers,
        setBlockers: _setBlockers,
        notifyOnIndexChange: false
    });
    history._ignoreNextBeforeUnload = (href)=>{
        ignoreNextBeforeUnload = false;
        try {
            href = new URL(href, win.document.baseURI).href;
            ignoreNextBeforeUnload = /^https?:/.test(href) && (!href.includes("#") || href.split("#")[0] !== win.location.href.split("#")[0]);
        } catch  {}
    };
    win.addEventListener(beforeUnloadEvent, onBeforeUnload, {
        capture: true
    });
    win.addEventListener(popStateEvent, onPushPopEvent);
    win.history.pushState = function(...args) {
        const res = originalPushState.apply(win.history, args);
        if (!history._ignoreSubscribers) onPushPop("PUSH");
        return res;
    };
    win.history.replaceState = function(...args) {
        const res = originalReplaceState.apply(win.history, args);
        if (!history._ignoreSubscribers) onPushPop("REPLACE");
        return res;
    };
    return history;
}
/**
* Create a hash-based history implementation.
* Useful for static hosts or environments without server URL rewriting.
* @link https://tanstack.com/router/latest/docs/framework/react/guide/history-types
*/ function createHashHistory(opts) {
    const win = opts?.window ?? (typeof document !== "undefined" ? window : void 0);
    return createBrowserHistory({
        window: win,
        parseLocation: ()=>{
            const hashSplit = win.location.hash.split("#").slice(1);
            const pathPart = hashSplit[0] ?? "/";
            const searchPart = win.location.search;
            const hashEntries = hashSplit.slice(1);
            return parseHref(`${pathPart}${searchPart}${hashEntries.length === 0 ? "" : `#${hashEntries.join("#")}`}`, win.history.state);
        },
        createHref: (href)=>`${win.location.pathname}${win.location.search}#${href}`
    });
}
/**
* Create an in-memory history implementation.
* Ideal for server rendering, tests, and non-DOM environments.
* @link https://tanstack.com/router/latest/docs/framework/react/guide/history-types
*/ function createMemoryHistory(opts = {
    initialEntries: [
        "/"
    ]
}) {
    const entries = opts.initialEntries;
    let index = opts.initialIndex ? Math.min(Math.max(opts.initialIndex, 0), entries.length - 1) : entries.length - 1;
    const states = entries.map((_entry, index)=>assignKeyAndIndex(index, void 0));
    const getLocation = ()=>parseHref(entries[index], states[index]);
    let blockers = [];
    const _getBlockers = ()=>blockers;
    const _setBlockers = (newBlockers)=>blockers = newBlockers;
    return createHistory({
        getLocation,
        getLength: ()=>entries.length,
        pushState: (path, state)=>{
            index = index < entries.length - 1 ? index + 1 : entries.length;
            states[index] = state;
            entries[index] = path;
            if (index < entries.length - 1) {
                entries.length = index + 1;
                states.length = index + 1;
            }
        },
        replaceState: (path, state)=>{
            states[index] = state;
            entries[index] = path;
        },
        back: ()=>{
            index = Math.max(index - 1, 0);
        },
        forward: ()=>{
            index = Math.min(index + 1, entries.length - 1);
        },
        go: (n)=>{
            index = Math.min(Math.max(index + n, 0), entries.length - 1);
        },
        createHref: normalizeHref,
        getBlockers: _getBlockers,
        setBlockers: _setBlockers
    });
}
var noop = ()=>{};
var ServerHistory = class {
    constructor(location){
        this.location = location;
    }
    get length() {
        return 1;
    }
    get subscribers() {
        return this._subscribers ??= /* @__PURE__ */ new Set();
    }
    subscribe() {
        return noop;
    }
    push() {}
    replace() {}
    go() {}
    back() {}
    forward() {}
    canGoBack() {
        return false;
    }
    createHref(href) {
        return normalizeHref(href);
    }
    block() {
        return noop;
    }
    flush() {}
    destroy() {}
    notify() {}
    _getBlockers() {
        return [];
    }
};
/** A fixed request location; server navigation is a no-op. */ function createServerHistory(href) {
    return new ServerHistory(parseHref(href, void 0));
}
function parseHref(href, state) {
    const sanitizedHref = normalizeHref(href);
    const hashIndex = sanitizedHref.indexOf("#");
    const searchIndex = sanitizedHref.indexOf("?");
    if (!state) {
        const key = createRandomKey();
        state = {
            [stateIndexKey]: 0,
            key,
            __TSR_key: key
        };
    }
    return {
        href: sanitizedHref,
        pathname: sanitizedHref.substring(0, hashIndex > 0 ? searchIndex > 0 ? Math.min(hashIndex, searchIndex) : hashIndex : searchIndex > 0 ? searchIndex : sanitizedHref.length),
        hash: hashIndex > -1 ? sanitizedHref.substring(hashIndex) : "",
        search: searchIndex > -1 ? sanitizedHref.slice(searchIndex, hashIndex === -1 ? void 0 : hashIndex) : "",
        state
    };
}
function createRandomKey() {
    return (Math.random() + 1).toString(36).substring(7);
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/IsRestoringProvider.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "IsRestoringProvider",
    ()=>IsRestoringProvider,
    "useIsRestoring",
    ()=>useIsRestoring
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
//#region src/IsRestoringProvider.ts
const IsRestoringContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"](false);
/**
* If you are using `PersistQueryClientProvider`, you can also use the `useIsRestoring` hook alongside it to
* check if a restore is currently in progress. `useQuery` and friends also check this internally to avoid
* race conditions between the restore and mounting queries.
* @returns `true` while a persisted client is being restored, `false` otherwise.
*/ const useIsRestoring = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"](IsRestoringContext);
/**
* The Provider that `PersistQueryClientProvider` uses to signal whether a persisted client is currently
* being restored, read by `useIsRestoring`.
*/ const IsRestoringProvider = IsRestoringContext.Provider;
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QueryClientContext",
    ()=>QueryClientContext,
    "QueryClientProvider",
    ()=>QueryClientProvider,
    "useQueryClient",
    ()=>useQueryClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-runtime.js [app-ssr] (ecmascript)");
"use client";
;
;
//#region src/QueryClientProvider.tsx
/**
* The context that `useQueryClient` reads from. `QueryClientProvider` is the normal way to set it.
*/ const QueryClientContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"](void 0);
/**
* The `useQueryClient` hook returns the current `QueryClient` instance.
* @param queryClient - Use this to use a custom `QueryClient`. Otherwise, the one from the nearest context will
* be used.
* @returns The current `QueryClient` instance.
* @throws {Error} If no `queryClient` argument is passed and no `QueryClientProvider` is found in the
* component tree.
*/ const useQueryClient = (queryClient)=>{
    const client = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"](QueryClientContext);
    if (queryClient) return queryClient;
    if (!client) throw new Error("No QueryClient set, use QueryClientProvider to set one");
    return client;
};
/**
* Use the `QueryClientProvider` component to connect and provide a `QueryClient` to your application. Also
* calls `client.mount()`/`client.unmount()` as this component mounts/unmounts, which subscribes the client to
* focus/online events (resuming any paused mutations and refetching as needed when the app regains focus or
* comes back online).
* @param props - The `client` to provide, and the `children` that get access to it.
* @returns The provided `children`, wrapped so they can read the `QueryClient` via `useQueryClient`.
* @example
* ```tsx
* import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
*
* const queryClient = new QueryClient()
*
* function App() {
*   return <QueryClientProvider client={queryClient}>...</QueryClientProvider>
* }
* ```
*/ const QueryClientProvider = ({ client, children })=>{
    __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        client.mount();
        return ()=>{
            client.unmount();
        };
    }, [
        client
    ]);
    return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsx"])(QueryClientContext.Provider, {
        value: client,
        children
    });
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/QueryErrorResetBoundary.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QueryErrorResetBoundary",
    ()=>QueryErrorResetBoundary,
    "useQueryErrorResetBoundary",
    ()=>useQueryErrorResetBoundary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-runtime.js [app-ssr] (ecmascript)");
"use client";
;
;
//#region src/QueryErrorResetBoundary.tsx
/**
* Creates the value shared through the boundary's context, which tracks whether a reset was
* requested.
* @returns The `clearReset`, `isReset`, and `reset` functions of the boundary.
*/ function createValue() {
    let isReset = false;
    return {
        /**
		* Clears the reset state, so queries know not to try again until the boundary is reset again.
		*/ clearReset: ()=>{
            isReset = false;
        },
        /**
		* Resets any query errors within the boundary, so queries know they can try again.
		*/ reset: ()=>{
            isReset = true;
        },
        /**
		* Returns whether the boundary has been reset and not yet cleared.
		* @returns `true` if the boundary has been reset and not yet cleared.
		*/ isReset: ()=>{
            return isReset;
        }
    };
}
const QueryErrorResetBoundaryContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"](createValue());
/**
* This hook will reset any query errors within the closest `QueryErrorResetBoundary`. If there is no boundary
* defined it will reset them globally.
* @returns The boundary's {@link QueryErrorResetBoundaryValue}.
* @example
* ```tsx
* import { ErrorBoundary } from 'react-error-boundary'
* import { useQueryErrorResetBoundary } from '@tanstack/react-query'
*
* function App({ children }: { children: React.ReactNode }) {
*   const { reset } = useQueryErrorResetBoundary()
*
*   return (
*     <ErrorBoundary
*       onReset={reset}
*       fallbackRender={({ resetErrorBoundary }) => (
*         <div>
*           There was an error!
*           <button onClick={() => resetErrorBoundary()}>Try again</button>
*         </div>
*       )}
*     >
*       {children}
*     </ErrorBoundary>
*   )
* }
* ```
*/ const useQueryErrorResetBoundary = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"](QueryErrorResetBoundaryContext);
/**
* When using `suspense` or `throwOnError` in your queries, you need a way to let queries know that you want to
* try again when re-rendering after some error occurred. With the `QueryErrorResetBoundary` component you can
* reset any query errors within the boundaries of the component.
* @param props - The `children` to render.
* @returns The `children`, rendered as-is, or called with the boundary's {@link QueryErrorResetBoundaryValue}
* if `children` is a function.
* @example
* ```tsx
* import { ErrorBoundary } from 'react-error-boundary'
* import { QueryErrorResetBoundary } from '@tanstack/react-query'
*
* function App() {
*   return (
*     <QueryErrorResetBoundary>
*       {({ reset }) => (
*         <ErrorBoundary
*           onReset={reset}
*           fallbackRender={({ resetErrorBoundary }) => (
*             <div>
*               There was an error!
*               <button onClick={() => resetErrorBoundary()}>Try again</button>
*             </div>
*           )}
*         >
*           <Page />
*         </ErrorBoundary>
*       )}
*     </QueryErrorResetBoundary>
*   )
* }
* ```
*/ const QueryErrorResetBoundary = ({ children })=>{
    const [value] = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](()=>createValue());
    return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsx"])(QueryErrorResetBoundaryContext.Provider, {
        value,
        children: typeof children === "function" ? children(value) : children
    });
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/errorBoundaryUtils.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ensurePreventErrorBoundaryRetry",
    ()=>ensurePreventErrorBoundaryRetry,
    "getHasError",
    ()=>getHasError,
    "useClearResetErrorBoundary",
    ()=>useClearResetErrorBoundary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-ssr] (ecmascript)");
"use client";
;
;
//#region src/errorBoundaryUtils.ts
/**
* Turns off `retryOnMount` for a query that throws its errors (with `suspense` or `throwOnError`),
* unless the error boundary has been reset, so a remount doesn't retry the failed query before the
* user resets the boundary. Mutates the options.
* @param options - The defaulted query options to adjust.
* @param errorResetBoundary - The value of the nearest `QueryErrorResetBoundary`.
* @param query - The query, used to evaluate a `throwOnError` function against its error.
*/ const ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query)=>{
    const throwOnError = query?.state.status === "error" && typeof options.throwOnError === "function" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shouldThrowError"])(options.throwOnError, [
        query.state.error,
        query
    ]) : options.throwOnError;
    if (options.suspense || throwOnError) {
        if (!errorResetBoundary.isReset()) options.retryOnMount = false;
    }
};
/**
* Clears the reset state of the error boundary after the component mounts, so later errors are
* thrown to the boundary again.
* @param errorResetBoundary - The value of the nearest `QueryErrorResetBoundary`.
*/ const useClearResetErrorBoundary = (errorResetBoundary)=>{
    __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        errorResetBoundary.clearReset();
    }, [
        errorResetBoundary
    ]);
};
/**
* Checks whether the query error should be thrown to the nearest error boundary: the query errored
* and isn't fetching, the boundary hasn't been reset, and either `suspense` is enabled with no data
* or `throwOnError` says so.
* @param params - The observer `result`, the `errorResetBoundary`, the `throwOnError` option, the
* `query`, and the `suspense` option.
* @returns `true` if the error should be thrown.
*/ const getHasError = ({ result, errorResetBoundary, throwOnError, query, suspense })=>{
    return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shouldThrowError"])(throwOnError, [
        result.error,
        query
    ]));
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/suspense.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "defaultThrowOnError",
    ()=>defaultThrowOnError,
    "ensureSuspenseTimers",
    ()=>ensureSuspenseTimers,
    "fetchOptimistic",
    ()=>fetchOptimistic,
    "shouldSuspend",
    ()=>shouldSuspend
]);
//#region src/suspense.ts
/**
* The default `throwOnError` of the suspense hooks: throws the error to the nearest error boundary
* only if the query has no data to show.
* @param _error - The error of the query. Unused.
* @param query - The query that errored.
* @returns `true` if the query has no data.
*/ const defaultThrowOnError = (_error, query)=>query.state.data === void 0;
/**
* Raises `staleTime` and a numeric `gcTime` to at least 1000ms when `suspense` is enabled, so a
* component that remounts after suspending doesn't refetch right away or find the query garbage
* collected. A `'static'` `staleTime` is kept as is. Mutates the options.
* @param defaultedOptions - The defaulted query options to adjust.
*/ const ensureSuspenseTimers = (defaultedOptions)=>{
    if (defaultedOptions.suspense) {
        const MIN_SUSPENSE_TIME_MS = 1e3;
        const clamp = (value)=>value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
        const originalStaleTime = defaultedOptions.staleTime;
        defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args)=>clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
        if (typeof defaultedOptions.gcTime === "number") defaultedOptions.gcTime = Math.max(defaultedOptions.gcTime, MIN_SUSPENSE_TIME_MS);
    }
};
/**
* Checks whether a query should suspend: `suspense` is enabled and the result is still `pending`.
* @param defaultedOptions - The defaulted query options, if any.
* @param result - The current result of the observer.
* @returns `true` if the component should suspend.
*/ const shouldSuspend = (defaultedOptions, result)=>defaultedOptions?.suspense && result.isPending;
/**
* Fetches the query for a suspending component, without affecting the observer's own result. If
* the fetch fails, the reset state of the error boundary is cleared, so the error is thrown to it.
* @param defaultedOptions - The defaulted query options to fetch with.
* @param observer - The observer of the query.
* @param errorResetBoundary - The value of the nearest `QueryErrorResetBoundary`.
* @returns A promise that resolves once the fetch settles. It never rejects.
*/ const fetchOptimistic = (defaultedOptions, observer, errorResetBoundary)=>observer.fetchOptimistic(defaultedOptions).catch(()=>{
        errorResetBoundary.clearReset();
    });
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useBaseQuery.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useBaseQuery",
    ()=>useBaseQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$IsRestoringProvider$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/IsRestoringProvider.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryErrorResetBoundary$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/QueryErrorResetBoundary.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$errorBoundaryUtils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/errorBoundaryUtils.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$suspense$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/suspense.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/notifyManager.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
//#region src/useBaseQuery.ts
/**
* Base implementation shared by `useQuery`, `useInfiniteQuery`, `useSuspenseQuery`, and
* `useSuspenseInfiniteQuery`.
* @param options - The options passed to the calling hook.
* @param Observer - The observer class from query-core (`QueryObserver` or
* `InfiniteQueryObserver`).
* @param queryClient - Use this to use a custom `QueryClient`. Otherwise, the one from the nearest
* context will be used.
* @returns The query result, tracking which properties are read unless `notifyOnChangeProps` is
* set.
* @throws {Error} If `options` is not an object (outside production), or the query error when it should be
* thrown to the nearest error boundary (see `throwOnError`). While suspending, it throws a promise instead.
*/ function useBaseQuery(options, Observer, queryClient) {
    if ("TURBOPACK compile-time truthy", 1) {
        if (typeof options !== "object" || Array.isArray(options)) throw new Error("Bad argument type. Starting with v5, only the \"Object\" form is allowed when calling query related functions. Please use the error stack to find the culprit call. More info here: https://tanstack.com/query/latest/docs/react/guides/migrating-to-v5#supports-a-single-signature-one-object");
    }
    const isRestoring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$IsRestoringProvider$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useIsRestoring"])();
    const errorResetBoundary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryErrorResetBoundary$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryErrorResetBoundary"])();
    const client = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryClient"])(queryClient);
    const defaultedOptions = client.defaultQueryOptions(options);
    const query = client.getQueryCache().get(defaultedOptions.queryHash);
    if ("TURBOPACK compile-time truthy", 1) {
        if (!defaultedOptions.queryFn) console.error(`[${defaultedOptions.queryHash}]: No queryFn was passed as an option, and no default queryFn was found. The queryFn parameter is only optional when using a default queryFn. More info here: https://tanstack.com/query/latest/docs/framework/react/guides/default-query-function`);
    }
    const subscribed = options.subscribed !== false;
    defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : subscribed ? "optimistic" : void 0;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$suspense$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ensureSuspenseTimers"])(defaultedOptions);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$errorBoundaryUtils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ensurePreventErrorBoundaryRetry"])(defaultedOptions, errorResetBoundary, query);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$errorBoundaryUtils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useClearResetErrorBoundary"])(errorResetBoundary);
    const [observer] = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](()=>new Observer(client, defaultedOptions));
    const result = observer.getOptimisticResult(defaultedOptions);
    const shouldSubscribe = !isRestoring && subscribed;
    __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"](__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"]((onStoreChange)=>{
        const unsubscribe = shouldSubscribe ? observer.subscribe(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["notifyManager"].batchCalls(onStoreChange)) : __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["noop"];
        observer.updateResult();
        return unsubscribe;
    }, [
        observer,
        shouldSubscribe
    ]), ()=>observer.getCurrentResult(), ()=>observer.getCurrentResult());
    __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        observer.setOptions(defaultedOptions);
    }, [
        defaultedOptions,
        observer
    ]);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$suspense$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shouldSuspend"])(defaultedOptions, result)) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$suspense$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchOptimistic"])(defaultedOptions, observer, errorResetBoundary);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$errorBoundaryUtils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getHasError"])({
        result,
        errorResetBoundary,
        throwOnError: defaultedOptions.throwOnError,
        query,
        suspense: defaultedOptions.suspense
    })) throw result.error;
    return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useQuery",
    ()=>useQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useBaseQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useBaseQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryObserver$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/queryObserver.js [app-ssr] (ecmascript)");
"use client";
;
;
//#region src/useQuery.ts
function useQuery(options, queryClient) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useBaseQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useBaseQuery"])(options, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryObserver$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QueryObserver"], queryClient);
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/ClientOnly.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ClientOnly",
    ()=>ClientOnly,
    "useHydrated",
    ()=>useHydrated
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-runtime.js [app-ssr] (ecmascript)");
"use client";
;
;
//#region src/ClientOnly.tsx
var getSnapshot = ()=>true;
var getServerSnapshot = ()=>false;
/**
* Render the children only after the JS has loaded client-side. Use an optional
* fallback component if the JS is not yet loaded.
*
* @example
* Render a Chart component if JS loads, renders a simple FakeChart
* component server-side or if there is no JS. The FakeChart can have only the
* UI without the behavior or be a loading spinner or skeleton.
*
* ```tsx
* return (
*   <ClientOnly fallback={<FakeChart />}>
*     <Chart />
*   </ClientOnly>
* )
* ```
*/ function ClientOnly({ children, fallback = null }) {
    return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].Fragment, {
        children: useHydrated() ? children : fallback
    });
}
/** @internal */ function useHydrated(enabled = true) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useSyncExternalStore(subscribe, getSnapshot, enabled ? getServerSnapshot : getSnapshot);
}
function subscribe() {
    return ()=>{};
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/link.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Link",
    ()=>Link,
    "createLink",
    ()=>createLink,
    "linkOptions",
    ()=>linkOptions,
    "useLinkProps",
    ()=>useLinkProps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$ClientOnly$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/ClientOnly.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouter.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/utils.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/path.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-store@0.11._6def17552e8b2a0b74c5841dd97fc82c/node_modules/@tanstack/react-store/dist/useSelector.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
//#region src/link.tsx
function useStableValues(...values) {
    const ref = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](values);
    const stable = ref.current;
    values.forEach((value, index)=>{
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deepEqual"])(stable[index], value, false, true)) stable[index] = value;
    });
    return ref.current;
}
function preloadLink(router, options) {
    router.preloadRoute(options).catch((err)=>{
        console.warn(err);
        console.warn(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["preloadWarning"]);
    });
}
var LINK_SELECTOR_OPTIONS = {
    compare: (a, b)=>a[0] === b[0] && a[1] === b[1]
};
function resolveExternalLink(to, protocolAllowlist) {
    const scheme = typeof to === "string" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUrlScheme"])(to);
    if (!scheme) return;
    if (!protocolAllowlist.has(scheme)) {
        if ("TURBOPACK compile-time truthy", 1) console.warn(`Blocked Link with dangerous protocol: ${to}`);
        return null;
    }
    return to;
}
function resolveIsActive(location, next, activeOptions, basepath, isHydrated) {
    const currentPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(location.pathname, basepath);
    const nextPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(next.pathname, basepath);
    if (activeOptions?.exact ? currentPath !== nextPath : !(currentPath.startsWith(nextPath) && (currentPath.length === nextPath.length || currentPath[nextPath.length] === "/"))) return false;
    if (activeOptions?.includeSearch ?? true) {
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deepEqual"])(location.search, next.search, !activeOptions?.exact, activeOptions?.explicitUndefined)) return false;
    }
    if (activeOptions?.includeHash) return isHydrated && location.hash === next.hash;
    return true;
}
function useLinkProps(options, forwardedRef, host) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? router.isServer) return getServerLinkProps(router, options, forwardedRef, host);
    const innerRef = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    const mergedRef = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"]((element)=>{
        innerRef.current = element;
        if (typeof forwardedRef === "function") return forwardedRef(element);
        if (forwardedRef) forwardedRef.current = element;
    }, [
        forwardedRef
    ]);
    const { activeOptions, to, preload: userPreload, preloadDelay: userPreloadDelay, hashScrollIntoView, replace, startTransition, resetScroll, viewTransition, ignoreBlocker, disabled, target, onClick, onBlur, onFocus, onMouseEnter, onMouseLeave, onTouchStart } = options;
    const isHydrated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$ClientOnly$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useHydrated"])(!!activeOptions?.includeHash);
    const [stableSearch, stableParams, stableActiveOptions] = useStableValues(options.search, options.params, activeOptions);
    const [_options, dest] = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"](()=>[
            options,
            {
                ...options
            }
        ], [
        router,
        options.from,
        options._fromLocation,
        options.hash,
        options.to,
        stableSearch,
        stableParams,
        options.state,
        options.mask,
        options.unsafeRelative
    ]);
    const selectLinkState = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"]((location)=>{
        const directExternalLink = resolveExternalLink(to, router.protocolAllowlist);
        if (directExternalLink !== void 0) return [
            directExternalLink ?? void 0
        ];
        if (!_options._fromLocation) dest._fromLocation = location;
        const next = router.buildLocation(dest);
        const hrefOption = getHrefOption(next, router, disabled);
        return [
            hrefOption,
            !disabled && (!hrefOption || (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUrlScheme"])(hrefOption)) ? void 0 : resolveIsActive(location, next, stableActiveOptions, router.basepath, isHydrated)
        ];
    }, [
        stableActiveOptions,
        disabled,
        isHydrated,
        _options,
        dest,
        router,
        to
    ]);
    const [href, isActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSelector"])(router.stores.location, selectLinkState, LINK_SELECTOR_OPTIONS);
    const externalLink = isActive === void 0 ? href : void 0;
    const linkDisabled = disabled || href === void 0;
    const hasRenderFetched = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](false);
    const preload = options.reloadDocument || externalLink || linkDisabled ? false : userPreload ?? router.options.defaultPreload;
    const preloadDelay = userPreloadDelay ?? router.options.defaultPreloadDelay ?? 0;
    const enqueuePreload = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"]((e)=>{
        const isIntersecting = e?.isIntersecting;
        if (!(isIntersecting ?? preload === "intent")) {
            if (isIntersecting === false) cancelPreload(innerRef);
            return;
        }
        if (!preloadDelay) {
            preloadLink(router, _options);
            return;
        }
        if (timeoutMap.has(innerRef)) return;
        timeoutMap.set(innerRef, setTimeout(()=>{
            timeoutMap.delete(innerRef);
            preloadLink(router, _options);
        }, preloadDelay));
    }, [
        router,
        _options,
        innerRef,
        preload,
        preloadDelay
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        if (!preload) return;
        if (preload === "render" && !hasRenderFetched.current) {
            hasRenderFetched.current = true;
            preloadLink(router, _options);
        }
        let active = true;
        let observer;
        if (preload === "viewport" && innerRef.current && typeof IntersectionObserver === "function") {
            observer = new IntersectionObserver((entries)=>{
                if (active) enqueuePreload(entries.pop());
            }, {
                rootMargin: "100px"
            });
            observer.observe(innerRef.current);
        }
        return ()=>{
            active = false;
            observer?.disconnect();
            cancelPreload(innerRef);
        };
    }, [
        router,
        _options,
        preload,
        enqueuePreload,
        innerRef
    ]);
    const props = collectElementProps(options, host);
    props.ref = forwardedRef ? mergedRef : innerRef;
    if (externalLink) {
        props.href = externalLink;
        return props;
    }
    const handleClick = (e)=>{
        const effectiveTarget = target ?? e.currentTarget.getAttribute("target");
        if (!linkDisabled && !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && (!effectiveTarget || effectiveTarget === "_self") && e.button === 0) {
            e.preventDefault();
            router.navigate({
                ..._options,
                replace,
                resetScroll,
                hashScrollIntoView,
                startTransition,
                viewTransition,
                ignoreBlocker
            });
        }
    };
    const handleTouchStart = ()=>{
        if (preload === "intent") preloadLink(router, _options);
    };
    const handleLeave = ()=>{
        if (preload === "intent") cancelPreload(innerRef);
    };
    props.onClick = composeHandlers(onClick, handleClick);
    props.onBlur = composeHandlers(onBlur, handleLeave);
    props.onFocus = composeHandlers(onFocus, enqueuePreload);
    props.onMouseEnter = composeHandlers(onMouseEnter, enqueuePreload);
    props.onMouseLeave = composeHandlers(onMouseLeave, handleLeave);
    props.onTouchStart = composeHandlers(onTouchStart, handleTouchStart);
    return applyLinkState(props, options, isActive, href, linkDisabled, host);
}
var STATIC_EMPTY_OBJECT = {};
var STATIC_ACTIVE_OBJECT = {
    className: "active"
};
var ROUTER_OPTION_KEYS = /* @__PURE__ */ new Set([
    "to",
    "params",
    "search",
    "hash",
    "state",
    "mask",
    "from",
    "unsafeRelative",
    "_fromLocation",
    "reloadDocument",
    "preload",
    "preloadDelay",
    "preloadIntentProximity",
    "hashScrollIntoView",
    "replace",
    "startTransition",
    "resetScroll",
    "viewTransition",
    "ignoreBlocker",
    "activeProps",
    "inactiveProps",
    "activeOptions",
    "_asChild"
]);
function collectElementProps(options, host) {
    const props = {};
    for(const key in options){
        if (ROUTER_OPTION_KEYS.has(key) || key === "type" && host !== void 0 || key === "disabled" && host === "a") continue;
        props[key] = options[key];
    }
    return props;
}
function applyLinkState(props, options, isActive, href, linkDisabled, host) {
    const { activeProps, inactiveProps, className, style, target } = options;
    const stateProps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["functionalUpdate"])(isActive ? activeProps : inactiveProps, {}) ?? (isActive ? STATIC_ACTIVE_OBJECT : STATIC_EMPTY_OBJECT);
    Object.assign(props, stateProps);
    props.href = href;
    if (host !== "a") props.disabled = linkDisabled;
    props.target = target;
    const stateStyle = stateProps.style;
    if (style || stateStyle) props.style = style && stateStyle ? {
        ...style,
        ...stateStyle
    } : style || stateStyle;
    const stateClassName = stateProps.className;
    if (className || stateClassName) props.className = className ? stateClassName ? `${className} ${stateClassName}` : className : stateClassName;
    if (linkDisabled) {
        props.role = "link";
        props["aria-disabled"] = true;
    }
    if (isActive) {
        props["data-status"] = "active";
        props["aria-current"] = "page";
    }
    return props;
}
function getServerLinkProps(router, options, forwardedRef, host) {
    const { to, disabled, activeOptions } = options;
    const directExternalLink = resolveExternalLink(to, router.protocolAllowlist);
    const next = directExternalLink === void 0 ? router.buildLocation(options) : void 0;
    const hrefOption = next ? getHrefOption(next, router, disabled) : directExternalLink ?? void 0;
    const linkDisabled = disabled || !hrefOption;
    const externalLink = directExternalLink ?? (hrefOption && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUrlScheme"])(hrefOption) ? hrefOption : void 0);
    const props = collectElementProps(options, host);
    props.ref = forwardedRef;
    if (externalLink) {
        props.href = externalLink;
        return props;
    }
    return applyLinkState(props, options, !!next && !(!disabled && !hrefOption) && resolveIsActive(router.stores.location.get(), next, activeOptions, router.basepath, false), hrefOption, linkDisabled, host);
}
var timeoutMap = /* @__PURE__ */ new WeakMap();
var cancelPreload = (eventTarget)=>{
    clearTimeout(timeoutMap.get(eventTarget));
    timeoutMap.delete(eventTarget);
};
var composeHandlers = (first, second)=>{
    if (!first) return second;
    return (event)=>event.defaultPrevented || (first(event), event.defaultPrevented || second(event));
};
function getHrefOption(next, router, disabled) {
    if (disabled) return;
    const location = next.maskedLocation ?? next;
    const href = location.external ? location.publicHref : router.history.createHref(location.publicHref) || "/";
    if ((location.external || href !== location.publicHref) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isDangerousProtocol"])(href, router.protocolAllowlist)) {
        if ("TURBOPACK compile-time truthy", 1) console.warn(`Blocked Link with dangerous protocol: ${href}`);
        return;
    }
    return href;
}
/**
* Creates a typed Link-like component that preserves TanStack Router's
* navigation semantics and type-safety while delegating rendering to the
* provided host component.
*
* Useful for integrating design system anchors/buttons while keeping
* router-aware props (eg. `to`, `params`, `search`, `preload`).
*
* @param Comp The host component to render (eg. a design-system Link/Button)
* @returns A router-aware component with the same API as `Link`.
* @link https://tanstack.com/router/latest/docs/framework/react/guide/custom-link
*/ function createLink(Comp) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](function CreatedLink(props, ref) {
        return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsx"])(Link, {
            ...props,
            _asChild: Comp,
            ref
        });
    });
}
/**
* A strongly-typed anchor component for declarative navigation.
* Handles path, search, hash and state updates with optional route preloading
* and active-state styling.
*
* Props:
* - `preload`: Controls route preloading (eg. 'intent', 'render', 'viewport', true/false)
* - `preloadDelay`: Delay in ms before preloading on focus, hover, or viewport entry
* - `activeProps`/`inactiveProps`: Additional props merged when link is active/inactive
* - `resetScroll`/`hashScrollIntoView`: Control scroll behavior on navigation
* - `viewTransition`/`startTransition`: Use View Transitions/React transitions for navigation
* - `ignoreBlocker`: Bypass registered blockers
*
* @returns An anchor-like element that navigates without full page reloads.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/linkComponent
*/ var Link = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["memo"](__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"]((props, ref)=>{
    const host = props._asChild || "a";
    const linkProps = useLinkProps(props, ref, host);
    const children = typeof props.children === "function" ? props.children({
        isActive: linkProps["data-status"] === "active"
    }) : props.children;
    return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"](host, linkProps, children);
}), areLinkPropsEqual);
function areLinkPropsEqual(prev, next) {
    let extraKeys = 0;
    for(const key in next){
        extraKeys++;
        if (prev[key] === next[key]) continue;
        if (!ROUTER_OPTION_KEYS.has(key) || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deepEqual"])(prev[key], next[key], false, true)) return false;
    }
    for(const _key in prev)extraKeys--;
    return extraKeys === 0;
}
/**
* Validate and reuse navigation options for `Link`, `navigate` or `redirect`.
* Accepts a literal options object and returns it typed for later spreading.
* @example
* const opts = linkOptions({ to: '/dashboard', search: { tab: 'home' } })
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/linkOptions
*/ var linkOptions = (options)=>{
    return options;
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/matchContext.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "dummyMatchContext",
    ()=>dummyMatchContext,
    "matchContext",
    ()=>matchContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
//#region src/matchContext.tsx
var matchContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"](void 0);
var dummyMatchContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"](void 0);
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/routerContext.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "routerContext",
    ()=>routerContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
//#region src/routerContext.tsx
var routerContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"](null);
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useMatch.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useMatch",
    ()=>useMatch,
    "useStructuralSharing",
    ()=>useStructuralSharing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$matchContext$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/matchContext.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouter.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$invariant$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/invariant.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/utils.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-store@0.11._6def17552e8b2a0b74c5841dd97fc82c/node_modules/@tanstack/react-store/dist/useSelector.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
//#region src/useMatch.tsx
var dummyMatch = {};
function useStructuralSharing(opts, router) {
    const previousResult = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"]();
    return (slice)=>{
        const selected = opts?.select ? opts.select(slice) : slice;
        if (opts?.structuralSharing ?? router.options.defaultStructuralSharing) return previousResult.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["replaceEqualDeep"])(previousResult.current, selected);
        return selected;
    };
}
/**
* Read and select the nearest or targeted route match.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useMatchHook
*/ function useMatch(opts) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const nearestRouteId = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"](opts.from ? __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$matchContext$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dummyMatchContext"] : __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$matchContext$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["matchContext"]);
    const routeId = opts.from ?? nearestRouteId;
    const matchStore = router.stores.getMatchStore(routeId);
    if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? router.isServer) {
        const match = matchStore.get();
        if (!match) {
            if (opts.shouldThrow ?? true) {
                if ("TURBOPACK compile-time truthy", 1) throw new Error(`Invariant failed: Could not find ${opts.from ? `an active match from "${opts.from}"` : "a nearest match!"}`);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$invariant$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["invariant"])();
            }
            return;
        }
        return opts.select ? opts.select(match) : match;
    }
    const selector = useStructuralSharing(opts, router);
    const matchSelection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSelector"])(matchStore, (match)=>match ? selector(match) : dummyMatch);
    if (matchSelection !== dummyMatch) return matchSelection;
    if (opts.shouldThrow ?? true) {
        if ("TURBOPACK compile-time truthy", 1) throw new Error(`Invariant failed: Could not find ${opts.from ? `an active match from "${opts.from}"` : "a nearest match!"}`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$invariant$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["invariant"])();
    }
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useNavigate.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Navigate",
    ()=>Navigate,
    "useNavigate",
    ()=>useNavigate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/utils.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouter.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
;
//#region src/useNavigate.tsx
/**
* Imperative navigation hook.
*
* Returns a stable `navigate(options)` function to change the current location
* programmatically. Prefer the `Link` component for user-initiated navigation,
* and use this hook from effects, callbacks, or handlers where imperative
* navigation is required.
*
* Options:
* - `from`: Optional route base used to resolve relative `to` paths.
*
* @returns A function that accepts `NavigateOptions`.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useNavigateHook
*/ function useNavigate(_defaultOpts) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"]((options)=>{
        return router.navigate({
            ...options,
            from: options.from ?? _defaultOpts?.from
        });
    }, [
        _defaultOpts?.from,
        router
    ]);
}
/**
* Component that triggers a navigation when rendered. Navigation executes
* in an effect after mount/update.
*
* Props are the same as `NavigateOptions` used by `navigate()`.
*
* @returns null
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/navigateComponent
*/ function Navigate(props) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const navigate = useNavigate();
    const previousPropsRef = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"](null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"])(()=>{
        if (previousPropsRef.current !== props) {
            navigate(props);
            previousPropsRef.current = props;
        }
    }, [
        router,
        props,
        navigate
    ]);
    return null;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouter.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useRouter",
    ()=>useRouter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$routerContext$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/routerContext.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
//#region src/useRouter.tsx
/**
* Access the current TanStack Router instance from React context.
* Must be used within a `RouterProvider`.
*
* Options:
* - `warn`: Log a warning if no router context is found (default: true).
*
* @returns The registered router instance.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useRouterHook
*/ function useRouter(opts) {
    const value = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"](__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$routerContext$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routerContext"]);
    if (!value) warnMissingRouter(opts);
    return value;
}
function warnMissingRouter(opts) {
    if (("TURBOPACK compile-time value", "development") !== "production" && (opts?.warn ?? true)) console.warn("Warning: useRouter must be used inside a <RouterProvider> component!");
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouterState.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useRouterState",
    ()=>useRouterState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouter.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useMatch$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useMatch.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-store@0.11._6def17552e8b2a0b74c5841dd97fc82c/node_modules/@tanstack/react-store/dist/useSelector.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
//#region src/useRouterState.tsx
/**
* Subscribe to the router's state store with optional selection and
* structural sharing for render optimization.
*
* Options:
* - `select`: Project the full router state to a derived slice
* - `structuralSharing`: Replace-equal semantics for stable references
* - `router`: Read state from a specific router instance instead of context
*
* @returns The selected router state (or the full state by default).
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useRouterStateHook
*/ function useRouterState(opts) {
    const contextRouter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])({
        warn: opts?.router === void 0
    });
    const router = opts?.router || contextRouter;
    if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? router.isServer) {
        const state = router.stores.__store.get();
        return opts?.select ? opts.select(state) : state;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSelector"])(router.stores.__store, (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useMatch$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStructuralSharing"])(opts, router));
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/utils.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "reactUse",
    ()=>reactUse,
    "useLayoutEffect",
    ()=>useLayoutEffect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-ssr] (ecmascript) <locals>");
"use client";
;
;
/**
* React.use if available (React 19+), undefined otherwise.
* Use dynamic lookup to avoid Webpack compilation errors with React 18.
*/ var reactUse = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["use"];
var useLayoutEffect = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? ("TURBOPACK compile-time value", "undefined") === "undefined" ? __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"] : __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayoutEffect"];
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-store@0.11._6def17552e8b2a0b74c5841dd97fc82c/node_modules/@tanstack/react-store/dist/useSelector.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useSelector",
    ()=>useSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$use$2d$sync$2d$external$2d$store$40$1$2e$7$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$use$2d$sync$2d$external$2d$store$2f$shim$2f$with$2d$selector$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/shim/with-selector.js [app-ssr] (ecmascript)");
;
;
//#region src/useSelector.ts
function defaultCompare(a, b) {
    return a === b;
}
/**
* Selects a slice of state from an atom or store and subscribes the component
* to that selection.
*
* This is the primary React read hook for TanStack Store. It works with any
* source that exposes `get()` and `subscribe()`, including atoms, readonly
* atoms, stores, and readonly stores.
*
* Omit the selector to subscribe to the whole value.
*
* @example
* ```tsx
* const count = useSelector(counterStore, (state) => state.count)
* ```
*
* @example
* ```tsx
* const value = useSelector(countAtom)
* ```
*/ function useSelector(source, selector = (s)=>s, options) {
    const compare = options?.compare ?? defaultCompare;
    const subscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((handleStoreChange)=>{
        const { unsubscribe } = source.subscribe(handleStoreChange);
        return unsubscribe;
    }, [
        source
    ]);
    const getSnapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>source.get(), [
        source
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$use$2d$sync$2d$external$2d$store$40$1$2e$7$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$use$2d$sync$2d$external$2d$store$2f$shim$2f$with$2d$selector$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStoreWithSelector"])(subscribe, getSnapshot, getSnapshot, selector, compare);
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.development.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * @license React
 * use-sync-external-store-shim.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function is(x, y) {
        return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
    }
    function useSyncExternalStore$2(subscribe, getSnapshot) {
        didWarnOld18Alpha || void 0 === React.startTransition || (didWarnOld18Alpha = !0, console.error("You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."));
        var value = getSnapshot();
        if (!didWarnUncachedGetSnapshot) {
            var cachedValue = getSnapshot();
            objectIs(value, cachedValue) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), didWarnUncachedGetSnapshot = !0);
        }
        cachedValue = useState({
            inst: {
                value: value,
                getSnapshot: getSnapshot
            }
        });
        var inst = cachedValue[0].inst, forceUpdate = cachedValue[1];
        useLayoutEffect(function() {
            inst.value = value;
            inst.getSnapshot = getSnapshot;
            checkIfSnapshotChanged(inst) && forceUpdate({
                inst: inst
            });
        }, [
            subscribe,
            value,
            getSnapshot
        ]);
        useEffect(function() {
            checkIfSnapshotChanged(inst) && forceUpdate({
                inst: inst
            });
            return subscribe(function() {
                checkIfSnapshotChanged(inst) && forceUpdate({
                    inst: inst
                });
            });
        }, [
            subscribe
        ]);
        useDebugValue(value);
        return value;
    }
    function checkIfSnapshotChanged(inst) {
        var latestGetSnapshot = inst.getSnapshot;
        inst = inst.value;
        try {
            var nextValue = latestGetSnapshot();
            return !objectIs(inst, nextValue);
        } catch (error) {
            return !0;
        }
    }
    function useSyncExternalStore$1(subscribe, getSnapshot) {
        return getSnapshot();
    }
    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var React = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)"), objectIs = "function" === typeof Object.is ? Object.is : is, useState = React.useState, useEffect = React.useEffect, useLayoutEffect = React.useLayoutEffect, useDebugValue = React.useDebugValue, didWarnOld18Alpha = !1, didWarnUncachedGetSnapshot = !1, shim = ("TURBOPACK compile-time truthy", 1) ? useSyncExternalStore$1 : "TURBOPACK unreachable";
    exports.useSyncExternalStore = void 0 !== React.useSyncExternalStore ? React.useSyncExternalStore : shim;
    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
}();
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.development.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * @license React
 * use-sync-external-store-shim/with-selector.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function is(x, y) {
        return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
    }
    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var React = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)"), shim = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/shim/index.js [app-ssr] (ecmascript)"), objectIs = "function" === typeof Object.is ? Object.is : is, useSyncExternalStore = shim.useSyncExternalStore, useRef = React.useRef, useEffect = React.useEffect, useMemo = React.useMemo, useDebugValue = React.useDebugValue;
    exports.useSyncExternalStoreWithSelector = function(subscribe, getSnapshot, getServerSnapshot, selector, isEqual) {
        var instRef = useRef(null);
        if (null === instRef.current) {
            var inst = {
                hasValue: !1,
                value: null
            };
            instRef.current = inst;
        } else inst = instRef.current;
        instRef = useMemo(function() {
            function memoizedSelector(nextSnapshot) {
                if (!hasMemo) {
                    hasMemo = !0;
                    memoizedSnapshot = nextSnapshot;
                    nextSnapshot = selector(nextSnapshot);
                    if (void 0 !== isEqual && inst.hasValue) {
                        var currentSelection = inst.value;
                        if (isEqual(currentSelection, nextSnapshot)) return memoizedSelection = currentSelection;
                    }
                    return memoizedSelection = nextSnapshot;
                }
                currentSelection = memoizedSelection;
                if (objectIs(memoizedSnapshot, nextSnapshot)) return currentSelection;
                var nextSelection = selector(nextSnapshot);
                if (void 0 !== isEqual && isEqual(currentSelection, nextSelection)) return memoizedSnapshot = nextSnapshot, currentSelection;
                memoizedSnapshot = nextSnapshot;
                return memoizedSelection = nextSelection;
            }
            var hasMemo = !1, memoizedSnapshot, memoizedSelection, maybeGetServerSnapshot = void 0 === getServerSnapshot ? null : getServerSnapshot;
            return [
                function() {
                    return memoizedSelector(getSnapshot());
                },
                null === maybeGetServerSnapshot ? void 0 : function() {
                    return memoizedSelector(maybeGetServerSnapshot());
                }
            ];
        }, [
            getSnapshot,
            getServerSnapshot,
            selector,
            isEqual
        ]);
        var value = useSyncExternalStore(subscribe, instRef[0], instRef[1]);
        useEffect(function() {
            inst.hasValue = !0;
            inst.value = value;
        }, [
            value
        ]);
        useDebugValue(value);
        return value;
    };
    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
}();
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/shim/index.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.development.js [app-ssr] (ecmascript)");
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/shim/with-selector.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.development.js [app-ssr] (ecmascript)");
}
})];})()

//# sourceMappingURL=1bq1__pnpm_1qwldsmrmxaka._.js.map