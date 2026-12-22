(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+history@1.162.4/node_modules/@tanstack/history/dist/esm/index.js [app-client] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/environmentManager.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "environmentManager",
    ()=>environmentManager,
    "isServer",
    ()=>isServer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)");
;
//#region src/environmentManager.ts
let isServerFn = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isServer"];
/**
* Returns whether the current runtime should be treated as a server environment.
* @returns `true` if the runtime is treated as a server.
*/ const isServer = ()=>isServerFn();
/**
* Manages how TanStack Query detects whether the current runtime should be treated as
* server-side, which disables scheduling refetch timers and changes the default `retry` count
* and `gcTime`. By default, the detection treats a missing `window` (or the presence of a
* `Deno` global) as server.
*
* Override this for runtimes where that default detection would give the wrong answer — for
* example, a Service Worker, where `window` is undefined even though the environment should
* behave like a client.
* @example
* ```ts
* import { environmentManager } from '@tanstack/query-core'
*
* environmentManager.setIsServer(() => false)
* ```
*/ const environmentManager = {
    isServer,
    /**
	* Overrides the server check globally.
	* @param isServerValue - A function that returns whether the runtime should be treated as a
	* server.
	*/ setIsServer (isServerValue) {
        isServerFn = isServerValue;
    }
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/focusManager.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FocusManager",
    ()=>FocusManager,
    "focusManager",
    ()=>focusManager
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$subscribable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/subscribable.js [app-client] (ecmascript)");
;
//#region src/focusManager.ts
/**
* The `FocusManager` manages the focus state within TanStack Query.
*
* It can be used to change the default event listeners or to manually change the focus state.
*/ var FocusManager = class extends __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$subscribable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Subscribable"] {
    #focused;
    #cleanup;
    #setup;
    constructor(){
        super();
        this.#setup = (onFocus)=>{
            if (typeof window !== "undefined" && window.addEventListener) {
                const listener = ()=>onFocus();
                window.addEventListener("visibilitychange", listener, false);
                return ()=>{
                    window.removeEventListener("visibilitychange", listener);
                };
            }
        };
    }
    onSubscribe() {
        if (!this.#cleanup) this.setEventListener(this.#setup);
    }
    onUnsubscribe() {
        if (!this.hasListeners()) {
            this.#cleanup?.();
            this.#cleanup = void 0;
        }
    }
    /**
	* `setEventListener` can be used to set a custom event listener that will
	* be used to determine the focus state. The provided `setup` function
	* receives a `setFocused` callback: call it with a `boolean` to manually
	* set the focus state, or with no arguments to re-evaluate the current
	* focus state and notify subscribers.
	* @param setup - Receives the `setFocused` callback, registers the event listener, and may return
	* a cleanup function that is called when the listener is replaced or no longer needed.
	* @example
	* ```ts
	* import { focusManager } from '@tanstack/query-core'
	*
	* focusManager.setEventListener((handleFocus) => {
	*   const listener = () => handleFocus()
	*   // Listen to visibilitychange
	*   if (typeof window !== 'undefined' && window.addEventListener) {
	*     window.addEventListener('visibilitychange', listener, false)
	*   }
	*
	*   return () => {
	*     // Be sure to unsubscribe if a new handler is set
	*     window.removeEventListener('visibilitychange', listener)
	*   }
	* })
	* ```
	*/ setEventListener(setup) {
        this.#setup = setup;
        this.#cleanup?.();
        this.#cleanup = setup((focused)=>{
            if (typeof focused === "boolean") this.setFocused(focused);
            else this.onFocus();
        });
    }
    /**
	* `setFocused` can be used to manually set the focus state. Set `undefined`
	* to fall back to the default focus check.
	* @param focused - The focus state, or `undefined` to use the default focus check.
	* @example
	* ```ts
	* import { focusManager } from '@tanstack/query-core'
	*
	* // Set focused
	* focusManager.setFocused(true)
	*
	* // Set unfocused
	* focusManager.setFocused(false)
	*
	* // Fallback to the default focus check
	* focusManager.setFocused(undefined)
	* ```
	*/ setFocused(focused) {
        if (this.#focused !== focused) {
            this.#focused = focused;
            this.onFocus();
        }
    }
    /**
	* `onFocus` notifies all subscribed listeners with the current focus state.
	*/ onFocus() {
        const isFocused = this.isFocused();
        this.listeners.forEach((listener)=>{
            listener(isFocused);
        });
    }
    /**
	* `isFocused` can be used to get the current focus state.
	* @returns The focus state set with `setFocused`, or otherwise whether the document is visible.
	*/ isFocused() {
        if (typeof this.#focused === "boolean") return this.#focused;
        return globalThis.document?.visibilityState !== "hidden";
    }
};
/**
* Singleton instance of {@link FocusManager}, used to manage and observe the focus state within TanStack Query.
*/ const focusManager = new FocusManager();
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/infiniteQueryBehavior.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "hasNextPage",
    ()=>hasNextPage,
    "hasPreviousPage",
    ()=>hasPreviousPage,
    "infiniteQueryBehavior",
    ()=>infiniteQueryBehavior
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)");
;
//#region src/infiniteQueryBehavior.ts
/**
* Creates the behavior that fetches the pages of an infinite query: the next or previous page for
* `fetchNextPage`/`fetchPreviousPage`, or all pages again from the start on a refetch.
* @param pages - The number of pages to fetch from the start when all pages are fetched again,
* e.g. from the `pages` option of `queryClient.infiniteQuery`. Defaults to the number of cached
* pages.
* @returns The query behavior to set on an infinite query.
*/ function infiniteQueryBehavior(pages) {
    return {
        onFetch: (context, query)=>{
            const options = context.options;
            const direction = context.fetchOptions?.meta?.fetchMore?.direction;
            const oldPages = context.state.data?.pages || [];
            const oldPageParams = context.state.data?.pageParams || [];
            let result = {
                pages: [],
                pageParams: []
            };
            let currentPage = 0;
            const fetchFn = async ()=>{
                let cancelled = false;
                const addSignalProperty = (object)=>{
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addConsumeAwareSignal"])(object, ()=>context.signal, ()=>cancelled = true);
                };
                const queryFn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ensureQueryFn"])(context.options, context.fetchOptions);
                const fetchPage = async (data, param, previous)=>{
                    if (cancelled) return Promise.reject(context.signal.reason);
                    if (param == null && data.pages.length) return Promise.resolve(data);
                    const createQueryFnContext = ()=>{
                        const queryFnContext = {
                            client: context.client,
                            queryKey: context.queryKey,
                            pageParam: param,
                            direction: previous ? "backward" : "forward",
                            meta: context.options.meta
                        };
                        addSignalProperty(queryFnContext);
                        return queryFnContext;
                    };
                    const queryFnContext = createQueryFnContext();
                    const page = await queryFn(queryFnContext);
                    const { maxPages } = context.options;
                    const addTo = previous ? __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToStart"] : __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToEnd"];
                    return {
                        pages: addTo(data.pages, page, maxPages),
                        pageParams: addTo(data.pageParams, param, maxPages)
                    };
                };
                if (direction && oldPages.length) {
                    const previous = direction === "backward";
                    const pageParamFn = previous ? getPreviousPageParam : getNextPageParam;
                    const oldData = {
                        pages: oldPages,
                        pageParams: oldPageParams
                    };
                    result = await fetchPage(oldData, pageParamFn(options, oldData), previous);
                } else {
                    const remainingPages = pages ?? oldPages.length;
                    do {
                        const param = currentPage === 0 ? oldPageParams[0] === void 0 ? options.initialPageParam : oldPageParams[0] : getNextPageParam(options, result);
                        if (currentPage > 0 && param == null) break;
                        result = await fetchPage(result, param);
                        currentPage++;
                    }while (currentPage < remainingPages)
                }
                return result;
            };
            if (context.options.persister) context.fetchFn = ()=>{
                return context.options.persister?.(fetchFn, {
                    client: context.client,
                    queryKey: context.queryKey,
                    meta: context.options.meta,
                    signal: context.signal
                }, query);
            };
            else context.fetchFn = fetchFn;
        }
    };
}
/**
* Computes the page param of the page after the last one, with the `getNextPageParam` option.
* @param options - The infinite query options.
* @param data - The current pages and page params.
* @returns The next page param, or `undefined` if there are no pages yet.
*/ function getNextPageParam(options, { pages, pageParams }) {
    const lastIndex = pages.length - 1;
    return pages.length > 0 ? options.getNextPageParam(pages[lastIndex], pages, pageParams[lastIndex], pageParams) : void 0;
}
/**
* Computes the page param of the page before the first one, with the `getPreviousPageParam`
* option.
* @param options - The infinite query options.
* @param data - The current pages and page params.
* @returns The previous page param, or `undefined` if there are no pages yet or no
* `getPreviousPageParam` option.
*/ function getPreviousPageParam(options, { pages, pageParams }) {
    return pages.length > 0 ? options.getPreviousPageParam?.(pages[0], pages, pageParams[0], pageParams) : void 0;
}
/**
* Checks if there is a next page.
* @param options - The infinite query options with `getNextPageParam`.
* @param data - The current pages and page params.
* @returns `true` if `getNextPageParam` returns a value other than `null` or `undefined`.
*/ function hasNextPage(options, data) {
    if (!data) return false;
    return getNextPageParam(options, data) != null;
}
/**
* Checks if there is a previous page.
* @param options - The infinite query options with `getPreviousPageParam`.
* @param data - The current pages and page params.
* @returns `true` if `getPreviousPageParam` is set and returns a value other than `null` or
* `undefined`.
*/ function hasPreviousPage(options, data) {
    if (!data || !options.getPreviousPageParam) return false;
    return getPreviousPageParam(options, data) != null;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/mutation.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Mutation",
    ()=>Mutation,
    "getDefaultState",
    ()=>getDefaultState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/notifyManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$retryer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/retryer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$removable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/removable.js [app-client] (ecmascript)");
;
;
;
//#region src/mutation.ts
/**
* Represents a single mutation attempt. A `Mutation` holds the mutation's
* options, state (data/error/status), and the `MutationObserver`s currently
* subscribed to it.
*
* Instances are created and managed internally by `MutationCache`; application
* code typically interacts with mutations indirectly through `QueryClient` or
* a framework hook like `useMutation`. Direct access to a `Mutation` instance
* is possible via `mutationCache.find()`/`getAll()` for inspecting cache state.
* @example
* ```ts
* const mutationCache = queryClient.getMutationCache()
*
* const mutation = mutationCache.find({ mutationKey: ['addPost'] })
* ```
*/ var Mutation = class extends __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$removable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Removable"] {
    #client;
    #observers;
    #mutationCache;
    #retryer;
    constructor(config){
        super();
        this.#client = config.client;
        this.mutationId = config.mutationId;
        this.#mutationCache = config.mutationCache;
        this.#observers = [];
        this.state = config.state || getDefaultState();
        this.setOptions(config.options);
        this.scheduleGc();
    }
    /**
	* Replaces the mutation's options and applies their `gcTime`.
	* @internal
	* @param options - The new mutation options.
	*/ setOptions(options) {
        this.options = options;
        this.updateGcTime(this.options.gcTime);
    }
    /**
	* The `meta` object passed in the mutation's options, if any.
	* @returns The mutation's `meta`, or `undefined` if none was set.
	*/ get meta() {
        return this.options.meta;
    }
    /**
	* Subscribes an observer to the mutation and stops its garbage collection.
	* @internal
	* @param observer - The observer to add. Adding an observer that is already subscribed does
	* nothing.
	*/ addObserver(observer) {
        if (!this.#observers.includes(observer)) {
            this.#observers.push(observer);
            this.clearGcTimeout();
            this.#mutationCache.notify({
                type: "observerAdded",
                mutation: this,
                observer
            });
        }
    }
    /**
	* Unsubscribes an observer from the mutation.
	* @internal
	* @param observer - The observer to remove. Garbage collection is scheduled afterwards.
	*/ removeObserver(observer) {
        this.#observers = this.#observers.filter((x)=>x !== observer);
        this.scheduleGc();
        this.#mutationCache.notify({
            type: "observerRemoved",
            mutation: this,
            observer
        });
    }
    optionalRemove() {
        if (!this.#observers.length) {
            if (this.state.status === "pending") this.scheduleGc();
            else this.#mutationCache.remove(this);
        }
    }
    /**
	* Resumes a mutation that is currently paused or was restored from a
	* dehydrated, still-`pending` state.
	*
	* - If this mutation has an active retryer (it paused mid-attempt, e.g. due
	*   to the network mode or scope-based queuing), its retryer is resumed.
	* - Otherwise, if the mutation's status is still `pending` (e.g. it was
	*   dehydrated while an attempt was in flight and never got a retryer in
	*   this instance), `execute` is called again with the last known variables.
	* - Otherwise the mutation has already settled and this resolves immediately
	*   without running anything again.
	* @returns A promise that settles with the resumed mutation: it rejects if the mutation fails.
	* It resolves immediately if the mutation has already settled.
	* @see {@link Mutation#execute}
	* @example
	* ```ts
	* // typically driven by reconnect handling, e.g. queryClient.resumePausedMutations()
	* const mutation = mutationCache.find({ mutationKey: ['addPost'] })
	* await mutation?.continue()
	* ```
	*/ continue() {
        return this.#retryer?.continue() ?? (this.state.status === "pending" ? this.execute(this.state.variables) : Promise.resolve());
    }
    /**
	* Runs the mutation function for the given variables through a retryer, and
	* drives the mutation's state and lifecycle callbacks through to settlement.
	*
	* If this mutation's state is already `pending` when `execute` is called
	* (i.e. it was restored, still in-flight, from a dehydrated state), the
	* `onMutate` step is skipped and a `continue` action is dispatched to
	* unpause it; otherwise a `pending` action is dispatched first, then the
	* mutation cache's `onMutate` and the mutation's own `onMutate` option are
	* awaited in that order, and the resulting context is stored.
	*
	* The mutation function is then run (subject to `retry`/`retryDelay`/
	* `networkMode`, and to the mutation cache's scope-based serialization).
	* On success, the cache's `onSuccess`/`onSettled` callbacks run before the
	* mutation's own `onSuccess`/`onSettled` options, a `success` action is
	* dispatched, and the resolved data is returned. On failure, the same
	* cache-then-option ordering is used for `onError`/`onSettled`, but each of
	* those four callbacks is individually caught so that a throwing callback
	* cannot mask the original error; an `error` action is then dispatched and
	* the original error is re-thrown.
	* @param variables - The variables passed to the `mutationFn`.
	* @returns A promise that resolves with the mutation's data, or rejects with its error.
	* @see {@link Mutation#continue}
	* @example
	* ```ts
	* // Called internally by `MutationObserver.mutate` and `Mutation.continue` —
	* // applications normally trigger mutations through those, not this method.
	* const data = await mutation.execute(variables)
	* ```
	*/ async execute(variables) {
        const onContinue = ()=>{
            this.#dispatch({
                type: "continue"
            });
        };
        const mutationFnContext = {
            client: this.#client,
            meta: this.options.meta,
            mutationKey: this.options.mutationKey
        };
        const retryer = this.#retryer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$retryer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRetryer"])({
            fn: ()=>{
                if (!this.options.mutationFn) return Promise.reject(/* @__PURE__ */ new Error("No mutationFn found"));
                return this.options.mutationFn(variables, mutationFnContext);
            },
            onFail: (failureCount, error)=>{
                this.#dispatch({
                    type: "failed",
                    failureCount,
                    error
                });
            },
            onPause: ()=>{
                this.#dispatch({
                    type: "pause"
                });
            },
            onContinue,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: ()=>this.#mutationCache.canRun(this)
        });
        const restored = this.state.status === "pending";
        const isPaused = !retryer.canStart();
        try {
            if (restored) onContinue();
            else {
                this.#dispatch({
                    type: "pending",
                    variables,
                    isPaused
                });
                if (this.#mutationCache.config.onMutate) await this.#mutationCache.config.onMutate(variables, this, mutationFnContext);
                const context = await this.options.onMutate?.(variables, mutationFnContext);
                if (context !== this.state.context) this.#dispatch({
                    type: "pending",
                    context,
                    variables,
                    isPaused
                });
            }
            const data = await retryer.start();
            await this.#mutationCache.config.onSuccess?.(data, variables, this.state.context, this, mutationFnContext);
            await this.options.onSuccess?.(data, variables, this.state.context, mutationFnContext);
            await this.#mutationCache.config.onSettled?.(data, null, this.state.variables, this.state.context, this, mutationFnContext);
            await this.options.onSettled?.(data, null, variables, this.state.context, mutationFnContext);
            this.#dispatch({
                type: "success",
                data
            });
            return data;
        } catch (error) {
            try {
                await this.#mutationCache.config.onError?.(error, variables, this.state.context, this, mutationFnContext);
            } catch (e) {
                Promise.reject(e);
            }
            try {
                await this.options.onError?.(error, variables, this.state.context, mutationFnContext);
            } catch (e) {
                Promise.reject(e);
            }
            try {
                await this.#mutationCache.config.onSettled?.(void 0, error, this.state.variables, this.state.context, this, mutationFnContext);
            } catch (e) {
                Promise.reject(e);
            }
            try {
                await this.options.onSettled?.(void 0, error, variables, this.state.context, mutationFnContext);
            } catch (e) {
                Promise.reject(e);
            }
            this.#dispatch({
                type: "error",
                error
            });
            throw error;
        } finally{
            if (this.#retryer === retryer) this.#retryer = void 0;
            this.#mutationCache.runNext(this);
        }
    }
    #dispatch(action) {
        const reducer = (state)=>{
            switch(action.type){
                case "failed":
                    return {
                        ...state,
                        failureCount: action.failureCount,
                        failureReason: action.error
                    };
                case "pause":
                    return {
                        ...state,
                        isPaused: true
                    };
                case "continue":
                    return {
                        ...state,
                        isPaused: false
                    };
                case "pending":
                    return {
                        ...state,
                        context: action.context,
                        data: void 0,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        isPaused: action.isPaused,
                        status: "pending",
                        variables: action.variables,
                        submittedAt: Date.now()
                    };
                case "success":
                    return {
                        ...state,
                        data: action.data,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        status: "success",
                        isPaused: false
                    };
                case "error":
                    return {
                        ...state,
                        data: void 0,
                        error: action.error,
                        failureCount: state.failureCount + 1,
                        failureReason: action.error,
                        isPaused: false,
                        status: "error"
                    };
            }
        };
        this.state = reducer(this.state);
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            this.#observers.forEach((observer)=>{
                observer.onMutationUpdate(action);
            });
            this.#mutationCache.notify({
                mutation: this,
                type: "updated",
                action
            });
        });
    }
};
/**
* Returns the initial state of a mutation: `'idle'`, with no data, error, or variables.
* @returns The initial mutation state.
*/ function getDefaultState() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: false,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    };
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/mutationCache.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MutationCache",
    ()=>MutationCache
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$subscribable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/subscribable.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/notifyManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$mutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/mutation.js [app-client] (ecmascript)");
;
;
;
;
//#region src/mutationCache.ts
/**
* The `MutationCache` is the storage for mutations.
*
* Normally, you will not interact with the `MutationCache` directly and instead use a
* `QueryClient`. You can subscribe to it (inherited from `Subscribable`) to be informed of
* safe/known updates to the cache, such as mutations being added, removed, or updated.
* @example
* ```ts
* const unsubscribe = mutationCache.subscribe((event) => {
*   console.log(event.type, event.mutation)
* })
* ```
*/ var MutationCache = class extends __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$subscribable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Subscribable"] {
    #mutations;
    #scopes;
    #mutationId;
    constructor(config = {}){
        super();
        this.config = config;
        this.#mutations = /* @__PURE__ */ new Set();
        this.#scopes = /* @__PURE__ */ new Map();
        this.#mutationId = 0;
    }
    /**
	* Creates a mutation and adds it to the cache.
	* @internal
	* @param client - The client the mutation belongs to, used to default its options.
	* @param options - The mutation options. They are defaulted with {@link
	* QueryClient#defaultMutationOptions}.
	* @param state - The initial state of the mutation, e.g. when restoring a dehydrated mutation.
	* @returns The new mutation, already added to the cache.
	*/ build(client, options, state) {
        const mutation = new __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$mutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mutation"]({
            client,
            mutationCache: this,
            mutationId: ++this.#mutationId,
            options: client.defaultMutationOptions(options),
            state
        });
        this.add(mutation);
        return mutation;
    }
    /**
	* Adds a mutation to the cache.
	* @internal
	* @param mutation - The mutation to add. If it has a `scope`, it is queued in that scope.
	*/ add(mutation) {
        this.#mutations.add(mutation);
        const scope = scopeFor(mutation);
        if (typeof scope === "string") {
            const scopedMutations = this.#scopes.get(scope);
            if (scopedMutations) scopedMutations.push(mutation);
            else this.#scopes.set(scope, [
                mutation
            ]);
        }
        this.notify({
            type: "added",
            mutation
        });
    }
    /**
	* Removes a mutation from the cache.
	* @internal
	* @param mutation - The mutation to remove, also from its scope's queue.
	*/ remove(mutation) {
        if (this.#mutations.delete(mutation)) {
            const scope = scopeFor(mutation);
            if (typeof scope === "string") {
                const scopedMutations = this.#scopes.get(scope);
                if (scopedMutations) {
                    if (scopedMutations.length > 1) {
                        const index = scopedMutations.indexOf(mutation);
                        if (index !== -1) scopedMutations.splice(index, 1);
                    } else if (scopedMutations[0] === mutation) this.#scopes.delete(scope);
                }
            }
        }
        this.notify({
            type: "removed",
            mutation
        });
    }
    /**
	* Checks whether a mutation can run now, given the other mutations in its `scope`.
	* @internal
	* @param mutation - The mutation to check.
	* @returns `true` if the mutation has no `scope`, or no other mutation in its scope is pending
	* ahead of it.
	*/ canRun(mutation) {
        const scope = scopeFor(mutation);
        if (typeof scope === "string") {
            const firstPendingMutation = this.#scopes.get(scope)?.find((m)=>m.state.status === "pending");
            return !firstPendingMutation || firstPendingMutation === mutation;
        } else return true;
    }
    /**
	* Continues the next paused mutation in the same `scope` after a mutation finishes.
	* @internal
	* @param mutation - The mutation that finished.
	* @returns A promise that resolves once the next paused mutation in the same scope has continued,
	* or immediately if there is none.
	*/ runNext(mutation) {
        const scope = scopeFor(mutation);
        if (typeof scope === "string") return this.#scopes.get(scope)?.find((m)=>m !== mutation && m.state.isPaused)?.continue() ?? Promise.resolve();
        else return Promise.resolve();
    }
    /**
	* Removes all mutations from the cache.
	* @example
	* ```ts
	* const mutationCache = queryClient.getMutationCache()
	*
	* mutationCache.clear()
	* ```
	*/ clear() {
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            const mutations = this.getAll();
            this.#mutations.clear();
            this.#scopes.clear();
            mutations.forEach((mutation)=>{
                this.notify({
                    type: "removed",
                    mutation
                });
            });
        });
    }
    /**
	* Returns all mutations within the cache.
	*
	* This is not typically needed for most applications, but can come in handy when needing more
	* information about a mutation in rare scenarios.
	* @returns Every mutation in the cache.
	* @example
	* ```ts
	* const mutationCache = queryClient.getMutationCache()
	*
	* const mutations = mutationCache.getAll()
	* ```
	*/ getAll() {
        return Array.from(this.#mutations);
    }
    /**
	* A slightly more advanced method that can be used to get an existing mutation instance from
	* the cache. If the mutation does not exist, `undefined` is returned.
	*
	* This is not typically needed for most applications, but can come in handy when needing more
	* information about a mutation in rare scenarios.
	* @param filters - The filters to match. `exact` defaults to `true`.
	* @returns The first matching mutation, or `undefined`.
	* @see {@link MutationCache#findAll}
	* @example
	* ```ts
	* const mutationCache = queryClient.getMutationCache()
	*
	* const mutation = mutationCache.find({ mutationKey: ['addPost'] })
	* ```
	*/ find(filters) {
        const defaultedFilters = {
            exact: true,
            ...filters
        };
        return this.getAll().find((mutation)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["matchMutation"])(defaultedFilters, mutation));
    }
    /**
	* An even more advanced method that can be used to get existing mutation instances from the
	* cache that match the given filters. If no mutations match, an empty array is returned.
	*
	* This is not typically needed for most applications, but can come in handy when needing more
	* information about mutations in rare scenarios.
	* @param filters - The filters to match. Without filters, every mutation is returned.
	* @returns The matching mutations.
	* @see {@link MutationCache#find}
	* @example
	* ```ts
	* const mutationCache = queryClient.getMutationCache()
	*
	* const mutations = mutationCache.findAll({ mutationKey: ['addPost'] })
	* ```
	*/ findAll(filters = {}) {
        return this.getAll().filter((mutation)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["matchMutation"])(filters, mutation));
    }
    /**
	* Notifies every cache listener of an event, in one batch.
	* @internal
	* @param event - The event passed to every listener.
	*/ notify(event) {
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            this.listeners.forEach((listener)=>{
                listener(event);
            });
        });
    }
    /**
	* Continues every paused mutation, e.g. when the app comes back online.
	* @internal
	* @returns A promise that resolves once every paused mutation has continued and settled.
	*/ resumePausedMutations() {
        const pausedMutations = this.getAll().filter((x)=>x.state.isPaused);
        return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>Promise.all(pausedMutations.map((mutation)=>mutation.continue().catch(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]))));
    }
};
/**
* Returns the scope id of a mutation, used to run mutations with the same scope one after another.
* @param mutation - The mutation to read the scope of.
* @returns The mutation's `scope.id`, or `undefined` if it has no scope.
*/ function scopeFor(mutation) {
    return mutation.options.scope?.id;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/notifyManager.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createNotifyManager",
    ()=>createNotifyManager,
    "defaultScheduler",
    ()=>defaultScheduler,
    "notifyManager",
    ()=>notifyManager
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/timeoutManager.js [app-client] (ecmascript)");
;
//#region src/notifyManager.ts
/**
* Default scheduling function used by the notify manager.
* Schedules the callback with the system's `setTimeout(callback, 0)`.
*/ const defaultScheduler = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["systemSetTimeoutZero"];
/**
* Creates a notify manager, which schedules and batches notifications to subscribers. Query uses a
* single instance of it, exported as {@link notifyManager}.
* @returns A new notify manager.
*/ function createNotifyManager() {
    let queue = [];
    let transactions = 0;
    let notifyFn = (callback)=>{
        callback();
    };
    let batchNotifyFn = (callback)=>{
        callback();
    };
    let scheduleFn = defaultScheduler;
    const schedule = (callback)=>{
        if (transactions) queue.push(callback);
        else scheduleFn(()=>{
            notifyFn(callback);
        });
    };
    const flush = ()=>{
        const originalQueue = queue;
        queue = [];
        if (originalQueue.length) scheduleFn(()=>{
            batchNotifyFn(()=>{
                originalQueue.forEach((callback)=>{
                    notifyFn(callback);
                });
            });
        });
    };
    return {
        /**
		* Batches all updates scheduled inside the passed callback.
		* This is mainly used internally to optimize query client updating.
		* Batches can be nested; the queue is only flushed once the outermost `batch` call finishes.
		* The return value of `callback` is passed through.
		* @param callback - The function to run in the batch.
		* @returns The return value of `callback`.
		*/ batch: (callback)=>{
            let result;
            transactions++;
            try {
                result = callback();
            } finally{
                transactions--;
                if (!transactions) flush();
            }
            return result;
        },
        /**
		* All calls to the wrapped function will be batched.
		* @param callback - The function to wrap.
		* @returns A function that schedules a call to `callback` with the given arguments.
		*/ batchCalls: (callback)=>{
            return (...args)=>{
                schedule(()=>{
                    callback(...args);
                });
            };
        },
        /**
		* Schedules a function to be run on the next batch.
		* By default, the batch is run with a `setTimeout`, but this can be configured via `setScheduler`.
		*/ schedule,
        /**
		* Use this method to set a custom notify function.
		* This can be used to for example wrap notifications with `React.act` while running tests.
		* @param fn - Receives each notification callback and must call it.
		*/ setNotifyFunction: (fn)=>{
            notifyFn = fn;
        },
        /**
		* Use this method to set a custom function to batch notifications together into a single tick.
		* Framework adapters use this to plug in their own batching primitive, so that a single query
		* update only triggers one re-render instead of one per subscriber.
		* @param fn - Receives a function that runs a batch of notifications and must call it.
		* @example
		* ```ts
		* import { notifyManager } from '@tanstack/query-core'
		* import { batch } from 'solid-js'
		*
		* notifyManager.setBatchNotifyFunction(batch)
		* ```
		*/ setBatchNotifyFunction: (fn)=>{
            batchNotifyFn = fn;
        },
        /**
		* Configures a custom callback that schedules when the next batch runs.
		* The default behavior is `setTimeout(callback, 0)`.
		* @param fn - Receives a callback that runs the next batch, and schedules it.
		* @example
		* ```ts
		* import { notifyManager } from '@tanstack/query-core'
		*
		* // Schedule batches in the next microtask
		* notifyManager.setScheduler(queueMicrotask)
		*
		* // Schedule batches before the next frame is rendered
		* notifyManager.setScheduler(requestAnimationFrame)
		*
		* // Schedule batches some time in the future
		* notifyManager.setScheduler((cb) => setTimeout(cb, 10))
		* ```
		*/ setScheduler: (fn)=>{
            scheduleFn = fn;
        }
    };
}
/**
* Handles scheduling and batching callbacks in TanStack Query.
*/ const notifyManager = createNotifyManager();
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/onlineManager.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "OnlineManager",
    ()=>OnlineManager,
    "onlineManager",
    ()=>onlineManager
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$subscribable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/subscribable.js [app-client] (ecmascript)");
;
//#region src/onlineManager.ts
/**
* The `OnlineManager` manages the online state within TanStack Query. It can
* be used to change the default event listeners or to manually change the
* online state.
*
* By default, the `onlineManager` assumes an active network connection, and
* listens to the `online` and `offline` events on the `window` object to
* detect changes.
*/ var OnlineManager = class extends __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$subscribable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Subscribable"] {
    #online = true;
    #cleanup;
    #setup;
    constructor(){
        super();
        this.#setup = (onOnline)=>{
            if (typeof window !== "undefined" && window.addEventListener) {
                const onlineListener = ()=>onOnline(true);
                const offlineListener = ()=>onOnline(false);
                window.addEventListener("online", onlineListener, false);
                window.addEventListener("offline", offlineListener, false);
                return ()=>{
                    window.removeEventListener("online", onlineListener);
                    window.removeEventListener("offline", offlineListener);
                };
            }
        };
    }
    onSubscribe() {
        if (!this.#cleanup) this.setEventListener(this.#setup);
    }
    onUnsubscribe() {
        if (!this.hasListeners()) {
            this.#cleanup?.();
            this.#cleanup = void 0;
        }
    }
    /**
	* `setEventListener` can be used to set a custom event listener that will
	* be used to determine the online state. The provided `setup` function
	* receives a `setOnline` callback that should be called with a `boolean`
	* whenever the online state changes.
	* @param setup - Receives the `setOnline` callback, registers the event listener, and may return
	* a cleanup function that is called when the listener is replaced or no longer needed.
	* @example
	* ```ts
	* import NetInfo from '@react-native-community/netinfo'
	* import { onlineManager } from '@tanstack/query-core'
	*
	* onlineManager.setEventListener((setOnline) => {
	*   return NetInfo.addEventListener((state) => {
	*     setOnline(!!state.isConnected)
	*   })
	* })
	* ```
	*/ setEventListener(setup) {
        this.#setup = setup;
        this.#cleanup?.();
        this.#cleanup = setup(this.setOnline.bind(this));
    }
    /**
	* `setOnline` can be used to manually set the online state.
	* @param online - The online state.
	* @example
	* ```ts
	* import { onlineManager } from '@tanstack/query-core'
	*
	* // Set to online
	* onlineManager.setOnline(true)
	*
	* // Set to offline
	* onlineManager.setOnline(false)
	* ```
	*/ setOnline(online) {
        if (this.#online !== online) {
            this.#online = online;
            this.listeners.forEach((listener)=>{
                listener(online);
            });
        }
    }
    /**
	* `isOnline` can be used to get the current online state.
	* @returns `true` if online.
	*/ isOnline() {
        return this.#online;
    }
};
/**
* Singleton instance of {@link OnlineManager}, used to manage and observe the online state within TanStack Query.
*/ const onlineManager = new OnlineManager();
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/query.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Query",
    ()=>Query,
    "fetchState",
    ()=>fetchState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/notifyManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$retryer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/retryer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$removable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/removable.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$infiniteQueryBehavior$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/infiniteQueryBehavior.js [app-client] (ecmascript)");
;
;
;
;
;
//#region src/query.ts
/**
* Represents a single cached query. A `Query` holds the query's key, options,
* state (data/error/status), and the observers currently subscribed to it.
*
* Instances are created and managed internally by `QueryCache`; application
* code typically interacts with queries indirectly through `QueryClient` or
* a framework hook like `useQuery`. Direct access to a `Query` instance is
* possible via `queryCache.find()`/`findAll()` for inspecting cache state.
* @example
* ```ts
* const queryCache = queryClient.getQueryCache()
* const query = queryCache.find({ queryKey: ['posts'] })
*
* if (query) {
*   console.log(query.state.dataUpdatedAt)
* }
* ```
*/ var Query = class extends __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$removable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Removable"] {
    #queryType;
    #initialState;
    #revertState;
    #cache;
    #client;
    #retryer;
    #defaultOptions;
    #abortSignalConsumed;
    constructor(config){
        super();
        this.#abortSignalConsumed = false;
        this.#defaultOptions = config.defaultOptions;
        this.setOptions(config.options);
        this.observers = [];
        this.#client = config.client;
        this.#cache = this.#client.getQueryCache();
        this.queryKey = config.queryKey;
        this.queryHash = config.queryHash;
        this.#initialState = getDefaultState(this.options);
        this.state = config.state ?? this.#initialState;
        this.scheduleGc();
    }
    /**
	* The `meta` object passed in the query's options, if any.
	* @returns The query's `meta`, or `undefined` if none was set.
	*/ get meta() {
        return this.options.meta;
    }
    /**
	* `'infinite'` for an infinite query, otherwise `undefined`.
	* @internal
	* @returns The type of the query, set from the `_type` option (e.g. `'infinite'`).
	*/ get queryType() {
        return this.#queryType;
    }
    /**
	* The promise for the currently in-flight fetch, if the query is fetching.
	* `undefined` when the query is not fetching.
	* @returns The promise of the in-flight fetch, or `undefined`.
	*/ get promise() {
        return this.#retryer?.promise;
    }
    /**
	* Replaces the query's options and applies their `gcTime`. If the query has no data yet, it gets
	* the `initialData` from the new options, if any.
	* @internal
	* @param options - The new query options, merged on top of the query's default options.
	*/ setOptions(options) {
        this.options = {
            ...this.#defaultOptions,
            ...options
        };
        if (options?._type) this.#queryType = options._type;
        this.updateGcTime(this.options.gcTime);
        if (this.state && this.state.data === void 0) {
            const defaultState = getDefaultState(this.options);
            if (defaultState.data !== void 0) {
                this.setState(successState(defaultState.data, defaultState.dataUpdatedAt));
                this.#initialState = defaultState;
            }
        }
    }
    optionalRemove() {
        if (!this.observers.length && this.state.fetchStatus === "idle") this.#cache.remove(this);
    }
    /**
	* Writes new data to the query and marks it as successfully fetched.
	* @internal
	* @param newData - The data to write. Structural sharing with the current data is applied.
	* @param options - Set `updatedAt` to override the timestamp, and `manual` to mark the write as
	* manual (e.g. from `queryClient.setQueryData`).
	* @returns The data that was written.
	*/ setData(newData, options) {
        const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceData"])(this.state.data, newData, this.options);
        this.#dispatch({
            data,
            type: "success",
            dataUpdatedAt: options?.updatedAt,
            manual: options?.manual
        });
        return data;
    }
    /**
	* Merges the given partial state directly into this query's state, notifying observers. Used
	* by persistence and broadcast plugins to restore a state snapshot, and by devtools to let a
	* user manually trigger a loading/error state or edit the cached data.
	* @param state - The partial state to merge into the query's state.
	*/ setState(state) {
        this.#dispatch({
            type: "setState",
            state
        });
    }
    /**
	* Cancels the query's currently in-flight fetch, if any.
	* - Returns a promise that resolves once the cancellation has settled.
	* - If no fetch is in progress, resolves immediately.
	* @param options - Set `revert` to restore the state from before the fetch started, and `silent`
	* to suppress the cancellation error when a new fetch replaces the cancelled one.
	* @returns A promise that resolves once the cancellation has settled.
	* @example
	* ```ts
	* await query.cancel()
	* ```
	*/ cancel(options) {
        const promise = this.#retryer?.promise;
        this.#retryer?.cancel(options);
        return promise ? promise.then(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]).catch(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]) : Promise.resolve();
    }
    /**
	* Clears the query's garbage collection timeout and silently cancels any
	* in-flight fetch. Called by `QueryCache` when the query is removed from
	* the cache.
	* @see {@link Query#cancel}
	*/ destroy() {
        super.destroy();
        this.cancel({
            silent: true
        });
    }
    /**
	* The state the query was created with.
	* @internal
	* @returns The state the query had when it was first created, used by {@link Query#reset}.
	*/ get resetState() {
        return this.#initialState;
    }
    /**
	* Resets the query back to its initial state (the state it had when it was
	* first created, e.g. any `initialData`), destroying it first to cancel any
	* in-flight fetch.
	*/ reset() {
        this.destroy();
        this.setState(this.resetState);
    }
    /**
	* Returns `true` if the query has at least one observer for which `enabled`
	* does not resolve to `false`.
	* @returns `true` if the query has an enabled observer.
	*/ isActive() {
        return this.observers.some((observer)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(observer.options.enabled, this) !== false);
    }
    /**
	* Returns `true` if the query is disabled, meaning it will not fetch
	* automatically.
	* - If the query has observers, it is disabled when none of them are active
	*   (see `isActive`).
	* - If the query has no observers, it is disabled when its `queryFn` is
	*   `skipToken` or it has never been fetched.
	* @returns `true` if the query is disabled.
	*/ isDisabled() {
        if (this.getObserversCount() > 0) return !this.isActive();
        return this.options.queryFn === __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["skipToken"] || !this.isFetched();
    }
    /**
	* Returns `true` if the query has been fetched, i.e. it has resolved with
	* either data or an error at least once.
	* @returns `true` if the query has been fetched.
	*/ isFetched() {
        return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
    }
    /**
	* Returns `true` if the query has at least one observer configured with
	* `staleTime: 'static'`, meaning it is treated as never stale.
	* @returns `true` if the query is static.
	*/ isStatic() {
        if (this.getObserversCount() > 0) return this.observers.some((observer)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(observer.options.staleTime, this) === "static");
        return false;
    }
    /**
	* Returns `true` if the query is stale.
	* - If the query has observers, defers to whether any observer's current
	*   result reports `isStale` (which accounts for each observer's own
	*   `staleTime` and `enabled` state).
	* - If the query has no observers, it is considered stale when it has no
	*   data or has been invalidated.
	* @returns `true` if the query is stale.
	* @see {@link Query#isStaleByTime}
	* @example
	* ```ts
	* if (query.isStale()) {
	*   // refetch or otherwise treat the cached data as outdated
	* }
	* ```
	*/ isStale() {
        if (this.getObserversCount() > 0) return this.observers.some((observer)=>observer.getCurrentResult().isStale);
        return this.state.data === void 0 || this.state.isInvalidated;
    }
    /**
	* Returns `true` if the query's data is stale relative to the given
	* `staleTime` (defaults to `0`).
	* - A query with no data is always stale.
	* - `staleTime: 'static'` is never stale.
	* - An invalidated query is always stale.
	* - Otherwise, staleness is based on elapsed time since `dataUpdatedAt`.
	* @param staleTime - The time, in milliseconds, after which data is considered stale, or
	* `'static'` to never treat existing data as stale. A query without data is stale either way.
	* @returns `true` if the query's data is stale.
	* @see {@link Query#isStale}
	* @example
	* ```ts
	* const isStale = query.isStaleByTime(60 * 1000)
	* ```
	*/ isStaleByTime(staleTime = 0) {
        if (this.state.data === void 0) return true;
        if (staleTime === "static") return false;
        if (this.state.isInvalidated) return true;
        return !(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timeUntilStale"])(this.state.dataUpdatedAt, staleTime);
    }
    /**
	* Refetches the query when the window regains focus, if an observer wants that, and continues a
	* paused fetch.
	* @internal
	*/ onFocus() {
        this.observers.find((x)=>x.shouldFetchOnWindowFocus())?.refetch({
            cancelRefetch: false
        });
        this.#retryer?.continue();
    }
    /**
	* Refetches the query when the app reconnects, if an observer wants that, and continues a paused
	* fetch.
	* @internal
	*/ onOnline() {
        this.observers.find((x)=>x.shouldFetchOnReconnect())?.refetch({
            cancelRefetch: false
        });
        this.#retryer?.continue();
    }
    /**
	* Subscribes an observer to the query and stops its garbage collection.
	* @internal
	* @param observer - The observer to add. Adding an observer that is already subscribed does
	* nothing.
	*/ addObserver(observer) {
        if (!this.observers.includes(observer)) {
            this.observers.push(observer);
            this.clearGcTimeout();
            this.#cache.notify({
                type: "observerAdded",
                query: this,
                observer
            });
        }
    }
    /**
	* Unsubscribes an observer from the query.
	* @internal
	* @param observer - The observer to remove. When the last observer is removed, the in-flight
	* fetch is cancelled if its abort signal was consumed (otherwise only its retries are stopped),
	* and garbage collection is scheduled.
	*/ removeObserver(observer) {
        const index = this.observers.indexOf(observer);
        if (index !== -1) {
            this.observers.splice(index, 1);
            if (!this.observers.length) {
                if (this.#retryer) {
                    if (this.#abortSignalConsumed || this.state.fetchStatus === "paused" && this.state.status === "pending") this.#retryer.cancel({
                        revert: true
                    });
                    else this.#retryer.cancelRetry();
                }
                this.scheduleGc();
            }
            this.#cache.notify({
                type: "observerRemoved",
                query: this,
                observer
            });
        }
    }
    /**
	* Returns the number of observers currently subscribed to this query.
	* @returns The number of observers.
	* @example
	* ```ts
	* if (query.getObserversCount() === 0) {
	*   // no component is currently watching this query
	* }
	* ```
	*/ getObserversCount() {
        return this.observers.length;
    }
    /**
	* Marks the query as invalidated, unless it is already invalidated. This
	* updates `state.isInvalidated` and notifies observers, but does not by
	* itself trigger a refetch.
	* @example
	* ```ts
	* query.invalidate()
	* ```
	*/ invalidate() {
        if (!this.state.isInvalidated) this.#dispatch({
            type: "invalidate"
        });
    }
    /**
	* Fetches the query, i.e. runs its `queryFn` (through any configured
	* retryer/behavior) and updates the query's state with the result.
	* - If a fetch is already in flight, returns its promise instead of
	*   starting a new one, unless `fetchOptions.cancelRefetch` is set and the
	*   query already has data, in which case the current fetch is silently
	*   cancelled first.
	* - If `options` is passed, it replaces the query's current options
	*   before fetching.
	* @param options - Query options that replace the query's current options before fetching. They
	* are not applied when an in-flight fetch is reused.
	* @param fetchOptions - Set `cancelRefetch` to cancel an in-flight fetch first (only if the query
	* already has data), and `meta` to pass extra information to the query's behavior.
	* @returns A promise that resolves with the fetched data, or rejects with the fetch error. If the
	* fetch is cancelled with `revert` while the query has data, it resolves with the restored data
	* instead.
	*/ async fetch(options, fetchOptions) {
        if (this.state.fetchStatus !== "idle" && this.#retryer?.status() !== "rejected") {
            if (this.state.data !== void 0 && fetchOptions?.cancelRefetch) this.cancel({
                silent: true
            });
            else if (this.#retryer) {
                this.#retryer.continueRetry();
                return this.#retryer.promise;
            }
        }
        if (options) this.setOptions(options);
        if (!this.options.queryFn) {
            const observer = this.observers.find((x)=>x.options.queryFn);
            if (observer) this.setOptions(observer.options);
        }
        if ("TURBOPACK compile-time truthy", 1) {
            if (!Array.isArray(this.options.queryKey)) console.error(`As of v4, queryKey needs to be an Array. If you are using a string like 'repoData', please change it to an Array, e.g. ['repoData']`);
        }
        const abortController = new AbortController();
        const addSignalProperty = (object)=>{
            Object.defineProperty(object, "signal", {
                enumerable: true,
                get: ()=>{
                    this.#abortSignalConsumed = true;
                    return abortController.signal;
                }
            });
        };
        const fetchFn = ()=>{
            const queryFn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ensureQueryFn"])(this.options, fetchOptions);
            const createQueryFnContext = ()=>{
                const queryFnContext = {
                    client: this.#client,
                    queryKey: this.queryKey,
                    meta: this.meta
                };
                addSignalProperty(queryFnContext);
                return queryFnContext;
            };
            const queryFnContext = createQueryFnContext();
            this.#abortSignalConsumed = false;
            if (this.options.persister) return this.options.persister(queryFn, queryFnContext, this);
            return queryFn(queryFnContext);
        };
        const createFetchContext = ()=>{
            const context = {
                fetchOptions,
                options: this.options,
                queryKey: this.queryKey,
                client: this.#client,
                state: this.state,
                fetchFn
            };
            addSignalProperty(context);
            return context;
        };
        const context = createFetchContext();
        (this.#queryType === "infinite" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$infiniteQueryBehavior$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["infiniteQueryBehavior"])(this.options.pages) : this.options.behavior)?.onFetch(context, this);
        this.#revertState = this.state;
        if (this.state.fetchStatus === "idle" || this.state.fetchMeta !== context.fetchOptions?.meta) this.#dispatch({
            type: "fetch",
            meta: context.fetchOptions?.meta
        });
        const retryer = this.#retryer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$retryer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRetryer"])({
            initialPromise: fetchOptions?.initialPromise,
            fn: context.fetchFn,
            onCancel: (error)=>{
                if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$retryer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CancelledError"] && error.revert) this.setState({
                    ...this.#revertState,
                    fetchStatus: "idle"
                });
                abortController.abort();
            },
            onFail: (failureCount, error)=>{
                this.#dispatch({
                    type: "failed",
                    failureCount,
                    error
                });
            },
            onPause: ()=>{
                this.#dispatch({
                    type: "pause"
                });
            },
            onContinue: ()=>{
                this.#dispatch({
                    type: "continue"
                });
            },
            retry: context.options.retry,
            retryDelay: context.options.retryDelay,
            networkMode: context.options.networkMode,
            canRun: ()=>true
        });
        try {
            const data = await retryer.start();
            if (data === void 0) {
                if ("TURBOPACK compile-time truthy", 1) console.error(`Query data cannot be undefined. Please make sure to return a value other than undefined from your query function. Affected query key: ${this.queryHash}`);
                throw new Error(`${this.queryHash} data is undefined`);
            }
            this.setData(data);
            this.#cache.config.onSuccess?.(data, this);
            this.#cache.config.onSettled?.(data, this.state.error, this);
            return data;
        } catch (error) {
            if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$retryer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CancelledError"]) {
                if (error.silent) return this.#retryer.promise;
                else if (error.revert) {
                    if (this.state.data === void 0) throw error;
                    return this.state.data;
                }
            }
            this.#dispatch({
                type: "error",
                error
            });
            this.#cache.config.onError?.(error, this);
            this.#cache.config.onSettled?.(this.state.data, error, this);
            throw error;
        } finally{
            if (this.#retryer === retryer) this.#retryer = void 0;
            this.scheduleGc();
        }
    }
    #dispatch(action) {
        const reducer = (state)=>{
            switch(action.type){
                case "failed":
                    return {
                        ...state,
                        fetchFailureCount: action.failureCount,
                        fetchFailureReason: action.error
                    };
                case "pause":
                    return {
                        ...state,
                        fetchStatus: "paused"
                    };
                case "continue":
                    return {
                        ...state,
                        fetchStatus: "fetching"
                    };
                case "fetch":
                    return {
                        ...state,
                        ...fetchState(state.data, this.options),
                        fetchMeta: action.meta ?? null
                    };
                case "success":
                    const newState = {
                        ...state,
                        ...successState(action.data, action.dataUpdatedAt),
                        dataUpdateCount: state.dataUpdateCount + 1,
                        ...!action.manual && {
                            fetchStatus: "idle",
                            fetchFailureCount: 0,
                            fetchFailureReason: null
                        }
                    };
                    this.#revertState = action.manual ? newState : void 0;
                    return newState;
                case "error":
                    const error = action.error;
                    return {
                        ...state,
                        error,
                        errorUpdateCount: state.errorUpdateCount + 1,
                        errorUpdatedAt: Date.now(),
                        fetchFailureCount: state.fetchFailureCount + 1,
                        fetchFailureReason: error,
                        fetchStatus: "idle",
                        status: "error",
                        isInvalidated: true
                    };
                case "invalidate":
                    return {
                        ...state,
                        isInvalidated: true
                    };
                case "setState":
                    return {
                        ...state,
                        ...action.state
                    };
            }
        };
        this.state = reducer(this.state);
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            this.observers.slice().forEach((observer)=>{
                observer.onQueryUpdate();
            });
            this.#cache.notify({
                query: this,
                type: "updated",
                action
            });
        });
    }
};
/**
* Returns the state changes applied when a query starts fetching.
* @param data - The query's current data. If it is `undefined`, the query is also reset to
* `'pending'` with no error.
* @param options - The query options, whose `networkMode` decides whether the query is `'fetching'`
* or `'paused'`.
* @returns The partial query state for a starting fetch.
*/ function fetchState(data, options) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$retryer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["canFetch"])(options.networkMode) ? "fetching" : "paused",
        ...data === void 0 && {
            error: null,
            status: "pending"
        }
    };
}
/**
* Returns the state changes applied when a query receives data.
* @param data - The new data.
* @param dataUpdatedAt - The timestamp the data is recorded with. Defaults to the current time.
* @returns The partial query state for a successful update.
*/ function successState(data, dataUpdatedAt) {
    return {
        data,
        dataUpdatedAt: dataUpdatedAt ?? Date.now(),
        error: null,
        isInvalidated: false,
        status: "success"
    };
}
/**
* Returns the initial state of a query, based on its `initialData` and `initialDataUpdatedAt`
* options.
* @param options - The query options.
* @returns The initial query state: `'success'` if `initialData` is set, otherwise `'pending'`.
*/ function getDefaultState(options) {
    const data = typeof options.initialData === "function" ? options.initialData() : options.initialData;
    const hasData = data !== void 0;
    const initialDataUpdatedAt = hasData ? typeof options.initialDataUpdatedAt === "function" ? options.initialDataUpdatedAt() : options.initialDataUpdatedAt : 0;
    return {
        data,
        dataUpdateCount: 0,
        dataUpdatedAt: hasData ? initialDataUpdatedAt ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: false,
        status: hasData ? "success" : "pending",
        fetchStatus: "idle"
    };
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/queryCache.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QueryCache",
    ()=>QueryCache
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$subscribable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/subscribable.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/notifyManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$query$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/query.js [app-client] (ecmascript)");
;
;
;
;
//#region src/queryCache.ts
/**
* The `QueryCache` is the storage mechanism for TanStack Query. It stores all the data, meta
* information, and state of the queries it contains.
*
* Normally, you will not interact with the `QueryCache` directly and instead use a `QueryClient`
* for a specific cache. You can subscribe to it (inherited from `Subscribable`) to be informed of
* safe/known updates to the cache, such as queries being added, removed, or updated — updates made
* outside of the cache's own tracked mechanisms (e.g. mutating a query's state object directly) do
* not notify subscribers.
* @example
* ```ts
* const unsubscribe = queryCache.subscribe((event) => {
*   console.log(event.type, event.query)
* })
* ```
*/ var QueryCache = class extends __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$subscribable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Subscribable"] {
    #queries;
    constructor(config = {}){
        super();
        this.config = config;
        this.#queries = /* @__PURE__ */ new Map();
    }
    /**
	* Returns the existing `Query` instance for the given options' `queryKey`/`queryHash`, or
	* builds and adds a new one to the cache if none exists yet. Used by framework adapters and
	* plugins (e.g. broadcast/persistence) that need to get-or-create a `Query` directly, bypassing
	* the reactive `QueryObserver` machinery.
	* @param client - The client the query belongs to, used to default its options.
	* @param options - The query options, including the `queryKey`. A new query is created with the
	* options defaulted by {@link QueryClient#defaultQueryOptions}.
	* @param state - The initial state of a newly created query, e.g. when hydrating. Ignored if the
	* query already exists.
	* @returns The existing or newly created query.
	* @example
	* ```ts
	* const queryCache = queryClient.getQueryCache()
	*
	* const query = queryCache.build(queryClient, {
	*   queryKey: ['posts'],
	*   queryFn: fetchPosts,
	* })
	* ```
	*/ build(client, options, state) {
        const queryKey = options.queryKey;
        const queryHash = options.queryHash ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hashQueryKeyByOptions"])(queryKey, options);
        let query = this.get(queryHash);
        if (!query) {
            query = new __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$query$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Query"]({
                client,
                queryKey,
                queryHash,
                options: client.defaultQueryOptions(options),
                state,
                defaultOptions: client.getQueryDefaults(queryKey)
            });
            this.add(query);
        }
        return query;
    }
    /**
	* Adds a query to the cache.
	* @internal
	* @param query - The query to add. If a query with the same hash is already cached, nothing
	* happens.
	*/ add(query) {
        if (!this.#queries.has(query.queryHash)) {
            this.#queries.set(query.queryHash, query);
            this.notify({
                type: "added",
                query
            });
        }
    }
    /**
	* Destroys the given `Query` and removes it from the cache, notifying subscribers with a
	* `'removed'` event. A no-op if the query is no longer the one currently stored under its hash
	* (e.g. it was already replaced). Used by plugins (e.g. the broadcast client) that mirror
	* removals across `QueryCache` instances.
	* @param query - The query to remove.
	* @example
	* ```ts
	* const queryCache = queryClient.getQueryCache()
	* const query = queryCache.find({ queryKey: ['posts'] })
	*
	* if (query) {
	*   queryCache.remove(query)
	* }
	* ```
	*/ remove(query) {
        if (this.#queries.get(query.queryHash) === query) {
            query.destroy();
            this.#queries.delete(query.queryHash);
            this.notify({
                type: "removed",
                query
            });
        }
    }
    /**
	* Removes all queries from the cache.
	* @example
	* ```ts
	* const queryCache = queryClient.getQueryCache()
	*
	* queryCache.clear()
	* ```
	*/ clear() {
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            this.getAll().forEach((query)=>{
                this.remove(query);
            });
        });
    }
    /**
	* Returns the `Query` instance stored under the given `queryHash`, or `undefined` if none
	* exists. Unlike {@link QueryCache#find}, this looks up by the already-computed hash rather
	* than by `QueryFilters`. Used by plugins (e.g. broadcast/hydration) that already have a hash
	* to look up directly.
	* @param queryHash - The hash of the query to look up.
	* @returns The query stored under the hash, or `undefined`.
	* @example
	* ```ts
	* const queryCache = queryClient.getQueryCache()
	* const queryHash = hashKey(['posts'])
	*
	* const query = queryCache.get(queryHash)
	* ```
	*/ get(queryHash) {
        return this.#queries.get(queryHash);
    }
    /**
	* Returns all queries within the cache.
	* @returns Every query in the cache.
	* @example
	* ```ts
	* const queryCache = queryClient.getQueryCache()
	*
	* const queries = queryCache.getAll()
	* ```
	*/ getAll() {
        return [
            ...this.#queries.values()
        ];
    }
    /**
	* A slightly more advanced method that can be used to get an existing query instance from the
	* cache. This instance not only contains all the state for the query, but all of the instances,
	* and underlying guts of the query as well. If the query does not exist, `undefined` is
	* returned.
	*
	* This is not typically needed for most applications, but can come in handy when needing more
	* information about a query in rare scenarios (e.g. looking at `query.state.dataUpdatedAt` to
	* decide whether a query is fresh enough to be used as an initial value).
	* @param filters - The filters to match, including the required `queryKey`. `exact` defaults to
	* `true`.
	* @returns The first matching query, or `undefined`.
	* @see {@link QueryCache#findAll}
	* @example
	* ```ts
	* const queryCache = queryClient.getQueryCache()
	*
	* const query = queryCache.find({ queryKey: ['posts'] })
	* ```
	*/ find(filters) {
        const defaultedFilters = {
            exact: true,
            ...filters
        };
        return this.getAll().find((query)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["matchQuery"])(defaultedFilters, query));
    }
    /**
	* An even more advanced method that can be used to get existing query instances from the cache
	* that partially match a query key. If no queries match, an empty array is returned.
	*
	* This is not typically needed for most applications, but can come in handy when needing more
	* information about queries in rare scenarios.
	* @param filters - The filters to match. Without filters, every query is returned.
	* @returns The matching queries.
	* @see {@link QueryCache#find}
	* @example
	* ```ts
	* const queryCache = queryClient.getQueryCache()
	*
	* const queries = queryCache.findAll({ queryKey: ['posts'] })
	* ```
	*/ findAll(filters = {}) {
        const queries = this.getAll();
        return Object.keys(filters).length > 0 ? queries.filter((query)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["matchQuery"])(filters, query)) : queries;
    }
    /**
	* Notifies every cache listener of an event, in one batch.
	* @internal
	* @param event - The event passed to every listener.
	*/ notify(event) {
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            this.listeners.forEach((listener)=>{
                listener(event);
            });
        });
    }
    /**
	* Calls {@link Query#onFocus} on every cached query, in one batch.
	* @internal
	*/ onFocus() {
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            this.getAll().forEach((query)=>{
                query.onFocus();
            });
        });
    }
    /**
	* Calls {@link Query#onOnline} on every cached query, in one batch.
	* @internal
	*/ onOnline() {
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            this.getAll().forEach((query)=>{
                query.onOnline();
            });
        });
    }
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/queryClient.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QueryClient",
    ()=>QueryClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$focusManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/focusManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/notifyManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$onlineManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/onlineManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$mutationCache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/mutationCache.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryCache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/queryCache.js [app-client] (ecmascript)");
;
;
;
;
;
;
//#region src/queryClient.ts
/**
* `QueryClient` is used to interact with a cache of queries and mutations. It owns a
* `QueryCache` and a `MutationCache` (creating default ones if none are passed in) and holds
* the default options that are applied to queries and mutations created through it.
* @example
* ```ts
* const queryClient = new QueryClient({
*   defaultOptions: {
*     queries: {
*       staleTime: Infinity,
*     },
*   },
* })
*
* await queryClient.query({ queryKey: ['posts'], queryFn: fetchPosts })
* ```
*/ var QueryClient = class {
    #queryCache;
    #mutationCache;
    #defaultOptions;
    #queryDefaults;
    #mutationDefaults;
    #mountCount;
    #unsubscribeFocus;
    #unsubscribeOnline;
    constructor(config = {}){
        this.#queryCache = config.queryCache || new __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryCache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryCache"]();
        this.#mutationCache = config.mutationCache || new __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$mutationCache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MutationCache"]();
        this.#defaultOptions = config.defaultOptions || {};
        this.#queryDefaults = /* @__PURE__ */ new Map();
        this.#mutationDefaults = /* @__PURE__ */ new Map();
        this.#mountCount = 0;
    }
    /**
	* Called by a framework adapter's `QueryClientProvider`-equivalent when it mounts, to start
	* listening for focus/online events and resume paused mutations. Ref-counted via an internal
	* mount count, so nested or multiple providers sharing the same `QueryClient` don't tear down
	* the shared listeners until the last one unmounts.
	*/ mount() {
        this.#mountCount++;
        if (this.#mountCount !== 1) return;
        this.#unsubscribeFocus = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$focusManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["focusManager"].subscribe(async (focused)=>{
            if (focused) {
                await this.resumePausedMutations();
                this.#queryCache.onFocus();
            }
        });
        this.#unsubscribeOnline = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$onlineManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onlineManager"].subscribe(async (online)=>{
            if (online) {
                await this.resumePausedMutations();
                this.#queryCache.onOnline();
            }
        });
    }
    /**
	* The inverse of {@link QueryClient#mount} — called by a framework adapter's
	* `QueryClientProvider`-equivalent when it unmounts. Only tears down the focus/online
	* listeners once the mount count returns to `0`.
	*/ unmount() {
        this.#mountCount--;
        if (this.#mountCount !== 0) return;
        this.#unsubscribeFocus?.();
        this.#unsubscribeFocus = void 0;
        this.#unsubscribeOnline?.();
        this.#unsubscribeOnline = void 0;
    }
    /**
	* Returns the number of queries in the cache that are currently fetching, optionally
	* matching a set of filters. This includes background-fetching, loading new pages, and
	* loading more infinite query results.
	* @param filters - Narrows down which fetching queries are counted. Without filters, every
	* fetching query is counted.
	* @returns The number of matching queries whose `fetchStatus` is `'fetching'`.
	* @example
	* ```ts
	* if (queryClient.isFetching()) {
	*   console.log('At least one query is fetching!')
	* }
	* ```
	*/ isFetching(filters) {
        return this.#queryCache.findAll({
            ...filters,
            fetchStatus: "fetching"
        }).length;
    }
    /**
	* Returns the number of mutations in the cache that are currently pending, optionally
	* matching a set of filters.
	* @param filters - Narrows down which pending mutations are counted. Without filters, every
	* pending mutation is counted.
	* @returns The number of matching mutations whose `status` is `'pending'`.
	* @example
	* ```ts
	* if (queryClient.isMutating()) {
	*   console.log('At least one mutation is pending!')
	* }
	* ```
	*/ isMutating(filters) {
        return this.#mutationCache.findAll({
            ...filters,
            status: "pending"
        }).length;
    }
    /**
	* Imperative (non-reactive) way to retrieve data for a QueryKey.
	* Should only be used in callbacks or functions where reading the latest data is necessary, e.g. for optimistic updates.
	*
	* Hint: Do not use this function inside a component, because it won't receive updates.
	* Use `useQuery` to create a `QueryObserver` that subscribes to changes.
	* @param queryKey - The query key of the query to read.
	* @returns The cached data for the query, or `undefined` if no query with this key has been observed yet.
	* @see {@link QueryClient#getQueriesData}
	*/ getQueryData(queryKey) {
        const options = this.defaultQueryOptions({
            queryKey
        });
        return this.#queryCache.get(options.queryHash)?.state.data;
    }
    /**
	* Returns the cached data of a query, or fetches it if there is none. With `revalidateIfStale`,
	* stale cached data is also refetched in the background.
	* @param options - The query options. If the query has no cached data yet, it is fetched with
	* these options.
	* @returns A promise that resolves to the cached data, or to the fetched data if nothing was
	* cached yet.
	* @deprecated Use queryClient.query({ ...options, staleTime: 'static' }) instead. This method will be removed in the next major version.
	*/ ensureQueryData(options) {
        const defaultedOptions = this.defaultQueryOptions(options);
        const query = this.#queryCache.build(this, defaultedOptions);
        const cachedData = query.state.data;
        if (cachedData === void 0) return this.fetchQuery(options);
        if (options.revalidateIfStale && query.isStaleByTime((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(defaultedOptions.staleTime, query))) this.prefetchQuery(defaultedOptions);
        return Promise.resolve(cachedData);
    }
    /**
	* Imperative (non-reactive) way to retrieve the cached data of multiple queries at once.
	* Only queries matching the given filters are returned; if none match, an empty array is
	* returned.
	*
	* Because the matched queries can hold data of different shapes (e.g. a broad filter can match
	* queries with unrelated data types), the `TQueryFnData` generic defaults to `unknown` rather
	* than being inferred. Passing a more specific type is a convenience for call sites that know
	* every matched query holds the same shape — it is not checked against the actual cache
	* contents.
	* @param filters - The filters that select which queries to read.
	* @returns An array of query key and data pairs. The data is `undefined` for a query with no cached data.
	* @see {@link QueryClient#getQueryData}
	* @example
	* ```ts
	* const data = queryClient.getQueriesData({ queryKey: ['posts'] })
	* ```
	*/ getQueriesData(filters) {
        return this.#queryCache.findAll(filters).map(({ queryKey, state })=>{
            return [
                queryKey,
                state.data
            ];
        });
    }
    /**
	* Synchronous way to immediately update a query's cached data. If the updater (or the value
	* passed) resolves to `undefined`, the cache is left untouched and no query is created;
	* otherwise, if the query does not exist yet, it will be created. To update multiple queries
	* at once by partially matching query keys, use {@link QueryClient#setQueriesData} instead.
	*
	* Updates must be performed immutably: do not mutate `oldData`, or data previously retrieved
	* via {@link QueryClient#getQueryData}, in place.
	* @param queryKey - The query key to set data for.
	* @param updater - Either the new data, or a function that receives the current data (which
	* may be `undefined`) and returns the new data.
	* @param options - Set `updatedAt` to override the timestamp the written data is recorded with.
	* @returns The data that was written, or `undefined` if the updater returned `undefined` — in that case
	* the write is skipped and the cache is left unchanged.
	* @example
	* ```ts
	* queryClient.setQueryData(['posts'], newPosts)
	*
	* // Or, using an updater function that receives the current data:
	* queryClient.setQueryData(['posts'], (oldPosts) => [...oldPosts, newPost])
	* ```
	*/ setQueryData(queryKey, updater, options) {
        const defaultedOptions = this.defaultQueryOptions({
            queryKey
        });
        const prevData = this.#queryCache.get(defaultedOptions.queryHash)?.state.data;
        const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["functionalUpdate"])(updater, prevData);
        if (data === void 0) return;
        return this.#queryCache.build(this, defaultedOptions).setData(data, {
            ...options,
            manual: true
        });
    }
    /**
	* Synchronous way to immediately update the cached data of multiple queries at once, using
	* filters or partial query key matching. Only queries that already exist and match the given
	* filters are updated; no new cache entries are created. Internally this calls
	* {@link QueryClient#setQueryData} for each matching query.
	* @param filters - The filters that select which existing queries to update.
	* @param updater - Either the new data, or a function that receives each matched query's current
	* data (which may be `undefined`) and returns the new data.
	* @param options - Set `updatedAt` to override the timestamp the written data is recorded with.
	* @returns One `[queryKey, data]` tuple per matched query, in the same shape and with the same
	* `undefined` case as {@link QueryClient#setQueryData}.
	* @example
	* ```ts
	* queryClient.setQueriesData({ queryKey: ['posts'] }, (oldPosts) =>
	*   oldPosts ? oldPosts.filter((post) => post.id !== deletedId) : oldPosts,
	* )
	* ```
	*/ setQueriesData(filters, updater, options) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>this.#queryCache.findAll(filters).map(({ queryKey })=>[
                    queryKey,
                    this.setQueryData(queryKey, updater, options)
                ]));
    }
    /**
	* Imperative (non-reactive) way to retrieve an existing query's state. If the query does not
	* exist, `undefined` is returned.
	* @param queryKey - The query key of the query to read.
	* @returns The query's state, or `undefined` if no query with this key exists.
	* @example
	* ```ts
	* const state = queryClient.getQueryState(['posts'])
	* console.log(state?.dataUpdatedAt)
	* ```
	*/ getQueryState(queryKey) {
        const options = this.defaultQueryOptions({
            queryKey
        });
        return this.#queryCache.get(options.queryHash)?.state;
    }
    /**
	* Removes queries from the cache that match the given filters. Unlike
	* {@link QueryClient#invalidateQueries} or {@link QueryClient#refetchQueries}, this removes
	* matching queries from the cache instead of refetching them. Without filters, every query in
	* the cache is removed.
	* @param filters - The filters that select which queries to remove. Without filters, every query
	* is removed.
	* @example
	* ```ts
	* queryClient.removeQueries({ queryKey: ['posts'], exact: true })
	* ```
	*/ removeQueries(filters) {
        const queryCache = this.#queryCache;
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            queryCache.findAll(filters).forEach((query)=>{
                queryCache.remove(query);
            });
        });
    }
    /**
	* Resets queries matching the given filters back to their initial state (e.g. any
	* `initialData`), notifying subscribers rather than removing them. Active queries among the
	* matched set are then refetched, and the returned promise resolves once that refetch settles.
	* @param filters - The filters that select which queries to reset. Without filters, every query
	* is reset.
	* @param options - Passed to the refetch of the active matched queries, e.g. `cancelRefetch` and
	* `throwOnError`.
	* @returns A promise that resolves once the refetch of the active matched queries settles.
	* @example
	* ```ts
	* await queryClient.resetQueries({ queryKey: ['posts'], exact: true })
	* ```
	*/ resetQueries(filters, options) {
        const queryCache = this.#queryCache;
        return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            const matched = queryCache.findAll(filters);
            const queriesToRefetch = new Set(matched);
            matched.forEach((query)=>{
                query.reset();
            });
            return this.refetchQueries({
                type: "active",
                predicate: (query)=>queriesToRefetch.has(query)
            }, options);
        });
    }
    /**
	* Cancels outgoing fetches for queries matching the given filters. Most useful when performing
	* optimistic updates, since any outgoing refetch that resolves afterwards would otherwise
	* overwrite the optimistic update. By default (`revert: true`), a cancelled query's data is
	* reverted to its state before the outgoing fetch started.
	*
	* The returned promise never rejects, even if individual cancellations fail.
	* @param filters - The filters that select which queries to cancel. Without filters, every query
	* is cancelled.
	* @param cancelOptions - Passed to each matched query's cancellation. `revert` defaults to
	* `true`.
	* @returns A promise that resolves once every cancellation has settled.
	* @example
	* ```ts
	* await queryClient.cancelQueries({ queryKey: ['posts'], exact: true })
	* ```
	*/ cancelQueries(filters, cancelOptions = {}) {
        const defaultedCancelOptions = {
            revert: true,
            ...cancelOptions
        };
        const promises = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>this.#queryCache.findAll(filters).map((query)=>query.cancel(defaultedCancelOptions)));
        return Promise.all(promises).then(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]).catch(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]);
    }
    /**
	* Marks queries matching the given filters as invalidated. Unlike
	* {@link QueryClient#removeQueries}, invalidated queries stay in the cache.
	*
	* Unless `filters.refetchType` is `'none'`, matching queries are then refetched via
	* {@link QueryClient#refetchQueries}, using `filters.refetchType` if set, otherwise
	* `filters.type`, otherwise `'active'`.
	* @param filters - The filters that select which queries to invalidate, plus `refetchType` to
	* control which of them to refetch afterwards. Without filters, every query is invalidated.
	* @param options - Passed to {@link QueryClient#refetchQueries}, e.g. `cancelRefetch` and
	* `throwOnError`.
	* @returns A promise that resolves once the refetch settles, or immediately if `refetchType` is
	* `'none'`.
	* @example
	* ```ts
	* await queryClient.invalidateQueries({ queryKey: ['posts'], refetchType: 'active' })
	* ```
	*/ invalidateQueries(filters, options = {}) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            this.#queryCache.findAll(filters).forEach((query)=>{
                query.invalidate();
            });
            if (filters?.refetchType === "none") return Promise.resolve();
            return this.refetchQueries({
                ...filters,
                type: filters?.refetchType ?? filters?.type ?? "active"
            }, options);
        });
    }
    /**
	* Refetches queries matching the given filters, regardless of whether they are stale. Without
	* filters, every query in the cache is refetched. Queries that are disabled, or static (only
	* have observers with a static `staleTime`), are never refetched.
	*
	* By default (`cancelRefetch: true`), a currently running fetch is cancelled before the new
	* one starts. The returned promise resolves once all matching queries have settled; it does
	* not reject on individual query failures unless `throwOnError` is set.
	* @param filters - The filters that select which queries to refetch. Without filters, every query
	* in the cache is included.
	* @param options - Set `cancelRefetch` to `false` to keep a running fetch instead of cancelling
	* it, and `throwOnError` to `true` to reject when a refetch fails.
	* @returns A promise that resolves once every matched query has settled.
	* @example
	* ```ts
	* // refetch all active queries partially matching a query key:
	* await queryClient.refetchQueries({ queryKey: ['posts'], type: 'active' })
	* ```
	*/ refetchQueries(filters, options = {}) {
        const fetchOptions = {
            ...options,
            cancelRefetch: options.cancelRefetch ?? true
        };
        const promises = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>this.#queryCache.findAll(filters).filter((query)=>!query.isDisabled() && !query.isStatic()).map((query)=>{
                let promise = query.fetch(void 0, fetchOptions);
                if (!fetchOptions.throwOnError) promise = promise.catch(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]);
                return query.state.fetchStatus === "paused" ? Promise.resolve() : promise;
            }));
        return Promise.all(promises).then(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]);
    }
    /**
	* Asynchronous method to fetch and cache a query, resolving with the data or throwing with
	* the error.
	*
	* If the query already exists in the cache and its data is not stale (per the given
	* `staleTime`), the cached data is returned without fetching. Otherwise, the query is fetched
	* and the promise resolves once the fetch settles. If a `select` function is provided, it is
	* applied to the data in both cases (cached or freshly fetched) before it is returned.
	*
	* Unlike a reactive observer, retries are disabled by default here (`retry: false`) unless
	* explicitly configured, since there is no component to catch a thrown error and retry through
	* re-render.
	*
	* The accepted options are `QueryObserverOptions` minus the fields that only make sense for a
	* reactive observer — `enabled`, `refetchInterval`, `refetchIntervalInBackground`,
	* `refetchOnWindowFocus`, `refetchOnReconnect`, `refetchOnMount`, `retryOnMount`,
	* `notifyOnChangeProps`, `throwOnError`, `suspense`, and `placeholderData` are not part of this
	* method's options.
	*
	* This method replaces the deprecated `fetchQuery`, and — combined with
	* `{ staleTime: 'static' }` — the deprecated `ensureQueryData`.
	* @param options - The query options, including the `queryKey` and the `queryFn` used if the
	* query needs to fetch.
	* @returns A promise that resolves to the data, or to the result of `select` if provided. It
	* rejects with the error from the fetch or from `select`.
	* @example
	* ```ts
	* try {
	*   const data = await queryClient.query({ queryKey, queryFn, staleTime: 10000 })
	* } catch (error) {
	*   console.log(error)
	* }
	* ```
	*/ async query(options) {
        const defaultedOptions = this.defaultQueryOptions(options);
        if (defaultedOptions.retry === void 0) defaultedOptions.retry = false;
        const query = this.#queryCache.build(this, defaultedOptions);
        const queryData = query.isStaleByTime((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(defaultedOptions.staleTime, query)) ? await query.fetch(defaultedOptions) : query.state.data;
        const select = defaultedOptions.select;
        if (select) return select(queryData);
        return queryData;
    }
    /**
	* Fetches and caches a query, or returns its cached data if it isn't stale. Unlike in observers,
	* the fetch isn't retried unless `retry` is set.
	* @param options - The query options, including the `queryKey` and the `queryFn` used if the
	* query needs to fetch.
	* @returns A promise that resolves to the cached or fetched data, or rejects with the fetch
	* error.
	* @deprecated Use queryClient.query(options) instead. This method will be removed in the next major version.
	*/ fetchQuery(options) {
        const defaultedOptions = this.defaultQueryOptions(options);
        if (defaultedOptions.retry === void 0) defaultedOptions.retry = false;
        const query = this.#queryCache.build(this, defaultedOptions);
        return query.isStaleByTime((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(defaultedOptions.staleTime, query)) ? query.fetch(defaultedOptions) : Promise.resolve(query.state.data);
    }
    /**
	* Fetches and caches a query like {@link QueryClient#fetchQuery}, but ignores the result and any
	* error.
	* @param options - The query options, including the `queryKey` and the `queryFn` used if the
	* query needs to fetch.
	* @returns A promise that resolves once the fetch settles. It never rejects.
	* @deprecated Use queryClient.query(options) instead. You can swallow errors with `.catch(noop)`. This method will be removed in the next major version.
	*/ prefetchQuery(options) {
        return this.fetchQuery(options).then(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]).catch(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]);
    }
    /**
	* Asynchronous method to fetch and cache an infinite query, resolving with an
	* {@link InfiniteData} object or throwing with the error.
	*
	* Behaves like {@link QueryClient#query}, accepting the same options (minus
	* `initialPageParam`), plus the required `initialPageParam`, and an optional `pages` /
	* `getNextPageParam` pair used to refetch a fixed number of pages from the start.
	*
	* This method replaces the deprecated `fetchInfiniteQuery`, and — combined with
	* `{ staleTime: 'static' }` — the deprecated `ensureInfiniteQueryData`.
	* @param options - The infinite query options, including the `queryKey`, the `queryFn`, and the
	* `initialPageParam`.
	* @returns A promise that resolves to the {@link InfiniteData}, or to the result of `select` if
	* provided. It rejects with the error from the fetch or from `select`.
	* @example
	* ```ts
	* try {
	*   const data = await queryClient.infiniteQuery({ queryKey, queryFn, initialPageParam: 0 })
	*   console.log(data.pages)
	* } catch (error) {
	*   console.log(error)
	* }
	* ```
	*/ infiniteQuery(options) {
        options._type = "infinite";
        return this.query(options);
    }
    /**
	* Fetches and caches an infinite query, or returns its cached data if it isn't stale.
	* @param options - The infinite query options, including the `queryKey`, the `queryFn`, and the
	* `initialPageParam`.
	* @returns A promise that resolves to the cached or fetched {@link InfiniteData}, or rejects with
	* the fetch error.
	* @deprecated Use queryClient.infiniteQuery(options) instead. This method will be removed in the next major version.
	*/ fetchInfiniteQuery(options) {
        options._type = "infinite";
        return this.fetchQuery(options);
    }
    /**
	* Fetches and caches an infinite query like {@link QueryClient#fetchInfiniteQuery}, but ignores
	* the result and any error.
	* @param options - The infinite query options, including the `queryKey`, the `queryFn`, and the
	* `initialPageParam`.
	* @returns A promise that resolves once the fetch settles. It never rejects.
	* @deprecated Use queryClient.infiniteQuery(options) instead. You can swallow errors with `.catch(noop)`. This method will be removed in the next major version.
	*/ prefetchInfiniteQuery(options) {
        return this.fetchInfiniteQuery(options).then(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]).catch(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]);
    }
    /**
	* Returns the cached data of an infinite query, or fetches it if there is none. With
	* `revalidateIfStale`, stale cached data is also refetched in the background.
	* @param options - The infinite query options. If the query has no cached data yet, it is fetched
	* with these options.
	* @returns A promise that resolves to the cached {@link InfiniteData}, or to the fetched data if
	* nothing was cached yet.
	* @deprecated Use queryClient.infiniteQuery({ ...options, staleTime: 'static' }) instead. This method will be removed in the next major version.
	*/ ensureInfiniteQueryData(options) {
        options._type = "infinite";
        return this.ensureQueryData(options);
    }
    /**
	* Resumes mutations that were paused because there was no network connection. Does nothing
	* (resolving immediately) if the client is currently offline.
	* @returns A promise that resolves once the resumed mutations have settled.
	* @example
	* ```ts
	* import { QueryClient } from '@tanstack/query-core'
	*
	* const queryClient = new QueryClient()
	* await queryClient.resumePausedMutations()
	* ```
	*/ resumePausedMutations() {
        if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$onlineManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onlineManager"].isOnline()) return this.#mutationCache.resumePausedMutations();
        return Promise.resolve();
    }
    /**
	* Returns the query cache this client is connected to.
	* @returns The {@link QueryCache} instance.
	* @example
	* ```ts
	* import { QueryClient } from '@tanstack/query-core'
	*
	* const queryClient = new QueryClient()
	* const queryCache = queryClient.getQueryCache()
	* const queries = queryCache.findAll({ queryKey: ['posts'] })
	* ```
	*/ getQueryCache() {
        return this.#queryCache;
    }
    /**
	* Returns the mutation cache this client is connected to.
	* @returns The {@link MutationCache} instance.
	* @example
	* ```ts
	* import { QueryClient } from '@tanstack/query-core'
	*
	* const queryClient = new QueryClient()
	* const mutationCache = queryClient.getMutationCache()
	* const mutations = mutationCache.findAll({ status: 'pending' })
	* ```
	*/ getMutationCache() {
        return this.#mutationCache;
    }
    /**
	* Returns the default options that were set when creating the client, or via
	* {@link QueryClient#setDefaultOptions}.
	* @returns The client's current default options.
	* @example
	* ```ts
	* import { QueryClient } from '@tanstack/query-core'
	*
	* const queryClient = new QueryClient()
	* const defaultOptions = queryClient.getDefaultOptions()
	* ```
	*/ getDefaultOptions() {
        return this.#defaultOptions;
    }
    /**
	* Dynamically sets the default options for this client, overwriting any previously defined
	* default options.
	* @param options - The new default options for queries and mutations.
	* @see {@link QueryClient#getDefaultOptions}
	* @example
	* ```ts
	* import { QueryClient } from '@tanstack/query-core'
	*
	* const queryClient = new QueryClient()
	* queryClient.setDefaultOptions({
	*   queries: {
	*     staleTime: Infinity,
	*   },
	* })
	* ```
	*/ setDefaultOptions(options) {
        this.#defaultOptions = options;
    }
    /**
	* Sets default options for queries whose query key partially matches the given `queryKey`.
	*
	* If several registered query defaults match a given query key, they are merged together in
	* registration order by {@link QueryClient#getQueryDefaults}, so register defaults from the
	* most generic key to the least generic one — more specific defaults should be registered
	* after more generic ones so they take precedence.
	* @param queryKey - The query key that query keys are partially matched against.
	* @param options - The default options applied to matching queries.
	* @example
	* ```ts
	* queryClient.setQueryDefaults(['posts'], { queryFn: fetchPosts })
	*
	* await queryClient.query({ queryKey: ['posts'] })
	* ```
	*/ setQueryDefaults(queryKey, options) {
        this.#queryDefaults.set((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hashKey"])(queryKey), {
            queryKey,
            defaultOptions: options
        });
    }
    /**
	* Returns the default options registered for queries whose query key partially matches the
	* given `queryKey`, via {@link QueryClient#setQueryDefaults}. If multiple registered defaults
	* match, they are merged together in registration order.
	* @param queryKey - The query key to look up registered defaults for.
	* @returns The merged default options of every registration that matches, or an empty object if
	* none match.
	* @example
	* ```ts
	* const defaultOptions = queryClient.getQueryDefaults(['posts'])
	* ```
	*/ getQueryDefaults(queryKey) {
        const defaults = [
            ...this.#queryDefaults.values()
        ];
        const result = {};
        defaults.forEach((queryDefault)=>{
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["partialMatchKey"])(queryKey, queryDefault.queryKey)) Object.assign(result, queryDefault.defaultOptions);
        });
        return result;
    }
    /**
	* Sets default options for mutations whose mutation key partially matches the given
	* `mutationKey`. As with {@link QueryClient#setQueryDefaults}, the order of registration
	* matters when several registered defaults match the same mutation key.
	* @param mutationKey - The mutation key that mutation keys are partially matched against.
	* @param options - The default options applied to matching mutations.
	* @see {@link QueryClient#getMutationDefaults}
	* @example
	* ```ts
	* queryClient.setMutationDefaults(['addPost'], { mutationFn: addPost })
	* ```
	*/ setMutationDefaults(mutationKey, options) {
        this.#mutationDefaults.set((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hashKey"])(mutationKey), {
            mutationKey,
            defaultOptions: options
        });
    }
    /**
	* Returns the default options registered for mutations whose mutation key partially matches
	* the given `mutationKey`, via {@link QueryClient#setMutationDefaults}. If multiple registered
	* defaults match, they are merged together in registration order.
	* @param mutationKey - The mutation key to look up registered defaults for.
	* @returns The merged default options of every registration that matches, or an empty object if
	* none match.
	* @example
	* ```ts
	* const defaultOptions = queryClient.getMutationDefaults(['addPost'])
	* ```
	*/ getMutationDefaults(mutationKey) {
        const defaults = [
            ...this.#mutationDefaults.values()
        ];
        const result = {};
        defaults.forEach((queryDefault)=>{
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["partialMatchKey"])(mutationKey, queryDefault.mutationKey)) Object.assign(result, queryDefault.defaultOptions);
        });
        return result;
    }
    /**
	* Called by framework adapters (e.g. inside `useQuery`) to resolve the options passed by the
	* caller into their final, defaulted form: merging the client's own `defaultOptions.queries`,
	* then `queryClient.setQueryDefaults` for the given `queryKey`, then the caller's options on
	* top. A no-op if the options are already defaulted (`_defaulted: true`).
	* @param options - The query options passed by the caller.
	* @returns The defaulted options, with `queryHash` and dependent defaults (e.g.
	* `refetchOnReconnect`) filled in.
	*/ defaultQueryOptions(options) {
        if (options._defaulted) return options;
        const defaultedOptions = {
            ...this.#defaultOptions.queries,
            ...this.getQueryDefaults(options.queryKey),
            ...options,
            _defaulted: true
        };
        if (!defaultedOptions.queryHash) defaultedOptions.queryHash = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hashQueryKeyByOptions"])(defaultedOptions.queryKey, defaultedOptions);
        if (defaultedOptions.refetchOnReconnect === void 0) defaultedOptions.refetchOnReconnect = defaultedOptions.networkMode !== "always";
        if (defaultedOptions.throwOnError === void 0) defaultedOptions.throwOnError = !!defaultedOptions.suspense;
        if (!defaultedOptions.networkMode && defaultedOptions.persister) defaultedOptions.networkMode = "offlineFirst";
        if (defaultedOptions.queryFn === __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["skipToken"]) defaultedOptions.enabled = false;
        return defaultedOptions;
    }
    /**
	* The mutation counterpart of {@link QueryClient#defaultQueryOptions}. Called by framework
	* adapters (e.g. inside `useMutation`) to merge the client's `defaultOptions.mutations`, then
	* `queryClient.setMutationDefaults` for the given `mutationKey`, then the caller's options on
	* top. A no-op if the options are already defaulted (`_defaulted: true`).
	* @param options - The mutation options passed by the caller.
	* @returns The defaulted options.
	*/ defaultMutationOptions(options) {
        if (options?._defaulted) return options;
        return {
            ...this.#defaultOptions.mutations,
            ...options?.mutationKey && this.getMutationDefaults(options.mutationKey),
            ...options,
            _defaulted: true
        };
    }
    /**
	* Clears both the query cache and the mutation cache this client is connected to.
	* @example
	* ```ts
	* import { QueryClient } from '@tanstack/query-core'
	*
	* const queryClient = new QueryClient()
	* queryClient.clear()
	* ```
	*/ clear() {
        this.#queryCache.clear();
        this.#mutationCache.clear();
    }
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/queryObserver.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QueryObserver",
    ()=>QueryObserver
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/timeoutManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$environmentManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/environmentManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$subscribable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/subscribable.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$focusManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/focusManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/notifyManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$query$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/query.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
//#region src/queryObserver.ts
/**
* A `QueryObserver` watches a single query in the `QueryCache` and computes a
* `QueryObserverResult` from its state, recomputing and notifying subscribers
* whenever the underlying query (or the observer's options) changes. It is
* the primitive that framework adapters (e.g. `useQuery`) build their hooks
* on top of, but it can also be used directly to observe and switch between
* queries outside of any framework.
* @example
* ```ts
* const observer = new QueryObserver(queryClient, {
*   queryKey: ['posts'],
*   queryFn: fetchPosts,
* })
*
* const unsubscribe = observer.subscribe((result) => {
*   console.log(result.data)
* })
* ```
*/ var QueryObserver = class extends __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$subscribable$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Subscribable"] {
    #client;
    #currentQuery = void 0;
    #currentQueryInitialState = void 0;
    #currentResult = void 0;
    #currentResultState;
    #currentResultOptions;
    #selectError;
    #selectFn;
    #selectResult;
    #lastQueryWithDefinedData;
    #staleTimeoutId;
    #refetchIntervalId;
    #currentRefetchInterval;
    #trackedProps = /* @__PURE__ */ new Set();
    constructor(client, options){
        super();
        this.options = options;
        this.#client = client;
        this.#selectError = null;
        this.bindMethods();
        this.setOptions(options);
    }
    /**
	* Binds the methods of the result (`refetch`) to the observer, so they keep working when destructured
	* from it. Subclasses override it to bind their own result methods as well.
	*/ bindMethods() {
        this.refetch = this.refetch.bind(this);
    }
    onSubscribe() {
        if (this.listeners.size === 1) {
            this.#currentQuery.addObserver(this);
            if (shouldFetchOnMount(this.#currentQuery, this.options)) this.#executeFetch();
            else this.updateResult();
            this.#updateTimers();
        }
    }
    onUnsubscribe() {
        if (!this.hasListeners()) this.destroy();
    }
    /**
	* Returns whether the observed query is currently stale and configured
	* (via the `refetchOnReconnect` option) to refetch when the network
	* reconnects.
	* @returns `true` if the observer should refetch the query on reconnect.
	*/ shouldFetchOnReconnect() {
        return shouldFetchOn(this.#currentQuery, this.options, this.options.refetchOnReconnect);
    }
    /**
	* Returns whether the observed query is currently stale and configured
	* (via the `refetchOnWindowFocus` option) to refetch when the window
	* regains focus.
	* @returns `true` if the observer should refetch the query on window focus.
	*/ shouldFetchOnWindowFocus() {
        return shouldFetchOn(this.#currentQuery, this.options, this.options.refetchOnWindowFocus);
    }
    /**
	* Stops observing the current query: clears all listeners, cancels the
	* stale and refetch-interval timers, and removes this observer from the
	* query it was observing.
	*/ destroy() {
        this.listeners = /* @__PURE__ */ new Set();
        this.#clearStaleTimeout();
        this.#clearRefetchInterval();
        this.#currentQuery.removeObserver(this);
    }
    /**
	* Updates the observer's options. This will re-resolve the query being
	* observed (switching to a different query if the `queryKey` changed),
	* trigger a fetch if the new options require one and the observer has
	* subscribers, recompute the current result, and reschedule the stale and
	* refetch-interval timers as needed.
	* @param options - The new observer options. They are defaulted with {@link
	* QueryClient#defaultQueryOptions} before being applied.
	* @throws {Error} If `enabled` is neither a boolean nor a function.
	* @example
	* ```ts
	* observer.setOptions({ queryKey: ['posts', 1], queryFn: () => fetchPost(1) })
	* // later: switch to a different query, reusing the same observer
	* observer.setOptions({ queryKey: ['posts', 2], queryFn: () => fetchPost(2) })
	* ```
	*/ setOptions(options) {
        const prevOptions = this.options;
        const prevQuery = this.#currentQuery;
        this.options = this.#client.defaultQueryOptions(options);
        if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(this.options.enabled, this.#currentQuery) !== "boolean") throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
        this.#updateQuery();
        this.#currentQuery.setOptions(this.options);
        if (prevOptions._defaulted && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shallowEqualObjects"])(this.options, prevOptions)) this.#client.getQueryCache().notify({
            type: "observerOptionsUpdated",
            query: this.#currentQuery,
            observer: this
        });
        const mounted = this.hasListeners();
        if (mounted && shouldFetchOptionally(this.#currentQuery, prevQuery, this.options, prevOptions)) this.#executeFetch();
        this.updateResult();
        if (mounted && (this.#currentQuery !== prevQuery || (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(this.options.enabled, this.#currentQuery) !== (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(prevOptions.enabled, this.#currentQuery) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(this.options.staleTime, this.#currentQuery) !== (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(prevOptions.staleTime, this.#currentQuery))) this.#updateStaleTimeout();
        const nextRefetchInterval = this.#computeRefetchInterval();
        if (mounted && (this.#currentQuery !== prevQuery || (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(this.options.enabled, this.#currentQuery) !== (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(prevOptions.enabled, this.#currentQuery) || nextRefetchInterval !== this.#currentRefetchInterval)) this.#updateRefetchInterval(nextRefetchInterval);
    }
    /**
	* Computes the result the observer would produce for the given (already-defaulted) options
	* right now, building the underlying `Query` if it doesn't exist yet, without waiting for a
	* subscription callback. Called by framework adapters on every render (e.g. `useQuery`) so the
	* returned value is available synchronously, ahead of `setOptions` triggering an actual fetch.
	* @param options - The defaulted observer options to compute the result for.
	* @returns The result for the given options.
	*/ getOptimisticResult(options) {
        const query = this.#client.getQueryCache().build(this.#client, options);
        const result = this.createResult(query, options);
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shallowEqualObjects"])(this.getCurrentResult(), result)) {
            this.#currentResult = result;
            this.#currentResultOptions = this.options;
            this.#currentResultState = this.#currentQuery.state;
        }
        return result;
    }
    /**
	* Returns the most recently computed `QueryObserverResult` for the
	* observed query. This is a point-in-time read; to be notified of updates
	* as they happen, subscribe to the observer instead (its inherited
	* `subscribe` method).
	* @returns The observer's latest result.
	* @example
	* ```ts
	* const result = observer.getCurrentResult()
	* console.log(result.status, result.data)
	* ```
	*/ getCurrentResult() {
        return this.#currentResult;
    }
    /**
	* Wraps a `QueryObserverResult` in a `Proxy` that records which properties are read, via
	* {@link QueryObserver#trackProp} (and an optional `onPropTracked` callback). Used by framework
	* adapters when `notifyOnChangeProps` is not set, to implement its default "only re-render on
	* properties you actually read" behavior.
	* @param result - The result to wrap.
	* @param onPropTracked - Called with the name of each property that is read.
	* @returns A proxy of `result` that tracks property reads.
	*/ trackResult(result, onPropTracked) {
        return new Proxy(result, {
            get: (target, key)=>{
                this.trackProp(key);
                onPropTracked?.(key);
                return Reflect.get(target, key);
            }
        });
    }
    /**
	* Records that the given `QueryObserverResult` property was read, so a subsequent update only
	* notifies this observer if a tracked property actually changed. Normally called indirectly via
	* {@link QueryObserver#trackResult}'s proxy; exposed directly for adapters that track property
	* access themselves (e.g. through their own reactivity system) instead of via the proxy.
	* @param key - The name of the property that was read.
	*/ trackProp(key) {
        this.#trackedProps.add(key);
    }
    /**
	* Returns the `Query` instance this observer is currently observing.
	* @returns The observed query.
	*/ getCurrentQuery() {
        return this.#currentQuery;
    }
    /**
	* Refetches the observed query and returns a promise that resolves with
	* the resulting `QueryObserverResult`.
	* @param options - Set `cancelRefetch` to `false` to keep a running fetch instead of cancelling
	* it, and `throwOnError` to `true` to reject when the refetch fails.
	* @returns A promise that resolves with the result after the refetch.
	* @example
	* ```ts
	* const result = await observer.refetch({ cancelRefetch: false })
	* console.log(result.data)
	* ```
	*/ refetch({ ...options } = {}) {
        return this.fetch({
            ...options
        });
    }
    /**
	* Fetches a query defined by the given options without affecting this
	* observer's own tracked query or result, and returns a promise that
	* resolves with the `QueryObserverResult` for that fetch. This is useful
	* for prefetching data that another observer (e.g. a query about to be
	* navigated to) will need, ahead of time.
	* @param options - The observer options of the query to fetch.
	* @returns A promise that resolves with the result for the fetched query.
	* @example
	* ```ts
	* const result = await observer.fetchOptimistic({
	*   queryKey: ['posts', 2],
	*   queryFn: () => fetchPost(2),
	* })
	* console.log(result.data)
	* ```
	*/ fetchOptimistic(options) {
        const defaultedOptions = this.#client.defaultQueryOptions(options);
        const query = this.#client.getQueryCache().build(this.#client, defaultedOptions);
        let unsubscribe = ()=>{};
        let resolveEarly;
        const cachePromise = new Promise((resolve)=>{
            resolveEarly = resolve;
            unsubscribe = this.#client.getQueryCache().subscribe((event)=>{
                if (event.type === "updated" && event.query.queryHash === query.queryHash && query.state.data !== void 0) {
                    unsubscribe();
                    resolve(this.createResult(query, defaultedOptions));
                }
            });
        });
        return Promise.race([
            query.fetch(defaultedOptions).then(()=>{
                const result = this.createResult(query, defaultedOptions);
                resolveEarly?.(result);
                return result;
            }).finally(()=>{
                unsubscribe();
            }),
            cachePromise
        ]);
    }
    /**
	* Fetches the observed query and updates the result once the fetch settles. Used by `refetch` and,
	* in `InfiniteQueryObserver`, to fetch more pages.
	* @param fetchOptions - Options for this fetch. `cancelRefetch` defaults to `true`.
	* @returns A promise that resolves with the updated result.
	*/ fetch(fetchOptions) {
        return this.#executeFetch({
            ...fetchOptions,
            cancelRefetch: fetchOptions.cancelRefetch ?? true
        }).then(()=>{
            this.updateResult();
            return this.#currentResult;
        });
    }
    #executeFetch(fetchOptions) {
        this.#updateQuery();
        let promise = this.#currentQuery.fetch(this.options, fetchOptions);
        if (!fetchOptions?.throwOnError) promise = promise.catch(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]);
        return promise;
    }
    #shouldScheduleTimer(timeout) {
        return !(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$environmentManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isServer"])() && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(this.options.enabled, this.#currentQuery) !== false && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidTimeout"])(timeout);
    }
    #updateStaleTimeout() {
        this.#clearStaleTimeout();
        const staleTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(this.options.staleTime, this.#currentQuery);
        if (this.#currentResult.isStale || !this.#shouldScheduleTimer(staleTime)) return;
        const timeout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timeUntilStale"])(this.#currentResult.dataUpdatedAt, staleTime) + 1;
        this.#staleTimeoutId = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timeoutManager"].setTimeout(()=>{
            if (!this.#currentResult.isStale) this.updateResult();
        }, timeout);
    }
    #computeRefetchInterval() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(this.options.refetchInterval, this.#currentQuery) ?? false;
    }
    #updateRefetchInterval(nextInterval) {
        this.#clearRefetchInterval();
        this.#currentRefetchInterval = nextInterval;
        if (this.#currentRefetchInterval === 0 || !this.#shouldScheduleTimer(this.#currentRefetchInterval)) return;
        this.#refetchIntervalId = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timeoutManager"].setInterval(()=>{
            if (this.options.refetchIntervalInBackground || __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$focusManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["focusManager"].isFocused()) this.#executeFetch();
        }, this.#currentRefetchInterval);
    }
    #updateTimers() {
        this.#updateStaleTimeout();
        this.#updateRefetchInterval(this.#computeRefetchInterval());
    }
    #clearStaleTimeout() {
        if (this.#staleTimeoutId !== void 0) {
            __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timeoutManager"].clearTimeout(this.#staleTimeoutId);
            this.#staleTimeoutId = void 0;
        }
    }
    #clearRefetchInterval() {
        if (this.#refetchIntervalId !== void 0) {
            __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timeoutManager"].clearInterval(this.#refetchIntervalId);
            this.#refetchIntervalId = void 0;
        }
    }
    /**
	* Computes the result for a query and options from the query's state, applying `select`,
	* `placeholderData`, and the derived flags. Subclasses override it to add their own fields.
	* @param query - The query to compute the result for.
	* @param options - The observer options to compute the result with.
	* @returns The computed result.
	*/ createResult(query, options) {
        const prevQuery = this.#currentQuery;
        const prevOptions = this.options;
        const prevResult = this.#currentResult;
        const prevResultState = this.#currentResultState;
        const prevResultOptions = this.#currentResultOptions;
        const queryInitialState = query !== prevQuery ? query.state : this.#currentQueryInitialState;
        const { state } = query;
        let newState = {
            ...state
        };
        let isPlaceholderData = false;
        let data;
        if (options._optimisticResults) {
            const mounted = this.hasListeners();
            const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
            const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
            if (fetchOnMount || fetchOptionally) newState = {
                ...newState,
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$query$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchState"])(state.data, query.options)
            };
            if (options._optimisticResults === "isRestoring") newState.fetchStatus = "idle";
        }
        let { error, errorUpdatedAt, status } = newState;
        data = newState.data;
        let skipSelect = false;
        if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
            let placeholderData;
            if (prevResult?.isPlaceholderData && options.placeholderData === prevResultOptions?.placeholderData) {
                placeholderData = prevResult.data;
                skipSelect = true;
            } else placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(this.#lastQueryWithDefinedData?.state.data, this.#lastQueryWithDefinedData) : options.placeholderData;
            if (placeholderData !== void 0) {
                status = "success";
                data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceData"])(prevResult?.data, placeholderData, options);
                isPlaceholderData = true;
            }
        }
        if (options.select && data !== void 0 && !skipSelect) {
            if (prevResult && data === prevResultState?.data && options.select === this.#selectFn) data = this.#selectResult;
            else try {
                this.#selectFn = options.select;
                data = options.select(data);
                data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceData"])(prevResult?.data, data, options);
                this.#selectResult = data;
                this.#selectError = null;
            } catch (selectError) {
                this.#selectError = selectError;
            }
        } else if (data === void 0) this.#selectError = null;
        if (this.#selectError) {
            error = this.#selectError;
            data = this.#selectResult;
            errorUpdatedAt = Date.now();
            status = "error";
            isPlaceholderData = false;
        }
        const isFetching = newState.fetchStatus === "fetching";
        const isPending = status === "pending";
        const isError = status === "error";
        const isLoading = isPending && isFetching;
        const hasData = data !== void 0;
        return {
            status,
            fetchStatus: newState.fetchStatus,
            isPending,
            isSuccess: status === "success",
            isError,
            isInitialLoading: isLoading,
            isLoading,
            data,
            dataUpdatedAt: newState.dataUpdatedAt,
            error,
            errorUpdatedAt,
            failureCount: newState.fetchFailureCount,
            failureReason: newState.fetchFailureReason,
            errorUpdateCount: newState.errorUpdateCount,
            isFetched: query.isFetched(),
            isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
            isFetching,
            isRefetching: isFetching && !isPending,
            isLoadingError: isError && !hasData,
            isPaused: newState.fetchStatus === "paused",
            isPlaceholderData,
            isRefetchError: isError && hasData,
            isStale: isStale(query, options),
            refetch: this.refetch,
            isEnabled: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(options.enabled, query) !== false
        };
    }
    /**
	* Recomputes and stores the current result from the current query/options, notifying listeners
	* if it changed. Framework adapters call this right after subscribing to make sure no query
	* update was missed in the gap between creating the observer and subscribing to it.
	*/ updateResult() {
        const prevResult = this.#currentResult;
        const nextResult = this.createResult(this.#currentQuery, this.options);
        this.#currentResultState = this.#currentQuery.state;
        this.#currentResultOptions = this.options;
        if (this.#currentResultState.data !== void 0) this.#lastQueryWithDefinedData = this.#currentQuery;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shallowEqualObjects"])(nextResult, prevResult)) return;
        this.#currentResult = nextResult;
        const shouldNotifyListeners = ()=>{
            if (!prevResult) return true;
            const { notifyOnChangeProps } = this.options;
            const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
            if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !this.#trackedProps.size) return true;
            const includedProps = new Set(notifyOnChangePropsValue ?? this.#trackedProps);
            if (this.options.throwOnError) includedProps.add("error");
            return Object.keys(this.#currentResult).some((key)=>{
                const typedKey = key;
                return this.#currentResult[typedKey] !== prevResult[typedKey] && includedProps.has(typedKey);
            });
        };
        const notifyListeners = shouldNotifyListeners();
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batch(()=>{
            if (notifyListeners) this.listeners.forEach((listener)=>{
                listener(this.#currentResult);
            });
            this.#client.getQueryCache().notify({
                query: this.#currentQuery,
                type: "observerResultsUpdated"
            });
        });
    }
    #updateQuery() {
        const query = this.#client.getQueryCache().build(this.#client, this.options);
        if (query === this.#currentQuery) return;
        const prevQuery = this.#currentQuery;
        this.#currentQuery = query;
        this.#currentQueryInitialState = query.state;
        if (this.hasListeners()) {
            prevQuery?.removeObserver(this);
            query.addObserver(this);
        }
    }
    /**
	* Updates the observer's result when the observed query changes, and reschedules its timers if it
	* has listeners.
	* @internal
	*/ onQueryUpdate() {
        this.updateResult();
        if (this.hasListeners()) this.#updateTimers();
    }
};
/**
* Checks whether a query has no data yet and should do its initial load when an observer mounts.
* @param query - The query to check.
* @param options - The observer options.
* @returns `true` if the query is enabled, has no data, and isn't in an error state with
* `retryOnMount: false`.
*/ function shouldLoadOnMount(query, options) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(options.retryOnMount, query) === false);
}
/**
* Checks whether a query should fetch when an observer mounts: either for its initial load, or
* because it has data and `refetchOnMount` asks for a refetch.
* @param query - The query to check.
* @param options - The observer options.
* @returns `true` if the query should fetch on mount.
*/ function shouldFetchOnMount(query, options) {
    return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
/**
* Checks whether a query should fetch for a `refetchOnMount`, `refetchOnWindowFocus`, or
* `refetchOnReconnect` option.
* @param query - The query to check.
* @param options - The observer options.
* @param field - The value of the option to check.
* @returns `true` if the query is enabled, not static, and the option is `'always'`, or is not
* `false` and the query is stale.
*/ function shouldFetchOn(query, options, field) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(options.enabled, query) !== false && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(options.staleTime, query) !== "static") {
        const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(field, query);
        return value === "always" || value !== false && isStale(query, options);
    }
    return false;
}
/**
* Checks whether a query should fetch after the observer's options change.
* @param query - The query observed with the new options.
* @param prevQuery - The query observed with the previous options.
* @param options - The new observer options.
* @param prevOptions - The previous observer options.
* @returns `true` if the query changed or was disabled before, it isn't a suspense query in an
* error state, and it is stale.
*/ function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
    return (query !== prevQuery || (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
/**
* Checks whether a query is stale for the given observer options.
* @param query - The query to check.
* @param options - The observer options, whose `enabled` and `staleTime` are used.
* @returns `true` if the query is enabled and its data is stale for `staleTime`.
*/ function isStale(query, options) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(options.enabled, query) !== false && query.isStaleByTime((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveQueryValue"])(options.staleTime, query));
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/removable.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Removable",
    ()=>Removable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/timeoutManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$environmentManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/environmentManager.js [app-client] (ecmascript)");
;
;
;
//#region src/removable.ts
/**
* The base class for cache entries that are garbage collected once nothing is using them —
* `Query` and `Mutation` both extend it. `gcTime` controls how long an unused entry is kept.
*/ var Removable = class {
    #gcTimeout;
    /**
	* Clears the pending garbage collection timeout, so the entry is no longer scheduled for removal.
	* A subclass may override this to release what it holds on to as well — `Query` also cancels any
	* in-flight fetch.
	*/ destroy() {
        this.clearGcTimeout();
    }
    /**
	* Schedules the entry to be removed from its cache after `gcTime`, replacing any timeout scheduled
	* before. Nothing is scheduled if `gcTime` is `Infinity`.
	*/ scheduleGc() {
        this.clearGcTimeout();
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidTimeout"])(this.gcTime)) this.#gcTimeout = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timeoutManager"].setTimeout(()=>{
            this.optionalRemove();
        }, this.gcTime);
    }
    /**
	* Updates `gcTime`, keeping the longest one seen so far. Without a value, it defaults to 5 minutes
	* on the client and `Infinity` on the server.
	* @param newGcTime - The `gcTime` from the latest options, if any.
	*/ updateGcTime(newGcTime) {
        this.gcTime = Math.max(this.gcTime || 0, newGcTime ?? ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$environmentManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isServer"])() ? Infinity : 3e5));
    }
    /**
	* Cancels the scheduled removal, if there is one.
	*/ clearGcTimeout() {
        if (this.#gcTimeout !== void 0) {
            __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timeoutManager"].clearTimeout(this.#gcTimeout);
            this.#gcTimeout = void 0;
        }
    }
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/retryer.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CancelledError",
    ()=>CancelledError,
    "canFetch",
    ()=>canFetch,
    "createRetryer",
    ()=>createRetryer,
    "isCancelledError",
    ()=>isCancelledError
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$environmentManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/environmentManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$focusManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/focusManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$onlineManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/onlineManager.js [app-client] (ecmascript)");
;
;
;
;
//#region src/retryer.ts
/**
* The default `retryDelay`: doubles with every failure, starting at 1 second, up to 30 seconds.
* @param failureCount - The number of failures so far.
* @returns The delay before the next retry, in milliseconds.
*/ function defaultRetryDelay(failureCount) {
    return Math.min(1e3 * 2 ** failureCount, 3e4);
}
/**
* Checks whether a fetch can run for the given network mode.
* @param networkMode - The `networkMode` option. Defaults to `'online'`.
* @returns `true` if the network mode is not `'online'`, or if it is and the client is online.
*/ function canFetch(networkMode) {
    return (networkMode ?? "online") === "online" ? __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$onlineManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onlineManager"].isOnline() : true;
}
/**
* The error thrown by a `Retryer` (and surfaced to `query.promise`/`mutation`) when a fetch is cancelled, e.g. via
* `query.cancel()`. `revert`, if `true`, tells the caller to restore the state the query was in before the fetch
* started instead of surfacing the error. `silent`, if `true`, tells the caller to suppress this error and instead
* resolve with the promise of the fetch that triggered the cancellation.
* @example
* ```ts
* query.cancel()
*
* try {
*   await query.promise
* } catch (error) {
*   if (error instanceof CancelledError) {
*     // the fetch was cancelled, e.g. via `query.cancel()`
*   }
* }
* ```
*/ var CancelledError = class extends Error {
    constructor(options){
        super("CancelledError");
        this.revert = options?.revert;
        this.silent = options?.silent;
    }
};
/**
* Checks whether a value is a `CancelledError`.
* @param value - The value to check.
* @returns `true` if `value` is a `CancelledError`.
* @deprecated Use instanceof `CancelledError` instead.
*/ function isCancelledError(value) {
    return value instanceof CancelledError;
}
/**
* Creates a retryer, which runs a function and retries it on failure according to the `retry` and
* `retryDelay` options. It pauses while the network mode doesn't allow fetching or `canRun` returns
* `false`, and can be cancelled. Queries and mutations use it to run their `queryFn` and
* `mutationFn`.
* @param config - The function to run, the retry options, and the callbacks for failures, pausing,
* continuing, and cancellation.
* @returns The retryer, whose `promise` settles with the result of the function.
*/ function createRetryer(config) {
    let isRetryCancelled = false;
    let failureCount = 0;
    let continueFn;
    let status = "pending";
    let promiseResolve;
    let promiseReject;
    const promise = new Promise((resolve, reject)=>{
        promiseResolve = resolve;
        promiseReject = reject;
    });
    promise.catch(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"]);
    const isResolved = ()=>status !== "pending";
    const cancel = (cancelOptions)=>{
        if (!isResolved()) {
            const error = new CancelledError(cancelOptions);
            reject(error);
            config.onCancel?.(error);
        }
    };
    const cancelRetry = ()=>{
        isRetryCancelled = true;
    };
    const continueRetry = ()=>{
        isRetryCancelled = false;
    };
    const canContinue = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$focusManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["focusManager"].isFocused() && (config.networkMode === "always" || __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$onlineManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onlineManager"].isOnline()) && config.canRun();
    const canStart = ()=>canFetch(config.networkMode) && config.canRun();
    const resolve = (value)=>{
        if (!isResolved()) {
            continueFn?.();
            status = "resolved";
            promiseResolve(value);
        }
    };
    const reject = (value)=>{
        if (!isResolved()) {
            continueFn?.();
            status = "rejected";
            promiseReject(value);
        }
    };
    const pause = (canResume)=>{
        return new Promise((continueResolve)=>{
            continueFn = (value)=>{
                if (isResolved() || canResume()) continueResolve(value);
            };
            config.onPause?.();
        }).then(()=>{
            continueFn = void 0;
            if (!isResolved()) config.onContinue?.();
        });
    };
    const run = ()=>{
        if (isResolved()) return;
        let promiseOrValue;
        const initialPromise = failureCount === 0 ? config.initialPromise : void 0;
        try {
            promiseOrValue = initialPromise ?? config.fn();
        } catch (error) {
            promiseOrValue = Promise.reject(error);
        }
        Promise.resolve(promiseOrValue).then(resolve).catch((error)=>{
            if (isResolved()) return;
            const retry = config.retry ?? ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$environmentManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isServer"])() ? 0 : 3);
            const retryDelay = config.retryDelay ?? defaultRetryDelay;
            const delay = typeof retryDelay === "function" ? retryDelay(failureCount, error) : retryDelay;
            const shouldRetry = retry === true || typeof retry === "number" && failureCount < retry || typeof retry === "function" && retry(failureCount, error);
            if (isRetryCancelled || !shouldRetry) {
                reject(error);
                return;
            }
            failureCount++;
            config.onFail?.(failureCount, error);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sleep"])(delay).then(()=>{
                return canContinue() ? void 0 : pause(canContinue);
            }).then(()=>{
                if (isRetryCancelled) reject(error);
                else run();
            });
        });
    };
    return {
        promise,
        status: ()=>status,
        cancel,
        continue: ()=>{
            continueFn?.();
            return promise;
        },
        cancelRetry,
        continueRetry,
        canStart,
        start: ()=>{
            if (canStart()) run();
            else pause(canStart).then(run);
            return promise;
        }
    };
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/subscribable.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Subscribable",
    ()=>Subscribable
]);
//#region src/subscribable.ts
/**
* The base class behind everything in Query that you can subscribe to: `QueryCache`, `MutationCache`,
* the observers, and the `FocusManager`/`OnlineManager` behind `focusManager` and `onlineManager`.
* Subclasses decide what a listener receives and when it is called.
*/ var Subscribable = class {
    constructor(){
        this.listeners = /* @__PURE__ */ new Set();
        this.subscribe = this.subscribe.bind(this);
    }
    /**
	* Registers a listener to be called on every update this object notifies about. Returns a function
	* that removes the listener again — call it to stop listening. The base class never drops a listener
	* on its own, though some subclasses clear all of theirs in `destroy()`.
	* @param listener - Called on each update, with whatever the subclass passes to its subscribers.
	* @returns A function that removes the listener.
	* @example
	* ```ts
	* const unsubscribe = subscribable.subscribe(() => {
	*   // react to the update
	* })
	*
	* unsubscribe()
	* ```
	*/ subscribe(listener) {
        this.listeners.add(listener);
        this.onSubscribe();
        return ()=>{
            this.listeners.delete(listener);
            this.onUnsubscribe();
        };
    }
    /**
	* Returns `true` while at least one listener is registered, `false` once they have all unsubscribed.
	* @returns `true` if at least one listener is registered.
	*/ hasListeners() {
        return this.listeners.size > 0;
    }
    /**
	* Called after a listener is added. Does nothing here; subclasses override it, e.g. to start
	* tracking what they observe once the first listener subscribes.
	*/ onSubscribe() {}
    /**
	* Called after a listener is removed. Does nothing here; subclasses override it, e.g. to clean up
	* once the last listener unsubscribes.
	*/ onUnsubscribe() {}
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/timeoutManager.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TimeoutManager",
    ()=>TimeoutManager,
    "defaultTimeoutProvider",
    ()=>defaultTimeoutProvider,
    "systemSetTimeoutZero",
    ()=>systemSetTimeoutZero,
    "timeoutManager",
    ()=>timeoutManager
]);
//#region src/timeoutManager.ts
const defaultTimeoutProvider = {
    setTimeout: (callback, delay)=>setTimeout(callback, delay),
    clearTimeout: (timeoutId)=>clearTimeout(timeoutId),
    setInterval: (callback, delay)=>setInterval(callback, delay),
    clearInterval: (intervalId)=>clearInterval(intervalId)
};
/**
* Allows customization of how timeouts are created.
*
* `@tanstack/query-core` makes liberal use of timeouts to implement `staleTime`
* and `gcTime`. The default TimeoutManager provider uses the platform's global
* `setTimeout` implementation, which is known to have scalability issues with
* thousands of timeouts on the event loop.
*
* If you hit this limitation, consider providing a custom TimeoutProvider that
* coalesces timeouts.
*/ var TimeoutManager = class {
    #provider = defaultTimeoutProvider;
    #providerCalled = false;
    /**
	* `setTimeoutProvider` can be used to set a custom implementation of the
	* `setTimeout`, `clearTimeout`, `setInterval`, `clearInterval` functions,
	* called a `TimeoutProvider`.
	*
	* This may be useful if you notice event loop performance issues with
	* thousands of queries. A custom TimeoutProvider could also support timer
	* delays longer than the global `setTimeout` maximum delay value of about
	* 24 days.
	*
	* It is important to call `setTimeoutProvider` before creating a
	* QueryClient or queries, so that the same provider is used consistently
	* for all timers in the application, since different TimeoutProviders
	* cannot cancel each others' timers.
	* @param provider - The `TimeoutProvider` to use for all timers from now on.
	* @example
	* ```ts
	* import { timeoutManager, QueryClient } from '@tanstack/query-core'
	* import { CustomTimeoutProvider } from './CustomTimeoutProvider'
	*
	* timeoutManager.setTimeoutProvider(new CustomTimeoutProvider())
	*
	* export const queryClient = new QueryClient()
	* ```
	*/ setTimeoutProvider(provider) {
        if ("TURBOPACK compile-time truthy", 1) {
            if (this.#providerCalled && provider !== this.#provider) console.error(`[timeoutManager]: Switching provider after calls to previous provider might result in unexpected behavior.`, {
                previous: this.#provider,
                provider
            });
        }
        this.#provider = provider;
        if (("TURBOPACK compile-time value", "development") !== "production") this.#providerCalled = false;
    }
    /**
	* `setTimeout` schedules a callback to run after approximately `delay`
	* milliseconds, like the global `setTimeout` function. The callback can be
	* canceled with `clearTimeout`.
	*
	* It returns a timer ID, which may be a number or an object that can be
	* coerced to a number via `Symbol.toPrimitive`.
	* @param callback - The function to call when the timeout elapses.
	* @param delay - The time to wait before calling `callback`, in milliseconds.
	* @returns The timer ID, to pass to {@link TimeoutManager#clearTimeout}.
	* @example
	* ```ts
	* import { timeoutManager } from '@tanstack/query-core'
	*
	* const timeoutId = timeoutManager.setTimeout(
	*   () => console.log('ran at:', new Date()),
	*   1000,
	* )
	*
	* const timeoutIdNumber: number = Number(timeoutId)
	* ```
	*/ setTimeout(callback, delay) {
        if (("TURBOPACK compile-time value", "development") !== "production") this.#providerCalled = true;
        return this.#provider.setTimeout(callback, delay);
    }
    /**
	* `clearTimeout` cancels a timeout callback scheduled with `setTimeout`,
	* like the global `clearTimeout` function. It should be called with a
	* timer ID returned by `setTimeout`.
	* @param timeoutId - The timer ID returned by `setTimeout`, or `undefined`.
	* @example
	* ```ts
	* import { timeoutManager } from '@tanstack/query-core'
	*
	* const timeoutId = timeoutManager.setTimeout(
	*   () => console.log('ran at:', new Date()),
	*   1000,
	* )
	*
	* timeoutManager.clearTimeout(timeoutId)
	* ```
	*/ clearTimeout(timeoutId) {
        this.#provider.clearTimeout(timeoutId);
    }
    /**
	* `setInterval` schedules a callback to be called approximately every
	* `delay` milliseconds, like the global `setInterval` function.
	*
	* Like `setTimeout`, it returns a timer ID, which may be a number or an
	* object that can be coerced to a number via `Symbol.toPrimitive`.
	* @param callback - The function to call on every interval.
	* @param delay - The time between calls, in milliseconds.
	* @returns The timer ID, to pass to {@link TimeoutManager#clearInterval}.
	* @example
	* ```ts
	* import { timeoutManager } from '@tanstack/query-core'
	*
	* const intervalId = timeoutManager.setInterval(
	*   () => console.log('ran at:', new Date()),
	*   1000,
	* )
	* ```
	*/ setInterval(callback, delay) {
        if (("TURBOPACK compile-time value", "development") !== "production") this.#providerCalled = true;
        return this.#provider.setInterval(callback, delay);
    }
    /**
	* `clearInterval` can be used to cancel an interval, like the global
	* `clearInterval` function. It should be called with an interval ID
	* returned by `setInterval`.
	* @param intervalId - The timer ID returned by `setInterval`, or `undefined`.
	* @example
	* ```ts
	* import { timeoutManager } from '@tanstack/query-core'
	*
	* const intervalId = timeoutManager.setInterval(
	*   () => console.log('ran at:', new Date()),
	*   1000,
	* )
	*
	* timeoutManager.clearInterval(intervalId)
	* ```
	*/ clearInterval(intervalId) {
        this.#provider.clearInterval(intervalId);
    }
};
/**
* Singleton instance of {@link TimeoutManager}, used throughout TanStack Query to schedule and cancel timers.
*/ const timeoutManager = new TimeoutManager();
/**
* In many cases code wants to delay to the next event loop tick; this is not
* mediated by {@link timeoutManager}.
*
* This function is provided to make auditing the `tanstack/query-core` for
* incorrect use of system `setTimeout` easier.
* @param callback - The function to call on the next event loop tick.
*/ function systemSetTimeoutZero(callback) {
    setTimeout(callback, 0);
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "addConsumeAwareSignal",
    ()=>addConsumeAwareSignal,
    "addToEnd",
    ()=>addToEnd,
    "addToStart",
    ()=>addToStart,
    "ensureQueryFn",
    ()=>ensureQueryFn,
    "functionalUpdate",
    ()=>functionalUpdate,
    "hashKey",
    ()=>hashKey,
    "hashQueryKeyByOptions",
    ()=>hashQueryKeyByOptions,
    "isPlainArray",
    ()=>isPlainArray,
    "isPlainObject",
    ()=>isPlainObject,
    "isServer",
    ()=>isServer,
    "isValidTimeout",
    ()=>isValidTimeout,
    "keepPreviousData",
    ()=>keepPreviousData,
    "matchMutation",
    ()=>matchMutation,
    "matchQuery",
    ()=>matchQuery,
    "noop",
    ()=>noop,
    "partialMatchKey",
    ()=>partialMatchKey,
    "replaceData",
    ()=>replaceData,
    "replaceEqualDeep",
    ()=>replaceEqualDeep,
    "resolveQueryValue",
    ()=>resolveQueryValue,
    "shallowEqualObjects",
    ()=>shallowEqualObjects,
    "shouldThrowError",
    ()=>shouldThrowError,
    "skipToken",
    ()=>skipToken,
    "sleep",
    ()=>sleep,
    "timeUntilStale",
    ()=>timeUntilStale
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/timeoutManager.js [app-client] (ecmascript)");
;
//#region src/utils.ts
/**
* @deprecated use `environmentManager.isServer()` instead.
*/ const isServer = typeof window === "undefined" || "Deno" in globalThis;
function noop() {}
/**
* Resolves an {@link Updater}: calls it with `input` if it is a function, otherwise returns it as
* is.
* @param updater - The new value, or a function that receives `input` and returns the new value.
* @param input - The current value, passed to `updater` if it is a function.
* @returns The new value.
*/ function functionalUpdate(updater, input) {
    return typeof updater === "function" ? updater(input) : updater;
}
/**
* Checks whether a value can be used as a timeout: a non-negative, finite number.
* @param value - The value to check.
* @returns `true` if `value` is a number that is `>= 0` and not `Infinity`.
*/ function isValidTimeout(value) {
    return typeof value === "number" && value >= 0 && value !== Infinity;
}
/**
* Calculates how long until data updated at `updatedAt` becomes stale.
* @param updatedAt - The timestamp, in milliseconds, at which the data was last updated.
* @param staleTime - The time, in milliseconds, after which data is considered stale. Defaults to
* `0`.
* @returns The remaining time in milliseconds, or `0` if the data is already stale.
*/ function timeUntilStale(updatedAt, staleTime) {
    return Math.max(updatedAt + (staleTime || 0) - Date.now(), 0);
}
/**
* Resolves an option that can be given either as a value or as a function of the query, such as
* `staleTime`.
* @param value - The option value, or a function that receives `query` and returns the value.
* @param query - The query passed to `value` if it is a function.
* @returns The resolved value, or `undefined` if `value` is `undefined`.
*/ function resolveQueryValue(value, query) {
    return typeof value === "function" ? value(query) : value;
}
/**
* Checks whether a query matches the given {@link QueryFilters}.
* Every filter that is specified must match; filters that are left unspecified are ignored.
* @param filters - The filters to check the query against.
* @param query - The query to check.
* @returns `true` if the query matches every specified filter.
* @example
* ```ts
* const queryCache = queryClient.getQueryCache()
*
* const matchingQueries = queryCache
*   .getAll()
*   .filter((query) => matchQuery({ queryKey: ['posts'] }, query))
* ```
*/ function matchQuery(filters, query) {
    const { type = "all", exact, fetchStatus, predicate, queryKey, stale } = filters;
    if (queryKey) {
        if (exact) {
            if (query.queryHash !== hashQueryKeyByOptions(queryKey, query.options)) return false;
        } else if (!partialMatchKey(query.queryKey, queryKey)) return false;
    }
    if (type !== "all") {
        const isActive = query.isActive();
        if (type === "active" && !isActive) return false;
        if (type === "inactive" && isActive) return false;
    }
    if (typeof stale === "boolean" && query.isStale() !== stale) return false;
    if (fetchStatus && fetchStatus !== query.state.fetchStatus) return false;
    if (predicate && !predicate(query)) return false;
    return true;
}
/**
* Checks whether a mutation matches the given {@link MutationFilters}.
* Every filter that is specified must match; filters that are left unspecified are ignored.
* If a `mutationKey` filter is provided but the mutation has no `mutationKey` of its own, it does not match.
* @param filters - The filters to check the mutation against.
* @param mutation - The mutation to check.
* @returns `true` if the mutation matches every specified filter.
* @example
* ```ts
* const mutationCache = queryClient.getMutationCache()
*
* const matchingMutations = mutationCache
*   .getAll()
*   .filter((mutation) => matchMutation({ mutationKey: ['addPost'] }, mutation))
* ```
*/ function matchMutation(filters, mutation) {
    const { exact, status, predicate, mutationKey } = filters;
    if (mutationKey) {
        if (!mutation.options.mutationKey) return false;
        if (exact) {
            if (hashKey(mutation.options.mutationKey) !== hashKey(mutationKey)) return false;
        } else if (!partialMatchKey(mutation.options.mutationKey, mutationKey)) return false;
    }
    if (status && mutation.state.status !== status) return false;
    if (predicate && !predicate(mutation)) return false;
    return true;
}
/**
* Hashes a query key with the query's `queryKeyHashFn` option, falling back to {@link hashKey}.
* @param queryKey - The query key to hash.
* @param options - The query options that may provide a custom `queryKeyHashFn`.
* @returns The query hash, a string that identifies the query in the cache.
*/ function hashQueryKeyByOptions(queryKey, options) {
    return (options?.queryKeyHashFn || hashKey)(queryKey);
}
/**
* Default query & mutation keys hash function.
* Hashes the value into a stable hash.
* @param queryKey - The query or mutation key to hash.
* @returns The stable hash of the key, as a JSON string.
* @example
* ```ts
* // Object keys are sorted, so key order doesn't affect the hash:
* hashKey(['todos', { page: 1, filter: 'done' }]) // === '["todos",{"filter":"done","page":1}]'
* ```
*/ function hashKey(queryKey) {
    return JSON.stringify(queryKey, (_, val)=>isPlainObject(val) ? Object.keys(val).sort().reduce((result, key)=>{
            result[key] = val[key];
            return result;
        }, {}) : val);
}
function partialMatchKey(a, b) {
    if (a === b) return true;
    if (typeof a !== typeof b) return false;
    if (a && b && typeof a === "object" && typeof b === "object") {
        if (Array.isArray(a) && Array.isArray(b)) {
            if (b.length > a.length) return false;
            for(let i = 0; i < b.length; i++)if (!partialMatchKey(a[i], b[i])) return false;
            return true;
        }
        const bKeys = Object.keys(b);
        for (const key of bKeys)if (!partialMatchKey(a[key], b[key])) return false;
        return true;
    }
    return false;
}
const hasOwn = Object.prototype.hasOwnProperty;
function replaceEqualDeep(a, b, depth = 0) {
    if (a === b) return a;
    if (depth > 500) return b;
    const array = isPlainArray(a) && isPlainArray(b);
    if (!array && !(isPlainObject(a) && isPlainObject(b))) return b;
    const aSize = (array ? a : Object.keys(a)).length;
    const bItems = array ? b : Object.keys(b);
    const bSize = bItems.length;
    const copy = array ? new Array(bSize) : {};
    let equalItems = 0;
    for(let i = 0; i < bSize; i++){
        const key = array ? i : bItems[i];
        const aItem = a[key];
        const bItem = b[key];
        if (aItem === bItem) {
            copy[key] = aItem;
            if (array ? i < aSize : hasOwn.call(a, key)) equalItems++;
            continue;
        }
        if (aItem === null || bItem === null || typeof aItem !== "object" || typeof bItem !== "object") {
            copy[key] = bItem;
            continue;
        }
        const v = replaceEqualDeep(aItem, bItem, depth + 1);
        copy[key] = v;
        if (v === aItem) equalItems++;
    }
    return aSize === bSize && equalItems === aSize ? a : copy;
}
/**
* Shallow compare objects.
* @param a - The first object.
* @param b - The second object, or `undefined`.
* @returns `true` if both objects have the same keys, with strictly equal values for each key.
*/ function shallowEqualObjects(a, b) {
    if (!b || Object.keys(a).length !== Object.keys(b).length) return false;
    for(const key in a)if (a[key] !== b[key]) return false;
    return true;
}
/**
* Checks whether a value is an array with no holes and no extra properties.
* @param value - The value to check.
* @returns `true` if `value` is an array whose number of own keys equals its `length`.
*/ function isPlainArray(value) {
    return Array.isArray(value) && value.length === Object.keys(value).length;
}
/**
* Checks whether a value is a plain object, e.g. created with an object literal or
* `Object.create(null)`.
* @param o - The value to check.
* @returns `true` if `o` is a plain object.
*/ function isPlainObject(o) {
    if (!hasObjectPrototype(o)) return false;
    const objectPrototype = Object.getPrototypeOf(o);
    const ctor = objectPrototype?.constructor;
    if (ctor === void 0) return true;
    if (typeof ctor !== "function") return false;
    const prot = ctor.prototype;
    if (!hasObjectPrototype(prot)) return false;
    if (!prot.hasOwnProperty("isPrototypeOf")) return false;
    if (objectPrototype !== Object.prototype) return false;
    return true;
}
/**
* Checks whether a value's `Object.prototype.toString` tag is `[object Object]`.
* @param o - The value to check.
* @returns `true` if the tag is `[object Object]`.
*/ function hasObjectPrototype(o) {
    return Object.prototype.toString.call(o) === "[object Object]";
}
/**
* Waits for the given time, using the configured {@link timeoutManager}.
* @param timeout - The time to wait, in milliseconds.
* @returns A promise that resolves after `timeout` milliseconds.
*/ function sleep(timeout) {
    return new Promise((resolve)=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$timeoutManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timeoutManager"].setTimeout(resolve, timeout);
    });
}
/**
* Applies a query's `structuralSharing` option when writing new data.
* @param prevData - The previously cached data.
* @param data - The new data.
* @param options - The query options, whose `structuralSharing` decides how the data is merged.
* @returns The result of a custom `structuralSharing` function, `data` with its unchanged parts
* replaced by those of `prevData` by default, or `data` as is if `structuralSharing` is `false`.
* @throws {Error} The error from the default structural sharing, e.g. when the data is not JSON serializable.
* Outside production, it is also logged to the console.
*/ function replaceData(prevData, data, options) {
    if (typeof options.structuralSharing === "function") return options.structuralSharing(prevData, data);
    else if (options.structuralSharing !== false) {
        if ("TURBOPACK compile-time truthy", 1) try {
            return replaceEqualDeep(prevData, data);
        } catch (error) {
            console.error(`Structural sharing requires data to be JSON serializable. To fix this, turn off structuralSharing or return JSON-serializable data from your queryFn. [${options.queryHash}]: ${error}`);
            throw error;
        }
        return replaceEqualDeep(prevData, data);
    }
    return data;
}
/**
* Intended to be passed as a query's `placeholderData` option, for example
* `placeholderData: keepPreviousData`. Instead of resetting the query's data to `undefined` while a new
* query key is fetching, it keeps displaying the previously fetched data until the new data arrives.
* @param previousData - The data of the previous query key, passed by the observer.
* @returns The previous data, unchanged.
* @example
* ```ts
* new QueryObserver(queryClient, {
*   queryKey: ['posts', page],
*   queryFn: () => fetchPosts(page),
*   placeholderData: keepPreviousData,
* })
* ```
*/ function keepPreviousData(previousData) {
    return previousData;
}
/**
* Returns a new array with `item` added at the end. If that makes the array longer than `max`,
* the first item is dropped. Only one item is dropped, so the result can still exceed `max` if
* `items` already did.
* @param items - The current items.
* @param item - The value to append.
* @param max - The length above which an item is dropped. `0` (the default) means no limit.
* @returns A new array with `item` added.
*/ function addToEnd(items, item, max = 0) {
    const newItems = [
        ...items,
        item
    ];
    return max && newItems.length > max ? newItems.slice(1) : newItems;
}
/**
* Returns a new array with `item` added at the start. If that makes the array longer than `max`,
* the last item is dropped. Only one item is dropped, so the result can still exceed `max` if
* `items` already did.
* @param items - The current items.
* @param item - The value to prepend.
* @param max - The length above which an item is dropped. `0` (the default) means no limit.
* @returns A new array with `item` added.
*/ function addToStart(items, item, max = 0) {
    const newItems = [
        item,
        ...items
    ];
    return max && newItems.length > max ? newItems.slice(0, -1) : newItems;
}
/**
* Sentinel value that can be passed as a query's `queryFn` to conditionally disable the query (equivalent
* to `enabled: false`) while preserving full type inference for the query's data. Unlike `enabled: false`,
* a query disabled via `skipToken` cannot be triggered with `refetch`.
* @example
* ```ts
* new QueryObserver(queryClient, {
*   queryKey: ['post', postId],
*   queryFn: postId != null ? () => fetchPost(postId) : skipToken,
* })
* ```
*/ const skipToken = Symbol();
/**
* Returns the function to call for a fetch. If there is no `queryFn` but the fetch was started from
* an `initialPromise`, that promise is returned instead. If there is no usable `queryFn` (missing or
* {@link skipToken}), the returned function rejects with a `Missing queryFn` error.
* @param options - The query options with the `queryFn`, and the `queryHash` used in error messages.
* @param fetchOptions - The fetch options, which may carry an `initialPromise`.
* @returns The function to call for the fetch.
*/ function ensureQueryFn(options, fetchOptions) {
    if ("TURBOPACK compile-time truthy", 1) {
        if (options.queryFn === skipToken) console.error(`Attempted to invoke queryFn when set to skipToken. This is likely a configuration error. Query hash: '${options.queryHash}'`);
    }
    if (!options.queryFn && fetchOptions?.initialPromise) return ()=>fetchOptions.initialPromise;
    if (!options.queryFn || options.queryFn === skipToken) return ()=>Promise.reject(/* @__PURE__ */ new Error(`Missing queryFn: '${options.queryHash}'`));
    return options.queryFn;
}
/**
* Resolves a `throwOnError` option to a boolean.
* If `throwOnError` is a function, it is called with `params` (e.g. the error and, depending on the caller,
* additional context such as the query or mutation) and its result is returned, allowing the throwing
* behavior to be decided per error. Otherwise, `throwOnError` itself is coerced to a boolean (`undefined`
* resolves to `false`).
* @param throwOnError - The `throwOnError` option: a boolean, a function that decides per error, or
* `undefined`.
* @param params - The arguments passed to `throwOnError` if it is a function.
* @returns Whether the error should be thrown.
* @example
* ```ts
* const throwOnError =
*   query.state.error && typeof options.throwOnError === 'function'
*     ? shouldThrowError(options.throwOnError, [query.state.error, query])
*     : options.throwOnError
* ```
*/ function shouldThrowError(throwOnError, params) {
    if (typeof throwOnError === "function") return throwOnError(...params);
    return !!throwOnError;
}
/**
* Adds a lazy `signal` getter to an object, such as a query function context. The first time
* `signal` is read, `onCancelled` is registered for the signal's `abort` event (or called right
* away if it is already aborted), so cancellation is only tracked when the signal is actually used.
* @param object - The object to add the `signal` property to.
* @param getSignal - Returns the `AbortSignal`. Called once, when `signal` is first read.
* @param onCancelled - Called when the signal is aborted, if `signal` was read.
* @returns The same object, with the `signal` property added.
*/ function addConsumeAwareSignal(object, getSignal, onCancelled) {
    let consumed = false;
    let signal;
    Object.defineProperty(object, "signal", {
        enumerable: true,
        get: ()=>{
            signal ??= getSignal();
            if (consumed) return signal;
            consumed = true;
            if (signal.aborted) onCancelled();
            else signal.addEventListener("abort", onCancelled, {
                once: true
            });
            return signal;
        }
    });
    return object;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/IsRestoringProvider.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "IsRestoringProvider",
    ()=>IsRestoringProvider,
    "useIsRestoring",
    ()=>useIsRestoring
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
"use client";
;
//#region src/IsRestoringProvider.ts
const IsRestoringContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"](false);
/**
* If you are using `PersistQueryClientProvider`, you can also use the `useIsRestoring` hook alongside it to
* check if a restore is currently in progress. `useQuery` and friends also check this internally to avoid
* race conditions between the restore and mounting queries.
* @returns `true` while a persisted client is being restored, `false` otherwise.
*/ const useIsRestoring = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](IsRestoringContext);
/**
* The Provider that `PersistQueryClientProvider` uses to signal whether a persisted client is currently
* being restored, read by `useIsRestoring`.
*/ const IsRestoringProvider = IsRestoringContext.Provider;
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QueryClientContext",
    ()=>QueryClientContext,
    "QueryClientProvider",
    ()=>QueryClientProvider,
    "useQueryClient",
    ()=>useQueryClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
"use client";
;
;
//#region src/QueryClientProvider.tsx
/**
* The context that `useQueryClient` reads from. `QueryClientProvider` is the normal way to set it.
*/ const QueryClientContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"](void 0);
/**
* The `useQueryClient` hook returns the current `QueryClient` instance.
* @param queryClient - Use this to use a custom `QueryClient`. Otherwise, the one from the nearest context will
* be used.
* @returns The current `QueryClient` instance.
* @throws {Error} If no `queryClient` argument is passed and no `QueryClientProvider` is found in the
* component tree.
*/ const useQueryClient = (queryClient)=>{
    const client = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](QueryClientContext);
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
    __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "QueryClientProvider.useEffect": ()=>{
            client.mount();
            return ({
                "QueryClientProvider.useEffect": ()=>{
                    client.unmount();
                }
            })["QueryClientProvider.useEffect"];
        }
    }["QueryClientProvider.useEffect"], [
        client
    ]);
    return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(QueryClientContext.Provider, {
        value: client,
        children
    });
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/QueryErrorResetBoundary.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QueryErrorResetBoundary",
    ()=>QueryErrorResetBoundary,
    "useQueryErrorResetBoundary",
    ()=>useQueryErrorResetBoundary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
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
const QueryErrorResetBoundaryContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"](createValue());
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
*/ const useQueryErrorResetBoundary = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](QueryErrorResetBoundaryContext);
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
    const [value] = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"]({
        "QueryErrorResetBoundary.useState": ()=>createValue()
    }["QueryErrorResetBoundary.useState"]);
    return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(QueryErrorResetBoundaryContext.Provider, {
        value,
        children: typeof children === "function" ? children(value) : children
    });
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/errorBoundaryUtils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ensurePreventErrorBoundaryRetry",
    ()=>ensurePreventErrorBoundaryRetry,
    "getHasError",
    ()=>getHasError,
    "useClearResetErrorBoundary",
    ()=>useClearResetErrorBoundary
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)");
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
    const throwOnError = query?.state.status === "error" && typeof options.throwOnError === "function" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shouldThrowError"])(options.throwOnError, [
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
    __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useClearResetErrorBoundary.useEffect": ()=>{
            errorResetBoundary.clearReset();
        }
    }["useClearResetErrorBoundary.useEffect"], [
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
    return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shouldThrowError"])(throwOnError, [
        result.error,
        query
    ]));
};
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/suspense.js [app-client] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useBaseQuery.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useBaseQuery",
    ()=>useBaseQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$IsRestoringProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/IsRestoringProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryErrorResetBoundary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/QueryErrorResetBoundary.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$errorBoundaryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/errorBoundaryUtils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$suspense$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/suspense.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/notifyManager.js [app-client] (ecmascript)");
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
    const isRestoring = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$IsRestoringProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIsRestoring"])();
    const errorResetBoundary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryErrorResetBoundary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryErrorResetBoundary"])();
    const client = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"])(queryClient);
    const defaultedOptions = client.defaultQueryOptions(options);
    const query = client.getQueryCache().get(defaultedOptions.queryHash);
    if ("TURBOPACK compile-time truthy", 1) {
        if (!defaultedOptions.queryFn) console.error(`[${defaultedOptions.queryHash}]: No queryFn was passed as an option, and no default queryFn was found. The queryFn parameter is only optional when using a default queryFn. More info here: https://tanstack.com/query/latest/docs/framework/react/guides/default-query-function`);
    }
    const subscribed = options.subscribed !== false;
    defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : subscribed ? "optimistic" : void 0;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$suspense$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ensureSuspenseTimers"])(defaultedOptions);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$errorBoundaryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ensurePreventErrorBoundaryRetry"])(defaultedOptions, errorResetBoundary, query);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$errorBoundaryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useClearResetErrorBoundary"])(errorResetBoundary);
    const [observer] = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"]({
        "useBaseQuery.useState": ()=>new Observer(client, defaultedOptions)
    }["useBaseQuery.useState"]);
    const result = observer.getOptimisticResult(defaultedOptions);
    const shouldSubscribe = !isRestoring && subscribed;
    __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"](__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "useBaseQuery.useSyncExternalStore.useCallback": (onStoreChange)=>{
            const unsubscribe = shouldSubscribe ? observer.subscribe(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$notifyManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyManager"].batchCalls(onStoreChange)) : __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noop"];
            observer.updateResult();
            return unsubscribe;
        }
    }["useBaseQuery.useSyncExternalStore.useCallback"], [
        observer,
        shouldSubscribe
    ]), {
        "useBaseQuery.useSyncExternalStore": ()=>observer.getCurrentResult()
    }["useBaseQuery.useSyncExternalStore"], {
        "useBaseQuery.useSyncExternalStore": ()=>observer.getCurrentResult()
    }["useBaseQuery.useSyncExternalStore"]);
    __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useBaseQuery.useEffect": ()=>{
            observer.setOptions(defaultedOptions);
        }
    }["useBaseQuery.useEffect"], [
        defaultedOptions,
        observer
    ]);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$suspense$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shouldSuspend"])(defaultedOptions, result)) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$suspense$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchOptimistic"])(defaultedOptions, observer, errorResetBoundary);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$errorBoundaryUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHasError"])({
        result,
        errorResetBoundary,
        throwOnError: defaultedOptions.throwOnError,
        query,
        suspense: defaultedOptions.suspense
    })) throw result.error;
    return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useQuery",
    ()=>useQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useBaseQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-query@5.105_a927407b7e83c2d39bdc092da3146401/node_modules/@tanstack/react-query/build/modern/useBaseQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryObserver$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+query-core@5.105.0/node_modules/@tanstack/query-core/build/modern/queryObserver.js [app-client] (ecmascript)");
"use client";
;
;
//#region src/useQuery.ts
function useQuery(options, queryClient) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$query$40$5$2e$105_a927407b7e83c2d39bdc092da3146401$2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useBaseQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBaseQuery"])(options, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$query$2d$core$40$5$2e$105$2e$0$2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryObserver$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryObserver"], queryClient);
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/ClientOnly.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ClientOnly",
    ()=>ClientOnly,
    "useHydrated",
    ()=>useHydrated
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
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
    return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, {
        children: useHydrated() ? children : fallback
    });
}
/** @internal */ function useHydrated(enabled = true) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useSyncExternalStore(subscribe, getSnapshot, enabled ? getServerSnapshot : getSnapshot);
}
function subscribe() {
    return ()=>{};
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/link.js [app-client] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$ClientOnly$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/ClientOnly.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/path.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-store@0.11._6def17552e8b2a0b74c5841dd97fc82c/node_modules/@tanstack/react-store/dist/useSelector.js [app-client] (ecmascript)");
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
    const ref = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](values);
    const stable = ref.current;
    values.forEach((value, index)=>{
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepEqual"])(stable[index], value, false, true)) stable[index] = value;
    });
    return ref.current;
}
function preloadLink(router, options) {
    router.preloadRoute(options).catch((err)=>{
        console.warn(err);
        console.warn(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["preloadWarning"]);
    });
}
var LINK_SELECTOR_OPTIONS = {
    compare: (a, b)=>a[0] === b[0] && a[1] === b[1]
};
function resolveExternalLink(to, protocolAllowlist) {
    const scheme = typeof to === "string" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUrlScheme"])(to);
    if (!scheme) return;
    if (!protocolAllowlist.has(scheme)) {
        if ("TURBOPACK compile-time truthy", 1) console.warn(`Blocked Link with dangerous protocol: ${to}`);
        return null;
    }
    return to;
}
function resolveIsActive(location, next, activeOptions, basepath, isHydrated) {
    const currentPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(location.pathname, basepath);
    const nextPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(next.pathname, basepath);
    if (activeOptions?.exact ? currentPath !== nextPath : !(currentPath.startsWith(nextPath) && (currentPath.length === nextPath.length || currentPath[nextPath.length] === "/"))) return false;
    if (activeOptions?.includeSearch ?? true) {
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepEqual"])(location.search, next.search, !activeOptions?.exact, activeOptions?.explicitUndefined)) return false;
    }
    if (activeOptions?.includeHash) return isHydrated && location.hash === next.hash;
    return true;
}
function useLinkProps(options, forwardedRef, host) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? router.isServer) return getServerLinkProps(router, options, forwardedRef, host);
    const innerRef = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    const mergedRef = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "useLinkProps.useCallback[mergedRef]": (element)=>{
            innerRef.current = element;
            if (typeof forwardedRef === "function") return forwardedRef(element);
            if (forwardedRef) forwardedRef.current = element;
        }
    }["useLinkProps.useCallback[mergedRef]"], [
        forwardedRef
    ]);
    const { activeOptions, to, preload: userPreload, preloadDelay: userPreloadDelay, hashScrollIntoView, replace, startTransition, resetScroll, viewTransition, ignoreBlocker, disabled, target, onClick, onBlur, onFocus, onMouseEnter, onMouseLeave, onTouchStart } = options;
    const isHydrated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$ClientOnly$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHydrated"])(!!activeOptions?.includeHash);
    const [stableSearch, stableParams, stableActiveOptions] = useStableValues(options.search, options.params, activeOptions);
    const [_options, dest] = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "useLinkProps.useMemo": ()=>[
                options,
                {
                    ...options
                }
            ]
    }["useLinkProps.useMemo"], [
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
    const selectLinkState = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "useLinkProps.useCallback[selectLinkState]": (location)=>{
            const directExternalLink = resolveExternalLink(to, router.protocolAllowlist);
            if (directExternalLink !== void 0) return [
                directExternalLink ?? void 0
            ];
            if (!_options._fromLocation) dest._fromLocation = location;
            const next = router.buildLocation(dest);
            const hrefOption = getHrefOption(next, router, disabled);
            return [
                hrefOption,
                !disabled && (!hrefOption || (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUrlScheme"])(hrefOption)) ? void 0 : resolveIsActive(location, next, stableActiveOptions, router.basepath, isHydrated)
            ];
        }
    }["useLinkProps.useCallback[selectLinkState]"], [
        stableActiveOptions,
        disabled,
        isHydrated,
        _options,
        dest,
        router,
        to
    ]);
    const [href, isActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])(router.stores.location, selectLinkState, LINK_SELECTOR_OPTIONS);
    const externalLink = isActive === void 0 ? href : void 0;
    const linkDisabled = disabled || href === void 0;
    const hasRenderFetched = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](false);
    const preload = options.reloadDocument || externalLink || linkDisabled ? false : userPreload ?? router.options.defaultPreload;
    const preloadDelay = userPreloadDelay ?? router.options.defaultPreloadDelay ?? 0;
    const enqueuePreload = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "useLinkProps.useCallback[enqueuePreload]": (e)=>{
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
            timeoutMap.set(innerRef, setTimeout({
                "useLinkProps.useCallback[enqueuePreload]": ()=>{
                    timeoutMap.delete(innerRef);
                    preloadLink(router, _options);
                }
            }["useLinkProps.useCallback[enqueuePreload]"], preloadDelay));
        }
    }["useLinkProps.useCallback[enqueuePreload]"], [
        router,
        _options,
        innerRef,
        preload,
        preloadDelay
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useLinkProps.useEffect": ()=>{
            if (!preload) return;
            if (preload === "render" && !hasRenderFetched.current) {
                hasRenderFetched.current = true;
                preloadLink(router, _options);
            }
            let active = true;
            let observer;
            if (preload === "viewport" && innerRef.current && typeof IntersectionObserver === "function") {
                observer = new IntersectionObserver({
                    "useLinkProps.useEffect": (entries)=>{
                        if (active) enqueuePreload(entries.pop());
                    }
                }["useLinkProps.useEffect"], {
                    rootMargin: "100px"
                });
                observer.observe(innerRef.current);
            }
            return ({
                "useLinkProps.useEffect": ()=>{
                    active = false;
                    observer?.disconnect();
                    cancelPreload(innerRef);
                }
            })["useLinkProps.useEffect"];
        }
    }["useLinkProps.useEffect"], [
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
    const stateProps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["functionalUpdate"])(isActive ? activeProps : inactiveProps, {}) ?? (isActive ? STATIC_ACTIVE_OBJECT : STATIC_EMPTY_OBJECT);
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
    const externalLink = directExternalLink ?? (hrefOption && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUrlScheme"])(hrefOption) ? hrefOption : void 0);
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
    if ((location.external || href !== location.publicHref) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDangerousProtocol"])(href, router.protocolAllowlist)) {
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](function CreatedLink(props, ref) {
        return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsx"])(Link, {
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
*/ var Link = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"](__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"]((props, ref)=>{
    const host = props._asChild || "a";
    const linkProps = useLinkProps(props, ref, host);
    const children = typeof props.children === "function" ? props.children({
        isActive: linkProps["data-status"] === "active"
    }) : props.children;
    return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"](host, linkProps, children);
}), areLinkPropsEqual);
function areLinkPropsEqual(prev, next) {
    let extraKeys = 0;
    for(const key in next){
        extraKeys++;
        if (prev[key] === next[key]) continue;
        if (!ROUTER_OPTION_KEYS.has(key) || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepEqual"])(prev[key], next[key], false, true)) return false;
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
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/matchContext.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "dummyMatchContext",
    ()=>dummyMatchContext,
    "matchContext",
    ()=>matchContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
"use client";
;
//#region src/matchContext.tsx
var matchContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"](void 0);
var dummyMatchContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"](void 0);
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/routerContext.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "routerContext",
    ()=>routerContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
"use client";
;
//#region src/routerContext.tsx
var routerContext = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"](null);
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useMatch.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useMatch",
    ()=>useMatch,
    "useStructuralSharing",
    ()=>useStructuralSharing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$matchContext$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/matchContext.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$invariant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/invariant.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-store@0.11._6def17552e8b2a0b74c5841dd97fc82c/node_modules/@tanstack/react-store/dist/useSelector.js [app-client] (ecmascript)");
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
    const previousResult = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"]();
    return (slice)=>{
        const selected = opts?.select ? opts.select(slice) : slice;
        if (opts?.structuralSharing ?? router.options.defaultStructuralSharing) return previousResult.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceEqualDeep"])(previousResult.current, selected);
        return selected;
    };
}
/**
* Read and select the nearest or targeted route match.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useMatchHook
*/ function useMatch(opts) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const nearestRouteId = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](opts.from ? __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$matchContext$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dummyMatchContext"] : __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$matchContext$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["matchContext"]);
    const routeId = opts.from ?? nearestRouteId;
    const matchStore = router.stores.getMatchStore(routeId);
    if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? router.isServer) {
        const match = matchStore.get();
        if (!match) {
            if (opts.shouldThrow ?? true) {
                if ("TURBOPACK compile-time truthy", 1) throw new Error(`Invariant failed: Could not find ${opts.from ? `an active match from "${opts.from}"` : "a nearest match!"}`);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$invariant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["invariant"])();
            }
            return;
        }
        return opts.select ? opts.select(match) : match;
    }
    const selector = useStructuralSharing(opts, router);
    const matchSelection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])(matchStore, {
        "useMatch.useSelector[matchSelection]": (match)=>match ? selector(match) : dummyMatch
    }["useMatch.useSelector[matchSelection]"]);
    if (matchSelection !== dummyMatch) return matchSelection;
    if (opts.shouldThrow ?? true) {
        if ("TURBOPACK compile-time truthy", 1) throw new Error(`Invariant failed: Could not find ${opts.from ? `an active match from "${opts.from}"` : "a nearest match!"}`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$invariant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["invariant"])();
    }
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useNavigate.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Navigate",
    ()=>Navigate,
    "useNavigate",
    ()=>useNavigate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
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
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "useNavigate.useCallback": (options)=>{
            return router.navigate({
                ...options,
                from: options.from ?? _defaultOpts?.from
            });
        }
    }["useNavigate.useCallback"], [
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
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const navigate = useNavigate();
    const previousPropsRef = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Navigate.useLayoutEffect": ()=>{
            if (previousPropsRef.current !== props) {
                navigate(props);
                previousPropsRef.current = props;
            }
        }
    }["Navigate.useLayoutEffect"], [
        router,
        props,
        navigate
    ]);
    return null;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouter.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useRouter",
    ()=>useRouter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$routerContext$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/routerContext.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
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
    const value = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"](__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$routerContext$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routerContext"]);
    if (!value) warnMissingRouter(opts);
    return value;
}
function warnMissingRouter(opts) {
    if (("TURBOPACK compile-time value", "development") !== "production" && (opts?.warn ?? true)) console.warn("Warning: useRouter must be used inside a <RouterProvider> component!");
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouterState.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useRouterState",
    ()=>useRouterState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useRouter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useMatch$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/useMatch.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-store@0.11._6def17552e8b2a0b74c5841dd97fc82c/node_modules/@tanstack/react-store/dist/useSelector.js [app-client] (ecmascript)");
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
    const contextRouter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useRouter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])({
        warn: opts?.router === void 0
    });
    const router = opts?.router || contextRouter;
    if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? router.isServer) {
        const state = router.stores.__store.get();
        return opts?.select ? opts.select(state) : state;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$store$40$0$2e$11$2e$_6def17552e8b2a0b74c5841dd97fc82c$2f$node_modules$2f40$tanstack$2f$react$2d$store$2f$dist$2f$useSelector$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])(router.stores.__store, (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$react$2d$router$40$1$2e$17_baf0de169bf36e8a4bf6ced700941cf5$2f$node_modules$2f40$tanstack$2f$react$2d$router$2f$dist$2f$esm$2f$useMatch$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStructuralSharing"])(opts, router));
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-router@1.17_baf0de169bf36e8a4bf6ced700941cf5/node_modules/@tanstack/react-router/dist/esm/utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "reactUse",
    ()=>reactUse,
    "useLayoutEffect",
    ()=>useLayoutEffect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-client] (ecmascript) <locals>");
"use client";
;
;
/**
* React.use if available (React 19+), undefined otherwise.
* Use dynamic lookup to avoid Webpack compilation errors with React 18.
*/ var reactUse = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["use"];
var useLayoutEffect = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? typeof window === "undefined" ? __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"] : __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"];
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+react-store@0.11._6def17552e8b2a0b74c5841dd97fc82c/node_modules/@tanstack/react-store/dist/useSelector.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useSelector",
    ()=>useSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$use$2d$sync$2d$external$2d$store$40$1$2e$7$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$use$2d$sync$2d$external$2d$store$2f$shim$2f$with$2d$selector$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/shim/with-selector.js [app-client] (ecmascript)");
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
    const subscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSelector.useCallback[subscribe]": (handleStoreChange)=>{
            const { unsubscribe } = source.subscribe(handleStoreChange);
            return unsubscribe;
        }
    }["useSelector.useCallback[subscribe]"], [
        source
    ]);
    const getSnapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$2_$40$babel$2b$core$40$7$2e$2_e4c46fe5793d41a230988f77eac53c04$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSelector.useCallback[getSnapshot]": ()=>source.get()
    }["useSelector.useCallback[getSnapshot]"], [
        source
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f$use$2d$sync$2d$external$2d$store$40$1$2e$7$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$use$2d$sync$2d$external$2d$store$2f$shim$2f$with$2d$selector$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStoreWithSelector"])(subscribe, getSnapshot, getSnapshot, selector, compare);
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/await-signal.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "waitForReason",
    ()=>waitForReason
]);
//#region src/await-signal.ts
function observeLate(callback, value) {
    if (!callback) return;
    try {
        const result = callback(value);
        if (result !== void 0) Promise.resolve(result).catch(()=>{});
    } catch  {}
}
/**
* Await `value` unless `signal` aborts first. A result that settles after the
* abort is passed to `onLate` / `onLateError` instead.
*
* One abort listener per wait: SSR requests nest at most a few waits on one
* signal, so pooling them was measurably slower than this.
*/ function waitForReason(value, signal, onLate, onLateError) {
    const promise = Promise.resolve(value);
    if (signal.aborted) {
        promise.then((result)=>observeLate(onLate, result), (error)=>observeLate(onLateError, error));
        return Promise.reject(signal.reason);
    }
    return new Promise((resolve, reject)=>{
        const abort = ()=>reject(signal.reason);
        signal.addEventListener("abort", abort, {
            once: true
        });
        promise.then((result)=>{
            signal.removeEventListener("abort", abort);
            if (signal.aborted) observeLate(onLate, result);
            else resolve(result);
        }, (error)=>{
            signal.removeEventListener("abort", abort);
            if (signal.aborted) observeLate(onLateError, error);
            else reject(error);
        });
    });
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/invariant.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "invariant",
    ()=>invariant
]);
//#region src/invariant.ts
function invariant() {
    throw new Error("Invariant failed");
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-client] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "isServer",
    ()=>isServer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$server$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/load-server.js [app-client] (ecmascript)");
;
//#region src/isServer/development.ts
const isServer = void 0;
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/link.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "preloadWarning",
    ()=>preloadWarning
]);
//#region src/link.ts
const preloadWarning = "Error preloading route! ☝️";
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/load-client.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "_getAssetMatches",
    ()=>_getAssetMatches,
    "_getRenderedMatches",
    ()=>_getRenderedMatches,
    "hydrate",
    ()=>hydrate,
    "loadClientRoute",
    ()=>loadClientRoute,
    "loadRouteChunk",
    ()=>loadRouteChunk,
    "preloadClientRoute",
    ()=>preloadClientRoute,
    "refreshClientRoute",
    ()=>refreshClientRoute,
    "replaceRouteChunk",
    ()=>replaceRouteChunk
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$not$2d$found$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/not-found.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$redirect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/redirect.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$ssr$2f$ssr$2d$match$2d$id$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/ssr/ssr-match-id.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$router$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/router.js [app-client] (ecmascript)");
;
;
;
;
//#region src/load-client.ts
function replaceRouteChunk(route, lazyFn) {
    route.lazyFn = lazyFn ?? route.lazyFn;
    route._lazy = void 0;
}
function preloadComponent(route, type) {
    return route.options[type]?.preload?.();
}
function loadComponents(route, onPendingReady) {
    const component = preloadComponent(route, "component");
    let pending = preloadComponent(route, "pendingComponent");
    if (onPendingReady) if (pending) pending = pending.then(onPendingReady);
    else onPendingReady();
    if (component && pending) return Promise.all([
        component,
        pending
    ]).then(()=>{});
    return component ?? pending;
}
function loadRouteChunk(route, componentType, onPendingReady) {
    const afterLazy = ()=>componentType === false ? void 0 : componentType ? preloadComponent(route, componentType) : loadComponents(route, onPendingReady);
    const current = route._lazy;
    if (current) return current === true ? afterLazy() : current.then(afterLazy);
    if (!route.lazyFn) return afterLazy();
    const promise = route.lazyFn().then((lazyRoute)=>{
        if (("TURBOPACK compile-time value", "development") === "production" || route._lazy === promise) {
            const { id: _id, ...options } = lazyRoute.options;
            Object.assign(route.options, options);
            route._lazy = true;
        }
    }, (error)=>{
        if (("TURBOPACK compile-time value", "development") === "production" || route._lazy === promise) route._lazy = void 0;
        throw error;
    });
    route._lazy = promise;
    return promise.then(afterLazy);
}
/** Return the structural lane through the first terminal render boundary. */ function _getRenderedMatches(matches) {
    const end = matches.findIndex((match)=>match.status !== "success" || match._notFound) + 1;
    return end && end < matches.length ? matches.slice(0, end) : matches;
}
/** Return the lane whose document assets belong to the current presentation. */ function _getAssetMatches(matches) {
    let end = matches.length;
    for(let index = 0; index < end; index++){
        const match = matches[index];
        if (match._assetEnd !== void 0) {
            end = Math.min(end, Math.max(index + 1, match._assetEnd));
            continue;
        }
        if (match.status !== "success" || match._notFound) {
            end = index + 1;
            break;
        }
    }
    return end < matches.length ? matches.slice(0, end) : matches;
}
const SUCCESS = 0;
const ERROR = 1;
const NOT_FOUND = 2;
const REDIRECTED = 3;
const CANCELED_OUTCOME = [
    4
];
function isControl(result) {
    return typeof result[0] === "number";
}
function waitFor(value, signal) {
    if (signal.aborted) return Promise.race([
        Promise.reject(signal),
        value
    ]);
    return new Promise((resolve, reject)=>{
        const abort = ()=>reject(signal);
        signal.addEventListener("abort", abort, {
            once: true
        });
        Promise.resolve(value).then(resolve, reject).then(()=>signal.removeEventListener("abort", abort));
    });
}
function getRoute(router, match) {
    return router.routesById[match.routeId];
}
function normalize(value, rejected, routeId) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$redirect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isRedirect"])(value)) return [
        REDIRECTED,
        value
    ];
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$not$2d$found$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isNotFound"])(value)) {
        value.routeId ||= routeId;
        return [
            NOT_FOUND,
            value
        ];
    }
    if (!rejected) return [
        SUCCESS,
        value
    ];
    if (typeof value?.then === "function") value = new Error("A Promise was thrown", {
        cause: value
    });
    return [
        ERROR,
        value
    ];
}
function normalizeError(route, cause) {
    let outcome = normalize(cause, true, route.id);
    if (outcome[0] !== ERROR) return outcome;
    try {
        route.options.onError?.(outcome[1]);
    } catch (onErrorCause) {
        outcome = normalize(onErrorCause, true, route.id);
    }
    return outcome;
}
function normalizeLaneError(router, lane, route, cause, options) {
    if (options[0].signal.aborted) return CANCELED_OUTCOME;
    return materializeRedirect(router, lane, route, normalizeError(route, cause), options);
}
async function contextualize(router, lane, options, end, planSuccessfulLane, retainedEnd) {
    const [location, matches] = lane;
    const signal = options[0].signal;
    const preload = !!options[3];
    for(let index = options[6] ?? 0; index < end; index++){
        const match = matches[index];
        const route = getRoute(router, match);
        match.abortController = options[0];
        const parentContext = matches[index - 1]?.context ?? router.options.context ?? {};
        const common = {
            params: match.params,
            location,
            navigate: (opts)=>router.navigate({
                    ...opts,
                    _fromLocation: location
                }),
            buildLocation: router.buildLocation,
            cause: preload ? "preload" : match.cause,
            abortController: options[0],
            preload,
            matches,
            routeId: route.id
        };
        try {
            const routeContext = match._ctx ||= route.options.context ? route.options.context({
                ...common,
                deps: match.loaderDeps,
                context: parentContext
            }) || {} : void 0;
            match.context = {
                ...parentContext,
                ...routeContext
            };
        } catch (cause) {
            releaseFlight(router, match);
            return [
                index,
                normalizeLaneError(router, lane, route, cause, options)
            ];
        }
        if (signal.aborted) return [
            index,
            CANCELED_OUTCOME
        ];
        const validationError = match.paramsError ?? match.searchError;
        if (validationError !== void 0) {
            releaseFlight(router, match);
            return [
                index,
                normalizeLaneError(router, lane, route, validationError, options)
            ];
        }
        const beforeLoad = route.options.beforeLoad;
        if (!beforeLoad) continue;
        const previousStatus = match.status;
        if (index >= retainedEnd) {
            match.status = "pending";
            options[7]?.();
        }
        try {
            setFetching(router, match, "beforeLoad", options[0]);
            const value = beforeLoad({
                ...common,
                search: match.search,
                context: match.context,
                ...router.options.additionalContext
            });
            const result = await (typeof value?.then === "function" ? waitFor(value, signal) : value);
            if (signal.aborted) return [
                index,
                CANCELED_OUTCOME
            ];
            const outcome = materializeRedirect(router, lane, route, normalize(result, false, route.id), options);
            if (outcome[0] !== SUCCESS) {
                releaseFlight(router, match);
                return [
                    index,
                    outcome
                ];
            }
            match.context = {
                ...match.context,
                ...result
            };
        } catch (cause) {
            releaseFlight(router, match);
            return [
                index,
                normalizeLaneError(router, lane, route, cause, options)
            ];
        } finally{
            match.status = previousStatus;
            setFetching(router, match, false, options[0]);
        }
    }
    planSuccessfulLane();
}
function releaseOwnedFlight(router, match, flight) {
    if (!flight || --flight[2]) return;
    if (router._flights?.get(match.id) === flight) {
        const current = router._tx;
        if (current && !current[0].signal.aborted && !current[3].includes(match) && current[3].some((candidate)=>candidate.id === match.id) && current[3].some((candidate)=>candidate.isFetching === "beforeLoad")) return;
        router._flights.delete(match.id);
    }
    return flight[1];
}
function releaseFlight(router, match) {
    const flight = match._flight;
    match._flight = void 0;
    releaseOwnedFlight(router, match, flight)?.abort();
}
/**
* Not passing in a `next` ownership recipient
* is equivalent to discarding the match resources
*/ function transferMatchResources(router, previous, next, deferSameIdFlight) {
    const abort = [];
    for (const match of previous)if (!next?.includes(match)) {
        const flight = match._flight;
        match._flight = void 0;
        if (deferSameIdFlight && flight?.[2] === 1 && router._flights?.get(match.id) === flight && next?.some((candidate)=>candidate.id === match.id)) flight[2] = 0;
        else {
            const controller = releaseOwnedFlight(router, match, flight);
            if (controller) abort.push(controller);
        }
    }
    for (const controller of abort)controller.abort();
}
function acquireMatchResources(matches) {
    for (const match of matches){
        const flight = match._flight;
        if (flight) flight[2]++;
    }
}
function setFetching(router, match, value, owner) {
    match.isFetching = value;
    if (owner && router._tx?.[0] !== owner) return;
    const store = router.stores.byRoute.get(match.routeId);
    const presented = store?.get();
    if (presented?.id === match.id) store.set({
        ...presented,
        isFetching: value
    });
}
function getLoaderContext(router, lane, match, route, controller, parentMatchPromise, preload) {
    const location = lane[0];
    return {
        params: match.params,
        location,
        navigate: (opts)=>router.navigate({
                ...opts,
                _fromLocation: location
            }),
        cause: preload ? "preload" : match.cause,
        abortController: controller,
        preload,
        deps: match.loaderDeps,
        parentMatchPromise,
        context: match.context,
        route,
        ...router.options.additionalContext
    };
}
async function loadResource(router, lane, match, route, loader, parentMatchPromise, options) {
    const owner = options[0];
    const signal = owner.signal;
    if (signal.aborted) return CANCELED_OUTCOME;
    if (!loader) return [
        SUCCESS,
        void 0
    ];
    let flight = match._flight;
    setFetching(router, match, "loader", owner);
    try {
        if (!flight) {
            const controller = new AbortController();
            flight = [
                Promise.resolve().then(()=>loader(getLoaderContext(router, lane, match, route, controller, parentMatchPromise, !!options[3]))).then((value)=>normalize(value, false, route.id), (cause)=>normalize(cause, true, route.id)).then((result)=>{
                    if (result[0] !== SUCCESS && router._flights?.get(match.id) === flight) {
                        router._flights.delete(match.id);
                        if (!flight[2]) controller.abort();
                    }
                    return result[0] === ERROR && flight[2] ? normalizeError(route, result[1]) : result;
                }),
                controller,
                1
            ];
            (router._flights ??= /* @__PURE__ */ new Map()).set(match.id, flight);
        }
        match._flight = flight;
        match.abortController = flight[1];
        return materializeRedirect(router, lane, route, await waitFor(flight[0], signal), options);
    } catch (cause) {
        if (cause !== signal || !signal.aborted) throw cause;
        releaseFlight(router, match);
        return CANCELED_OUTCOME;
    } finally{
        setFetching(router, match, false, owner);
    }
}
function settleInto(match, result, preload) {
    if (result[0] === REDIRECTED) return;
    match.status = "success";
    match.error = void 0;
    if (result[0] === SUCCESS) {
        match.loaderData = result[1];
        match.invalid = false;
        match.updatedAt = Date.now();
        match.preload = preload;
    } else match.invalid = true;
}
function cacheLoaderMatch(router, match, planned) {
    const current = router._cache.get(match.id);
    if (current !== planned || router._committed.some((candidate)=>candidate.id === match.id && candidate._flight === match._flight)) return;
    const cached = {
        ...match,
        _notFound: void 0,
        context: {}
    };
    if (cached._flight) cached._flight[2]++;
    router._cache.set(match.id, cached);
    if (current) releaseFlight(router, current);
}
function getParentSnapshot(match, outcome) {
    if (outcome[0] === ERROR || outcome[0] === NOT_FOUND) return {
        ...match,
        status: outcome[0] === ERROR ? "error" : "notFound",
        error: outcome[1],
        _flight: void 0
    };
    return match;
}
function createLoaderTask(router, lane, index, tasks, semanticParent, options, retainedEnd) {
    const match = lane[1][index];
    const route = getRoute(router, match);
    const preload = !!options[3];
    const plannedCacheMatch = router._cache.get(match.id);
    let configured;
    let reload = false;
    let reloadFailure;
    try {
        if (match.status === "success") {
            configured = route.options.shouldReload;
            if (typeof configured === "function") configured = configured(getLoaderContext(router, lane, match, route, options[0], semanticParent, preload));
            if (options[0].signal.aborted) reloadFailure = CANCELED_OUTCOME;
        }
        if (!reloadFailure) if (match.status !== "success") reload = true;
        else {
            const staleAge = preload || match.preload ? route.options.preloadStaleTime ?? router.options.defaultPreloadStaleTime ?? 3e4 : route.options.staleTime ?? router.options.defaultStaleTime ?? 0;
            reload = !!(match.invalid || configured || configured === void 0 && Date.now() - match.updatedAt >= staleAge && (options[5] || match.cause === "enter" || options[2].some((candidate)=>candidate.routeId === match.routeId && candidate.id !== match.id)));
        }
    } catch (cause) {
        match.invalid = true;
        releaseFlight(router, match);
        reloadFailure = normalizeLaneError(router, lane, route, cause, options);
    }
    const routeLoader = route.options.loader;
    const isLoaderFn = typeof routeLoader === "function";
    const loader = isLoaderFn ? routeLoader : routeLoader?.handler;
    const preloadable = !preload || route.options.preload !== false;
    let donor = preloadable && routeLoader && !(("TURBOPACK compile-time value", "development") !== "production" && router._tx?.[6]) ? router._flights?.get(match.id) : void 0;
    if (donor === match._flight || reloadFailure) donor = void 0;
    else if (donor && !reload && !preload && configured === void 0) reload = true;
    else if (!reload) donor = void 0;
    const background = !!(routeLoader && reload && match.status === "success" && !preload && !options[4] && ((isLoaderFn ? void 0 : routeLoader.staleReloadMode) ?? router.options.defaultStaleReloadMode) !== "blocking");
    const loaded = reload && preloadable;
    const blocking = loaded && !background && (match.status !== "success" || !!routeLoader);
    const onReady = index >= retainedEnd ? options[7] : void 0;
    const onLazyReady = route.lazyFn && route._lazy !== true ? onReady : void 0;
    if (loaded && !routeLoader) {
        match.invalid = false;
        match.updatedAt = Date.now();
    }
    if (donor) donor[2]++;
    if (blocking) {
        const acceptedFlight = match._flight;
        match._flight = donor;
        releaseOwnedFlight(router, match, acceptedFlight)?.abort();
        if (index >= retainedEnd) match.status = "pending";
        onReady?.();
    }
    if (!loaded) match.isFetching = false;
    const outcome = !reloadFailure && blocking ? loadResource(router, lane, match, route, loader, semanticParent, options).then((result)=>{
        settleInto(match, result, preload);
        if (result[0] === SUCCESS) {
            if (routeLoader && !options[0].signal.aborted) cacheLoaderMatch(router, match, plannedCacheMatch);
            if (index >= retainedEnd) match.status = "pending";
        }
        return result;
    }) : Promise.resolve(reloadFailure ?? [
        SUCCESS,
        match.loaderData
    ]);
    const chunkFailure = (async ()=>{
        try {
            const chunk = loadRouteChunk(route, void 0, onLazyReady);
            if (chunk) await waitFor(chunk, options[0].signal);
        } catch (cause) {
            if (!lane[1].some((candidate, candidateIndex)=>candidateIndex <= index && (candidate.status === "error" || candidate.status === "notFound" || candidate._notFound))) return [
                index,
                normalizeLaneError(router, lane, route, cause, options)
            ];
        }
        const result = await outcome;
        if (blocking && result[0] === SUCCESS && match.status === "pending" && !options[0].signal.aborted) {
            match.status = "success";
            onReady?.();
        }
    })();
    tasks.push([
        index,
        outcome,
        chunkFailure
    ]);
    if (!background) return outcome.then((result)=>getParentSnapshot(match, result));
    const candidate = {
        ...match,
        status: "pending",
        preload: false,
        _flight: donor
    };
    match.invalid = false;
    match.isFetching = "loader";
    const backgroundOutcome = loadResource(router, lane, candidate, route, loader, semanticParent, options).then((result)=>{
        match.isFetching = false;
        settleInto(candidate, result, false);
        return result;
    });
    (lane[2] ??= []).push([
        index,
        backgroundOutcome,
        chunkFailure,
        candidate
    ]);
    return backgroundOutcome.then((result)=>getParentSnapshot(candidate, result));
}
async function getNotFoundBoundary(router, matches, indexed, signal, fallback = 0) {
    const cause = indexed?.[1][1];
    let index = cause?.routeId ? matches.findIndex((match)=>match.routeId === cause.routeId) : indexed?.[0] ?? matches.length - 1;
    if (index < 0) index = 0;
    for(let i = index; i >= 0; i--){
        const route = getRoute(router, matches[i]);
        try {
            const loading = loadRouteChunk(route, false);
            if (loading) await waitFor(loading, signal);
        } catch (cause) {
            if (cause === signal && signal.aborted) throw cause;
        }
        if (route.options.notFoundComponent) return i;
    }
    return cause?.routeId ? index : fallback;
}
function discardBackground(router, lane) {
    if (lane[2]) {
        transferMatchResources(router, lane[2].map((task)=>task[3]));
        lane[2] = void 0;
    }
}
async function settleTasks(tasks, serialFailure, redirectTasks, gate) {
    let loaderFailure;
    try {
        await Promise.all(tasks.map((task)=>task[1].then(async (outcome)=>{
                const taskIndex = task[0];
                if (gate && taskIndex >= await gate) return;
                if (outcome[0] >= REDIRECTED) throw [
                    taskIndex,
                    outcome
                ];
                if (!loaderFailure && outcome[0] !== SUCCESS) {
                    loaderFailure = [
                        taskIndex,
                        outcome
                    ];
                    await Promise.all((redirectTasks ?? []).map((nextTask)=>{
                        if (nextTask[0] <= taskIndex) return;
                        return nextTask[1].then((nextOutcome)=>{
                            if (nextOutcome[0] === REDIRECTED) throw [
                                nextTask[0],
                                nextOutcome
                            ];
                        });
                    }));
                }
            })));
    } catch (cause) {
        return cause;
    }
    return serialFailure ?? loaderFailure;
}
function materializeRedirect(router, lane, route, outcome, options, failed) {
    while(outcome[0] === REDIRECTED){
        const redirect = outcome[1];
        const redirectOptions = redirect.options;
        try {
            if (redirectOptions.href || redirect.headers.has("Location")) {
                router.resolveRedirect(redirect);
                if (redirectOptions.reloadDocument) return outcome;
            }
            if (redirectOptions.reloadDocument ? options[3] : options[1] >= 20) return outcome;
            const location = router.buildLocation({
                ...redirectOptions,
                _fromLocation: lane[0],
                _includeValidateSearch: true
            });
            const publicLocation = location.maskedLocation ?? location;
            if (publicLocation.external) {
                const resolved = redirect.clone();
                resolved.options = {
                    ...redirectOptions
                };
                resolved.headers.set("Location", publicLocation.publicHref);
                router.resolveRedirect(resolved);
                return options[3] ? [
                    REDIRECTED,
                    resolved
                ] : [
                    REDIRECTED,
                    resolved,
                    publicLocation
                ];
            }
            return [
                REDIRECTED,
                redirect,
                location
            ];
        } catch (cause) {
            outcome = failed ? [
                ERROR,
                cause
            ] : normalizeError(route, cause);
            failed = true;
        }
    }
    return outcome;
}
async function reduceLane(router, lane, tasks, controller, settlement, onReady) {
    const matches = lane[1];
    let failure = await settlement;
    let redirectLimitExceeded = false;
    const plannedBoundary = matches.findIndex((match)=>match._notFound);
    const boundaryOf = (found)=>found[1][0] === NOT_FOUND ? getNotFoundBoundary(router, matches, found, controller.signal) : found[0];
    let readinessEnd = plannedBoundary < 0 ? matches.length : plannedBoundary;
    if ((failure?.[1][0] ?? 0) >= REDIRECTED) readinessEnd = 0;
    else if (failure) {
        readinessEnd = failure[2] ??= await boundaryOf(failure);
        for (const task of tasks){
            if (task[0] >= readinessEnd) break;
            const outcome = await task[1];
            if (outcome[0] !== SUCCESS && outcome[0] < REDIRECTED && !("loaderData" in matches[task[0]])) {
                failure = [
                    task[0],
                    outcome
                ];
                readinessEnd = failure[2] = await boundaryOf(failure);
                break;
            }
        }
    }
    for (const task of tasks){
        if (task[0] >= readinessEnd) break;
        const chunkFailure = await task[2];
        if (!chunkFailure) continue;
        failure = chunkFailure;
        break;
    }
    if ((failure?.[1][0] ?? 0) >= REDIRECTED) {
        const outcome = failure[1];
        if (outcome[0] !== REDIRECTED || outcome[1].options.reloadDocument || outcome[2]) {
            discardBackground(router, lane);
            return outcome;
        }
        redirectLimitExceeded = true;
        failure = [
            0,
            [
                ERROR,
                /* @__PURE__ */ new Error("Too many redirects")
            ]
        ];
    }
    const boundary = failure ? failure[2] ?? await boundaryOf(failure) : plannedBoundary;
    if (boundary >= 0) {
        const outcome = failure?.[1];
        const kind = outcome?.[0];
        const match = matches[boundary];
        const cause = outcome?.[1];
        const install = ()=>{
            if (outcome) {
                match._notFound = void 0;
                if (kind === ERROR) match.status = "error";
                else {
                    cause.routeId = match.routeId;
                    if (match.routeId === router.routeTree.id) {
                        match.status = "success";
                        match._notFound = true;
                    } else match.status = "notFound";
                }
                match.error = cause;
                match.isFetching = false;
            }
        };
        install();
        if (!outcome) onReady?.();
        const route = getRoute(router, match);
        try {
            await waitFor(outcome ? Promise.resolve().then(()=>loadRouteChunk(route, kind === ERROR ? "errorComponent" : "notFoundComponent")) : Promise.all([
                loadRouteChunk(route),
                loadRouteChunk(route, "notFoundComponent")
            ]), controller.signal);
        } catch (cause) {
            if (cause === controller.signal && controller.signal.aborted) {
                discardBackground(router, lane);
                return CANCELED_OUTCOME;
            }
        }
        if (!outcome) match.status = "success";
        else if (redirectLimitExceeded) {
            controller.abort();
            await Promise.all([
                ...tasks.map((task)=>task[1]),
                ...tasks.map((task)=>task[2]),
                ...(lane[2] ?? []).map((task)=>task[1])
            ]);
            discardBackground(router, lane);
            transferMatchResources(router, matches);
            install();
        }
    }
    return lane;
}
async function projectLane(router, lane, signal, start = 0, end = lane[1].length) {
    const matches = lane[1];
    for(let index = start; index < end; index++){
        const match = matches[index];
        const routeOptions = getRoute(router, match).options;
        if (routeOptions.head || routeOptions.scripts) try {
            const context = {
                ssr: router.options.ssr,
                matches,
                match,
                params: match.params,
                loaderData: match.loaderData
            };
            const [head, scripts] = await waitFor(Promise.all([
                routeOptions.head?.(context),
                routeOptions.scripts?.(context)
            ]), signal);
            match.meta = head?.meta;
            match.links = head?.links;
            match.headScripts = head?.scripts;
            match.styles = head?.styles;
            match.scripts = scripts;
        } catch (cause) {
            if (cause === signal && signal.aborted) break;
            console.error(cause);
        }
        if (match.status !== "success" || match._notFound) break;
    }
    return lane;
}
async function executeClientLane(router, location, matches, options) {
    const matched = [
        location,
        matches
    ];
    const signal = options[0].signal;
    let reduced;
    try {
        const presented = router.stores.matches.get();
        let plannedBoundary = matches.findIndex((match)=>match._notFound);
        if (router.options.notFoundMode !== "root" && plannedBoundary >= 0) {
            const boundary = await getNotFoundBoundary(router, matches, void 0, signal, plannedBoundary);
            matches[plannedBoundary]._notFound = void 0;
            matches[boundary]._notFound = true;
            plannedBoundary = boundary;
        }
        let end = plannedBoundary < 0 ? matches.length : plannedBoundary + 1;
        let retainedEnd = 0;
        while(retainedEnd < end && retainedEnd !== plannedBoundary){
            const match = matches[retainedEnd];
            const committed = options[2][retainedEnd];
            const visible = presented[retainedEnd];
            if (committed?.id !== match.id || committed.status !== "success" || match.preload || visible?.id !== match.id || visible.status !== "success") break;
            retainedEnd++;
            if (committed._notFound || visible._notFound) break;
        }
        const tasks = [];
        const start = options[6] ?? 0;
        let semanticParent = start ? Promise.resolve(matches[start - 1]) : void 0;
        const planSuccessfulLane = ()=>{
            for(let index = start; index < end; index++){
                if (signal.aborted) break;
                semanticParent = createLoaderTask(router, matched, index, tasks, semanticParent, options, retainedEnd);
            }
        };
        const failure = await contextualize(router, matched, options, end, planSuccessfulLane, retainedEnd);
        if (failure) {
            options[4] = true;
            end = failure[0];
            if (failure[1][0] === NOT_FOUND) {
                const boundary = await getNotFoundBoundary(router, matches, failure, signal);
                failure[2] = boundary;
                end = Math.min(end, boundary + 1);
            } else if (failure[1][0] >= REDIRECTED) end = 0;
            planSuccessfulLane();
        }
        if (!signal.aborted && !options[3]) {
            const abort = [];
            for (const [id, flight] of router._flights ?? [])if (!flight[2]) {
                router._flights.delete(id);
                abort.push(flight[1]);
            }
            for (const controller of abort)controller.abort();
        }
        const reduction = reduceLane(router, matched, tasks, options[0], settleTasks(tasks, failure, matched[2]), options[7]);
        if (matched[2]?.length) matched[3] = settleTasks(matched[2], void 0, void 0, reduction.then((foreground)=>isControl(foreground) ? 0 : _getRenderedMatches(matches).length, ()=>0));
        reduced = await reduction;
    } catch (cause) {
        discardBackground(router, matched);
        if (cause === signal && signal.aborted) return CANCELED_OUTCOME;
        throw cause;
    }
    if (isControl(reduced)) return reduced;
    return projectLane(router, reduced, signal, options[6] === matches.length ? options[6] : 0);
}
/**
* Waits for `pendingMs`, then presents the complete lane. Rendering applies the
* selected boundary cutoff while retaining every match's structural state.
* A replacement load for the same match keeps the timer; choosing a different
* match resets it. `pendingMinMs` starts after the fallback renders.
*/ function offerPending(router, tx) {
    if (router._tx !== tx) return;
    const matches = tx[3];
    const presented = router.stores.matches.get();
    let session = router._pending;
    for(let index = 0; index < matches.length; index++){
        const match = matches[index];
        const success = match.status === "success" && !match._notFound;
        const presentedPending = presented[index]?.id === match.id && presented[index]?.status === "pending";
        if (success && !presentedPending) continue;
        const route = getRoute(router, match);
        const delay = success || match.invalid ? 0 : route.options.pendingMs ?? router.options.defaultPendingMs;
        const component = route.options.pendingComponent ?? router.options.defaultPendingComponent;
        if (!component || typeof delay !== "number" || delay === Infinity) {
            if (session) {
                session[0] = tx;
                session[2] = 0;
                session[4] = true;
            }
            return;
        }
        const min = route.options.pendingMinMs ?? router.options.defaultPendingMinMs ?? 0;
        let tookOver = false;
        if (session?.[1] === match.id) {
            tookOver = session[0] !== tx;
            session[0] = tx;
        } else {
            clearTimeout(session?.[3]);
            router._pending = session = void 0;
        }
        if (!session) router._pending = session = [
            tx,
            match.id,
            presentedPending ? Date.now() + min : tx[4] + delay,
            void 0,
            presentedPending || void 0,
            component
        ];
        if (session[4] && !tookOver && session[5] === component) return;
        session[5] = component;
        if (!session[4]) {
            clearTimeout(session[3]);
            const remaining = session[2] - Date.now();
            if (remaining > 0) {
                session[3] = setTimeout(()=>offerPending(router, tx), remaining);
                return;
            }
            session[2] = 0;
        }
        const offered = matches.map((match)=>({
                ...match,
                _flight: void 0
            }));
        offered[index].status = "pending";
        const ack = session[4] = router.startTransition(()=>router.stores.setMatches(offered), offered).then((rendered)=>{
            if (rendered && router._pending === session && session[4] === ack && !session[2]) session[2] = Date.now() + min;
            return rendered;
        });
        return;
    }
}
/**
* Cancels pending UI timing unless the current successor can take over the
* same boundary that remains painted.
*/ function finishPending(router, tx) {
    const session = router._pending;
    if (router._tx === tx || !router._tx?.[3].some((match)=>match.id === session?.[1])) {
        clearTimeout(session?.[3]);
        router._pending = void 0;
    }
}
async function awaitPendingMinimum(router, tx) {
    const session = router._pending;
    if (!session) return;
    clearTimeout(session[3]);
    const remaining = session[2] - Date.now();
    if (!session[4] || remaining <= 0 || !_getRenderedMatches(tx[3]).some((match)=>match.id === session[1])) return;
    let timer;
    try {
        await waitFor(new Promise((resolve)=>{
            timer = setTimeout(resolve, remaining);
        }), tx[0].signal);
    } catch  {}
    clearTimeout(timer);
}
function publishMatches(router, matches) {
    router._committed = matches;
    router.stores.setMatches(matches);
}
function commitMatches(router, tx, matches, resolvedPrefix) {
    const previous = router._committed;
    const previousEnd = router._lifecycleEnd;
    const previousCached = router._cache;
    for (const match of matches){
        match.preload = false;
        if (resolvedPrefix) match._assetEnd = void 0;
    }
    const cut = _getRenderedMatches(matches).length;
    const cached = /* @__PURE__ */ new Map();
    if (("TURBOPACK compile-time value", "development") === "production" || !tx[6]) {
        const now = Date.now();
        const superseded = /* @__PURE__ */ new Set();
        for(let index = 0; index < matches.length; index++){
            const match = matches[index];
            if (index < cut || match.status === "success") superseded.add(match.id);
        }
        for (const match of [
            ...previous,
            ...previousCached.values()
        ]){
            if (match.status !== "success" || superseded.has(match.id)) continue;
            const route = getRoute(router, match);
            if (!route.options.loader || now - match.updatedAt >= (match.preload ? route.options.preloadGcTime ?? router.options.defaultPreloadGcTime ?? 3e5 : route.options.gcTime ?? router.options.defaultGcTime ?? 3e5)) continue;
            cached.set(match.id, previousCached.get(match.id) === match ? match : {
                ...match,
                _flight: void 0,
                isFetching: false,
                context: {}
            });
        }
    }
    tx[3] = [];
    router._cache = cached;
    const nextEnd = router._lifecycleEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$router$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lifecycleEnd"])(matches);
    publishMatches(router, matches);
    transferMatchResources(router, [
        ...previousCached.values(),
        ...previous
    ].filter((match)=>match._flight && cached.get(match.id) !== match), matches);
    if ("TURBOPACK compile-time truthy", 1) {
        const handoff = tx[6]?.[0];
        if (handoff && router._handoff === handoff) handoff[1]();
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$router$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runRouteLifecycle"])(router, previous, matches, previousEnd, nextEnd, tx);
}
/**
* Resolve once the router has settled on a transaction other than `owner`.
* Each transaction's completion follows its current successor, so all waiters
* share the same chain instead of polling every successor independently.
*/ async function awaitCurrent(router, owner) {
    let current = router._tx;
    while(current && current !== owner){
        owner = current;
        await current[5];
        current = router._tx;
    }
}
function followRedirect(router, tx, outcome) {
    const options = outcome[1].options;
    const location = outcome[2];
    if (!location) return router.navigate({
        ...options,
        replace: true,
        ignoreBlocker: true
    });
    if (options.reloadDocument) return router.navigate({
        href: (location.maskedLocation ?? location).publicHref,
        reloadDocument: true,
        replace: true,
        ignoreBlocker: true
    });
    location._redirects = tx[1] + 1;
    router._pendingLocation = location;
    const committed = router.commitLocation({
        ...location,
        viewTransition: options.viewTransition,
        replace: true,
        resetScroll: options.resetScroll,
        hashScrollIntoView: options.hashScrollIntoView,
        ignoreBlocker: true
    });
    queueMicrotask(()=>{
        if (router._pendingLocation === location) router._pendingLocation = void 0;
    });
    return committed;
}
async function runBackground(router, tx, base, tasks, settlement) {
    const next = base.map((match)=>({
            ...match
        }));
    acquireMatchResources(next);
    for (const task of tasks){
        releaseFlight(router, next[task[0]]);
        next[task[0]] = task[3];
    }
    const lane = [
        tx[2],
        next
    ];
    let reduced;
    try {
        reduced = await reduceLane(router, lane, tasks, tx[0], settlement);
    } catch (cause) {
        transferMatchResources(router, next);
        throw cause;
    }
    if (isControl(reduced)) {
        transferMatchResources(router, next);
        if (reduced[0] === REDIRECTED && router._tx === tx && router._committed === base) await followRedirect(router, tx, reduced);
        return;
    }
    await projectLane(router, reduced, tx[0].signal);
    if (router._tx !== tx || router._committed !== base) {
        transferMatchResources(router, next);
        return;
    }
    for (const match of next){
        const cached = router._cache.get(match.id);
        if (cached?._flight && cached._flight === match._flight) {
            router._cache.delete(match.id);
            releaseFlight(router, cached);
        }
    }
    publishMatches(router, next);
    transferMatchResources(router, base, next);
}
async function runClientTransaction(router, tx, forceStaleReload, onReady, sync, resolvedPrefix) {
    const result = await executeClientLane(router, tx[2], tx[3], [
        tx[0],
        tx[1],
        router._committed,
        void 0,
        sync,
        forceStaleReload,
        resolvedPrefix,
        onReady
    ]);
    if (isControl(result)) {
        const follow = result[0] === REDIRECTED && router._tx === tx;
        if (!follow || result[1].options.reloadDocument) finishPending(router, tx);
        transferMatchResources(router, tx[3]);
        tx[3] = [];
        if (!follow) return;
        if (router._tx !== tx) {
            finishPending(router, tx);
            return;
        }
        if (("TURBOPACK compile-time value", "development") !== "production" && tx[6]) router._refreshNextLoad = true;
        await followRedirect(router, tx, result);
        return;
    }
    const matches = result[1];
    if (router._tx === tx) await awaitPendingMinimum(router, tx);
    if (router._tx !== tx) {
        finishPending(router, tx);
        transferMatchResources(router, matches);
        discardBackground(router, result);
        return;
    }
    const toLocation = tx[2];
    const changeInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$router$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocationChangeInfo"])(toLocation, router.stores.resolvedLocation.get());
    const background = result[2];
    await router.startViewTransition(async ()=>{
        if (router._tx === tx) await awaitPendingMinimum(router, tx);
        if (router._tx !== tx) {
            finishPending(router, tx);
            transferMatchResources(router, matches);
            discardBackground(router, result);
            return;
        }
        const commit = ()=>{
            finishPending(router, tx);
            commitMatches(router, tx, matches, resolvedPrefix);
            if (router._tx !== tx) return;
            router.emit({
                type: "onLoad",
                ...changeInfo
            });
            if (router._tx === tx) router.emit({
                type: "onBeforeRouteMount",
                ...changeInfo
            });
        };
        const rendered = await router.startTransition(commit, matches);
        if (("TURBOPACK compile-time value", "development") !== "production" && tx[6]) tx[6] = void 0;
        if (router._tx !== tx) {
            discardBackground(router, result);
            return;
        }
        if (background?.length) runBackground(router, tx, matches, background, result[3]).catch(console.error);
        router.batch(()=>{
            router.stores.resolvedLocation.set(toLocation);
            router.stores.status.set("idle");
            if (router._tx === tx) router.emit({
                type: "onResolved",
                ...changeInfo
            });
            if (rendered && router._tx === tx) router.emit({
                type: "onRendered",
                ...changeInfo
            });
        });
        if (router._tx !== tx) return;
        router._commitPromise?.resolve();
        router._commitPromise = void 0;
    });
}
async function loadClientRoute(router, opts) {
    let rematerialize = false;
    if ("TURBOPACK compile-time truthy", 1) rematerialize = !!router._refreshNextLoad || !!router._tx?.[6];
    const previousOwner = router._tx;
    const resolvedLocation = router.stores.resolvedLocation.get();
    const previousLocation = resolvedLocation ?? router.stores.location.get();
    const location = router.latestLocation;
    const pendingLocation = router._pendingLocation;
    const redirects = pendingLocation?.href === location.href ? pendingLocation._redirects ?? 0 : 0;
    const handoff = router._handoff;
    const hydrationController = rematerialize ? void 0 : handoff?.[0]();
    const preflight = new AbortController();
    const previousPreflight = router._preflight;
    router._preflight = preflight;
    if (!rematerialize && !hydrationController) handoff?.[1]();
    previousPreflight?.abort();
    if (!preflight.signal.aborted) {
        const changeInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$router$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocationChangeInfo"])(location, resolvedLocation);
        router.emit({
            type: "onBeforeNavigate",
            ...changeInfo
        });
        if (!preflight.signal.aborted) router.emit({
            type: "onBeforeLoad",
            ...changeInfo
        });
    }
    if (preflight.signal.aborted) {
        await awaitCurrent(router, previousOwner);
        return;
    }
    const sameHref = previousLocation.href === location.href;
    let controller = preflight;
    const matches = ("TURBOPACK compile-time value", "development") !== "production" && rematerialize ? router.matchRoutes(location, {
        _controller: preflight,
        _rematerialize: true
    }) : router.matchRoutes(location, {
        _controller: preflight
    });
    acquireMatchResources(matches);
    const resolvedPrefix = hydrationController ? handoff[1](matches) : void 0;
    if (resolvedPrefix) controller = hydrationController;
    else hydrationController?.abort();
    if (preflight.signal.aborted) {
        transferMatchResources(router, matches);
        await awaitCurrent(router, previousOwner);
        return;
    }
    router._preflight = void 0;
    let settle;
    const run = ()=>runClientTransaction(router, tx, sameHref, ()=>offerPending(router, tx), opts?.sync, resolvedPrefix);
    const done = opts?.sync ? new Promise((resolve)=>settle = resolve) : Promise.resolve().then(run);
    const tx = [
        controller,
        redirects,
        location,
        matches,
        Date.now(),
        done.then(()=>awaitCurrent(router, tx))
    ];
    if (("TURBOPACK compile-time value", "development") !== "production" && rematerialize) {
        tx[6] = [
            handoff
        ];
        router._refreshNextLoad = void 0;
    }
    router._tx = tx;
    if (previousOwner) {
        for (const match of router.stores.matches.get()){
            if (router._tx !== tx) break;
            if (match.isFetching) setFetching(router, match, false);
        }
        previousOwner[0].abort();
        transferMatchResources(router, previousOwner[3], tx[3], true);
    }
    if (router._tx !== tx) {
        transferMatchResources(router, tx[3]);
        tx[3] = [];
        settle?.();
        await awaitCurrent(router, tx);
        return;
    }
    router.batch(()=>{
        router.stores.status.set("pending");
        router.stores.location.set(location);
    });
    if (resolvedPrefix || !router._committed.length && matches[0]?.status !== "success" && !matches.some((match)=>match._notFound)) offerPending(router, tx);
    settle?.(run());
    await tx[5];
}
async function refreshClientRoute(router) {
    const pending = router._tx;
    if (pending && !pending[6] && router.stores.status.get() === "pending") {
        await pending[5];
        if (router._tx !== pending) await awaitCurrent(router, pending);
    }
    router._flights?.clear();
    router.clearCache();
    router._refreshNextLoad = true;
    await loadClientRoute(router, {
        sync: true
    });
}
async function preloadClientRoute(router, opts) {
    if (("TURBOPACK compile-time value", "development") !== "production" && (router._refreshNextLoad || router._tx?.[6])) return;
    let location = router.buildLocation(opts);
    for(let redirects = 0;; redirects++){
        const base = router._committed;
        const controller = new AbortController();
        let matches;
        let active;
        let result;
        try {
            try {
                matches = router.matchRoutes(location, {
                    _controller: controller
                });
                acquireMatchResources(matches);
                active = (router._preloads ??= /* @__PURE__ */ new Map()).set(controller, matches);
                result = await executeClientLane(router, location, matches, [
                    controller,
                    redirects,
                    base,
                    true
                ]);
            } finally{
                if (active) {
                    active = active.delete(controller);
                    transferMatchResources(router, matches);
                }
                controller.abort();
            }
            if (!isControl(result)) return result[1];
            if (!active || result.length < 3 || ("TURBOPACK compile-time value", "development") !== "production" && (router._refreshNextLoad || router._tx?.[6])) return;
            location = result[2];
        } catch (cause) {
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$not$2d$found$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isNotFound"])(cause)) console.error(cause);
            return;
        }
    }
}
async function hydrate(router) {
    if (("TURBOPACK compile-time value", "development") !== "production" && !window.$_TSR) throw new Error("Invariant failed: Expected to find bootstrap data on window.$_TSR, but we did not. Please file an issue!");
    const tsr = window.$_TSR;
    const adapters = router.options.serializationAdapters;
    if (adapters?.length) {
        tsr.t = new Map(adapters.map((adapter)=>[
                adapter.key,
                adapter.fromSerializable
            ]));
        tsr.buffer.forEach((script)=>script());
    }
    tsr.initialized = true;
    const dehydratedRouter = tsr.router;
    if (("TURBOPACK compile-time value", "development") !== "production" && !dehydratedRouter) throw new Error("Invariant failed: Expected to find a dehydrated data on window.$_TSR.router, but we did not. Please file an issue!");
    router.ssr = {
        manifest: dehydratedRouter.manifest
    };
    router.options.ssr = {
        nonce: document.querySelector("meta[property=\"csp-nonce\"]")?.content
    };
    const dehydratedMatches = dehydratedRouter.matches;
    const controller = new AbortController();
    const previousPreflight = router._preflight;
    router._preflight = controller;
    previousPreflight?.abort();
    const isCurrent = ()=>router._preflight === controller;
    let location;
    let candidates;
    let handoffHistoryHref;
    let handoffHistoryState;
    try {
        await waitFor(router.options.hydrate?.(dehydratedRouter.dehydratedData), controller.signal);
        if (!isCurrent()) return;
        const historyLocation = router.history.location;
        handoffHistoryHref = historyLocation.href;
        handoffHistoryState = historyLocation.state;
        router.updateLatestLocation();
        location = router.latestLocation;
        router.stores.location.set(location);
        candidates = router.matchRoutes(location, {
            _controller: controller
        });
    } catch (cause) {
        if (isCurrent()) router._preflight = void 0;
        controller.abort(cause);
        if (cause !== controller.signal) throw cause;
    }
    if (!isCurrent()) return;
    const committed = [];
    let pendingBoundary;
    let verifiedAssetEnd = 0;
    const retryFrom = (index)=>{
        verifiedAssetEnd = Math.min(verifiedAssetEnd, index + 1);
        const removed = committed.splice(index);
        for (const match of removed)if (getRoute(router, match).options.loader && (match.status === "success" || !match.invalid && "loaderData" in match)) cacheLoaderMatch(router, {
            ...match,
            status: "success",
            error: void 0,
            preload: true
        }, router._cache.get(match.id));
        transferMatchResources(router, removed);
    };
    const shared = dehydratedMatches.length > candidates.length ? candidates.findIndex((match)=>match._notFound) + 1 : dehydratedMatches.length;
    let isTerminal = false;
    for(let index = 0; index < shared; index++){
        const candidate = candidates[index];
        const dehydrated = dehydratedMatches[index];
        if (typeof dehydrated.i !== "string" || (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$ssr$2f$ssr$2d$match$2d$id$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hydrateSsrMatchId"])(dehydrated.i) !== candidate.id) {
            pendingBoundary ??= index;
            break;
        }
        verifiedAssetEnd = index + 1;
        const route = getRoute(router, candidate);
        if ("l" in dehydrated || dehydrated.s === "success" && dehydrated.e === void 0 && route.options.loader) candidate.loaderData = dehydrated.l;
        candidate.status = dehydrated.s;
        candidate.ssr = dehydrated.ssr;
        route.options.ssr = candidate.ssr;
        candidate.updatedAt = dehydrated.u;
        candidate.error = dehydrated.e;
        candidate._notFound ||= dehydrated.g;
        if (candidate.status === "error" || candidate.status === "notFound" || candidate._notFound) {
            isTerminal = true;
            committed.push(candidate);
            if (candidate.ssr === false || candidate.ssr === "data-only") pendingBoundary ??= index;
            break;
        }
        if (candidate.status === "pending") {
            pendingBoundary ??= index;
            break;
        }
        committed.push(candidate);
        if (candidate.ssr === "data-only") pendingBoundary ??= index;
    }
    if (!isTerminal && committed.length === shared && shared < candidates.length) pendingBoundary = shared;
    const chunks = committed.map(async (match)=>{
        try {
            const route = getRoute(router, match);
            await (match._notFound ? Promise.all([
                loadRouteChunk(route),
                loadRouteChunk(route, "notFoundComponent")
            ]) : loadRouteChunk(route, match.status === "error" ? "errorComponent" : match.status === "notFound" ? "notFoundComponent" : void 0));
            return true;
        } catch  {
            return false;
        }
    });
    let chunkFailure = 0;
    try {
        while(chunkFailure < chunks.length && await waitFor(chunks[chunkFailure], controller.signal))chunkFailure++;
    } catch  {
        return;
    }
    if (!isCurrent()) return;
    if (chunkFailure < committed.length) retryFrom(chunkFailure);
    const contextEnd = Math.max(pendingBoundary === committed.length ? committed.length + 1 : committed.length, chunkFailure < chunks.length ? chunkFailure : verifiedAssetEnd);
    for(let index = 0; index < contextEnd; index++){
        const match = candidates[index];
        const route = getRoute(router, match);
        const parentContext = candidates[index - 1]?.context ?? router.options.context ?? {};
        let routeContext;
        if (route.options.context) {
            try {
                routeContext = match._ctx = route.options.context({
                    deps: match.loaderDeps,
                    params: match.params,
                    context: parentContext,
                    location,
                    navigate: (opts)=>router.navigate({
                            ...opts,
                            _fromLocation: location
                        }),
                    buildLocation: router.buildLocation,
                    cause: match.cause,
                    abortController: controller,
                    preload: false,
                    matches: candidates,
                    routeId: route.id
                }) || {};
            } catch  {
                if (!isCurrent()) return;
                if (match.status !== "error" && match.status !== "notFound" && !match._notFound) {
                    pendingBoundary = Math.min(pendingBoundary ?? index, index);
                    retryFrom(index);
                    break;
                }
            }
            if (!isCurrent()) return;
        }
        match.context = {
            ...parentContext,
            ...routeContext,
            ...committed[index] && dehydratedMatches[index].b
        };
    }
    await projectLane(router, [
        location,
        candidates
    ], controller.signal, 0, verifiedAssetEnd);
    if (!isCurrent()) return;
    const needsClientLoad = pendingBoundary !== void 0 || committed.length < shared;
    const committedMatches = isTerminal && committed.length === shared ? candidates : committed;
    let presented = needsClientLoad ? candidates : committedMatches;
    let dataOnlyAssetEnd;
    if (needsClientLoad && pendingBoundary !== void 0) {
        const boundary = presented[pendingBoundary];
        dataOnlyAssetEnd = boundary.ssr === "data-only" && verifiedAssetEnd > pendingBoundary + 1 ? verifiedAssetEnd : void 0;
        presented = presented.slice();
        presented[pendingBoundary] = {
            ...boundary,
            status: "pending",
            ssr: boundary.ssr === "data-only" ? "data-only" : false,
            _assetEnd: dataOnlyAssetEnd
        };
    }
    const claim = ()=>{
        const historyLocation = router.history.location;
        return needsClientLoad && !router._tx && historyLocation.href === handoffHistoryHref && historyLocation.state === handoffHistoryState && router._committed === committedMatches && committedMatches.length && !controller.signal.aborted ? controller : void 0;
    };
    const handoff = [
        claim,
        (matches)=>{
            if (router._handoff !== handoff) return;
            router._handoff = void 0;
            const prefix = committedMatches.length;
            if (!matches || !claim() || committedMatches.some((match, index)=>match.id !== matches[index]?.id)) {
                controller.abort();
                return;
            }
            let handoffAssetEnd = dataOnlyAssetEnd;
            if (handoffAssetEnd !== void 0) {
                for(let index = prefix; index < handoffAssetEnd; index++)if (candidates[index]?.id !== matches[index]?.id) {
                    handoffAssetEnd = index > pendingBoundary + 1 ? index : void 0;
                    break;
                }
            }
            const clones = committedMatches.map((match)=>({
                    ...match
                }));
            if (handoffAssetEnd !== void 0) clones[pendingBoundary]._assetEnd = handoffAssetEnd;
            transferMatchResources(router, matches.splice(0, prefix, ...clones));
            for(let index = prefix; index < matches.length; index++){
                const match = matches[index];
                const hydrated = candidates[index];
                if (hydrated?.id === match.id && hydrated._ctx) match._ctx = hydrated._ctx;
                match.abortController = controller;
            }
            return prefix;
        }
    ];
    router._committed = committedMatches;
    router._lifecycleEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$router$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lifecycleEnd"])(committedMatches);
    router._handoff = handoff;
    router._preflight = void 0;
    router.batch(()=>{
        router.stores.setMatches(presented);
        router.stores.status.set("idle");
        if (!needsClientLoad) router.stores.resolvedLocation.set(router.stores.location.get());
    });
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/load-server.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "loadServerRoute",
    ()=>loadServerRoute
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$not$2d$found$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/not-found.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$root$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/root.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$redirect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/redirect.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/load-client.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$router$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/router.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$await$2d$signal$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/await-signal.js [app-client] (ecmascript)");
;
;
;
;
;
;
//#region src/load-server.ts
const SUCCESS = 0;
const ERROR = 1;
const NOT_FOUND = 2;
const REDIRECTED = 3;
const SKIPPED = 4;
const MATCH_SETTLED_ABORT_REASON = Object.freeze({
    name: "AbortError",
    message: "TanStack Router aborted this server match because it settled."
});
const REDIRECT_ABORT_REASON = Object.freeze({
    name: "AbortError",
    message: "TanStack Router aborted this server match because of a redirect."
});
function getRoute(router, match) {
    return router.routesById[match.routeId];
}
function normalize(value, rejected) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$redirect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isRedirect"])(value)) return [
        REDIRECTED,
        value
    ];
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$not$2d$found$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isNotFound"])(value)) return [
        NOT_FOUND,
        value
    ];
    if (rejected && typeof value?.then === "function") value = new Error("A Promise was thrown", {
        cause: value
    });
    return rejected ? [
        ERROR,
        value
    ] : [
        SUCCESS,
        value
    ];
}
function normalizeError(router, lane, route, cause, signal, notify = true) {
    signal?.throwIfAborted();
    let outcome = normalize(cause, true);
    if (outcome[0] !== ERROR) return materializeRedirect(router, lane, route, outcome, signal, notify);
    try {
        route.options.onError?.(outcome[1]);
    } catch (onErrorCause) {
        outcome = normalize(onErrorCause, true);
    }
    signal?.throwIfAborted();
    return materializeRedirect(router, lane, route, outcome, signal, notify);
}
function materializeRedirect(router, lane, route, outcome, signal, notify = true) {
    if (outcome[0] !== REDIRECTED) return outcome;
    signal?.throwIfAborted();
    try {
        outcome[1].options._fromLocation = lane.location;
        router.resolveRedirect(outcome[1]);
        signal?.throwIfAborted();
        return outcome;
    } catch (cause) {
        signal?.throwIfAborted();
        return notify ? normalizeError(router, lane, route, cause, signal, false) : [
            ERROR,
            cause
        ];
    }
}
function maybe(value, cause) {
    if (cause !== void 0) return {
        status: "error",
        error: cause
    };
    return {
        status: "success",
        value
    };
}
function navigateFrom(router, location) {
    return (options)=>router.navigate({
            ...options,
            _fromLocation: location
        });
}
function waitFor(value, signal) {
    return signal ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$await$2d$signal$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waitForReason"])(value, signal) : value;
}
function resolveSsr(router, lane, index) {
    const match = lane.matches[index];
    const route = getRoute(router, match);
    const parentSsr = lane.matches[index - 1]?.ssr;
    if (router.isShell()) return route.id === __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$root$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rootRouteId"];
    if (parentSsr === false) return false;
    const inherit = (value)=>{
        return value === true && parentSsr === "data-only" ? "data-only" : value;
    };
    const defaultSsr = router.options.defaultSsr ?? true;
    const inheritedDefault = inherit(defaultSsr);
    match.ssr = inheritedDefault;
    const option = route.options.ssr;
    if (option === void 0) return inheritedDefault;
    if (typeof option !== "function") return inherit(option);
    const context = {
        search: maybe(match.search, match.searchError),
        params: maybe(match.params, match.paramsError),
        location: lane.location,
        matches: lane.matches.map((candidate)=>({
                index: candidate.index,
                pathname: candidate.pathname,
                fullPath: candidate.fullPath,
                staticData: candidate.staticData,
                id: candidate.id,
                routeId: candidate.routeId,
                search: maybe(candidate.search, candidate.searchError),
                params: maybe(candidate.params, candidate.paramsError),
                ssr: candidate.ssr
            }))
    };
    try {
        return Promise.resolve(option(context)).then((value)=>inherit(value ?? defaultSsr));
    } catch (cause) {
        return Promise.reject(cause);
    }
}
function stampNotFound(match, outcome) {
    if (outcome[0] === NOT_FOUND && !outcome[1].routeId) outcome[1].routeId = match.routeId;
    return outcome;
}
async function contextualize(router, lane, signal) {
    const globalBoundary = lane.matches.findIndex((match)=>match._notFound);
    let end = globalBoundary < 0 ? lane.matches.length : globalBoundary + 1;
    let failure;
    let parentContext = {
        ...router.options.context ?? {}
    };
    for(let index = 0; index < end; index++){
        const match = lane.matches[index];
        const route = getRoute(router, match);
        try {
            const ssr = resolveSsr(router, lane, index);
            match.ssr = ssr instanceof Promise ? await ssr : ssr;
        } catch (cause) {
            signal?.throwIfAborted();
            failure = [
                index,
                stampNotFound(match, normalizeError(router, lane, route, cause, signal))
            ];
            end = index;
        }
        signal?.throwIfAborted();
        if (failure?.[1][0] === REDIRECTED) break;
        match.__beforeLoadContext = void 0;
        let context = parentContext;
        try {
            let routeContext;
            if (route.options.context) {
                const routeContextOptions = {
                    deps: match.loaderDeps,
                    params: match.params,
                    context: parentContext,
                    location: lane.location,
                    navigate: navigateFrom(router, lane.location),
                    buildLocation: router.buildLocation,
                    cause: match.cause,
                    abortController: match.abortController,
                    preload: false,
                    matches: lane.matches,
                    routeId: route.id
                };
                routeContext = route.options.context(routeContextOptions) ?? void 0;
            }
            context = {
                ...parentContext,
                ...routeContext
            };
            match.context = context;
        } catch (cause) {
            signal?.throwIfAborted();
            if (!failure) failure = [
                index,
                stampNotFound(match, normalizeError(router, lane, route, cause, signal))
            ];
            end = index;
            break;
        }
        signal?.throwIfAborted();
        if (failure) break;
        const validationError = match.paramsError ?? match.searchError;
        if (validationError !== void 0) {
            failure = [
                index,
                stampNotFound(match, normalizeError(router, lane, route, validationError, signal))
            ];
            end = index;
            break;
        }
        signal?.throwIfAborted();
        if (match.ssr === false || !route.options.beforeLoad) {
            parentContext = context;
            continue;
        }
        const abortController = match.abortController;
        const options = {
            search: match.search,
            abortController,
            params: match.params,
            preload: false,
            context,
            location: lane.location,
            navigate: navigateFrom(router, lane.location),
            buildLocation: router.buildLocation,
            cause: match.cause,
            matches: lane.matches,
            routeId: route.id,
            ...router.options.additionalContext
        };
        try {
            const beforeLoadContext = await route.options.beforeLoad(options);
            signal?.throwIfAborted();
            const outcome = stampNotFound(match, materializeRedirect(router, lane, route, normalize(beforeLoadContext, false), signal));
            if (outcome[0] !== SUCCESS) {
                failure = [
                    index,
                    outcome
                ];
                end = index;
                break;
            }
            match.__beforeLoadContext = beforeLoadContext;
            match.context = {
                ...context,
                ...beforeLoadContext
            };
            parentContext = match.context;
        } catch (cause) {
            signal?.throwIfAborted();
            failure = [
                index,
                stampNotFound(match, normalizeError(router, lane, route, cause, signal))
            ];
            end = index;
            break;
        }
    }
    return {
        location: lane.location,
        matches: lane.matches,
        end,
        failure
    };
}
function getLoaderContext(router, lane, match, route, index, tasks) {
    return {
        params: match.params,
        deps: match.loaderDeps,
        preload: false,
        parentMatchPromise: tasks[index - 1]?.match,
        abortController: match.abortController,
        context: match.context,
        location: lane.location,
        navigate: navigateFrom(router, lane.location),
        cause: match.cause,
        route,
        ...router.options.additionalContext
    };
}
function createLoaderTask(router, lane, index, tasks, signal) {
    const match = lane.matches[index];
    const route = getRoute(router, match);
    let outcome;
    if (match.ssr === false) outcome = Promise.resolve([
        SKIPPED
    ]);
    else {
        const routeLoader = route.options.loader;
        const loader = typeof routeLoader === "function" ? routeLoader : routeLoader?.handler;
        if (!loader) outcome = Promise.resolve([
            SUCCESS,
            void 0
        ]);
        else outcome = Promise.resolve().then(()=>loader(getLoaderContext(router, lane, match, route, index, tasks))).then((result)=>normalize(result, false), (cause)=>normalize(cause, true)).then((result)=>{
            if (signal?.aborted || match.abortController.signal.reason === REDIRECT_ABORT_REASON) return [
                SKIPPED
            ];
            if (result[0] === ERROR) result = normalizeError(router, lane, route, result[1], signal);
            else result = materializeRedirect(router, lane, route, result, signal);
            return stampNotFound(match, result);
        });
    }
    const parentMatch = outcome.then((result)=>{
        const snapshot = {
            ...match
        };
        if (result[0] === SUCCESS) {
            snapshot.loaderData = result[1];
            snapshot.status = "success";
            snapshot.error = void 0;
            snapshot.invalid = false;
            snapshot.isFetching = false;
        } else if (result[0] === ERROR) {
            snapshot.status = "error";
            snapshot.error = result[1];
        } else if (result[0] === NOT_FOUND) {
            snapshot.status = "notFound";
            snapshot.error = result[1];
        }
        return snapshot;
    });
    return {
        index,
        outcome,
        match: parentMatch
    };
}
async function getNotFoundBoundary(router, matches, indexed, signal, fallback = 0) {
    const cause = indexed?.[1][1];
    let index = cause?.routeId ? matches.findIndex((match)=>match.routeId === cause.routeId) : indexed?.[0] ?? matches.length - 1;
    if (index < 0) index = 0;
    for(let candidate = index; candidate >= 0; candidate--){
        const route = getRoute(router, matches[candidate]);
        try {
            const loading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadRouteChunk"])(route, false);
            if (loading) await loading;
        } catch  {
            signal?.throwIfAborted();
        }
        signal?.throwIfAborted();
        if (route.options.notFoundComponent) return candidate;
    }
    return cause?.routeId ? index : fallback;
}
function abortMatches(matches, start = 0, reason = MATCH_SETTLED_ABORT_REASON) {
    for(let index = start; index < matches.length; index++)matches[index].abortController.abort(reason);
}
async function applyFailure(router, lane, indexed, signal) {
    if (!indexed) {
        const boundary = lane.matches.findIndex((match)=>match._notFound);
        if (boundary >= 0) {
            abortMatches(lane.matches, boundary + 1);
            return {
                status: 404,
                boundary,
                kind: NOT_FOUND
            };
        }
        return {
            status: 200
        };
    }
    const [index, outcome] = indexed;
    if (outcome[0] === ERROR) {
        const match = lane.matches[index];
        match._notFound = void 0;
        match.status = "error";
        match.error = outcome[1];
        match.isFetching = false;
        abortMatches(lane.matches, index + 1);
        return {
            status: 500,
            boundary: index,
            kind: ERROR
        };
    }
    const boundary = indexed[2] ?? await getNotFoundBoundary(router, lane.matches, indexed, signal);
    const match = lane.matches[boundary];
    const cause = outcome[1];
    cause.routeId = match.routeId;
    match._notFound = void 0;
    if (match.routeId === router.routeTree.id) {
        match.status = "success";
        match._notFound = true;
        match.error = cause;
    } else {
        match.status = "notFound";
        match.error = cause;
    }
    match.isFetching = false;
    abortMatches(lane.matches, boundary + 1);
    return {
        status: 404,
        boundary,
        kind: NOT_FOUND
    };
}
async function loadNormalChunks(router, lane, end, signal) {
    const chunks = [];
    for(let index = 0; index < lane.matches.length; index++){
        const match = lane.matches[index];
        if (index >= end || match.ssr !== true || match.status !== "success") continue;
        const route = getRoute(router, match);
        try {
            const loading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadRouteChunk"])(route);
            if (loading) {
                const chunk = loading.then(()=>{
                    signal?.throwIfAborted();
                }, (cause)=>{
                    signal?.throwIfAborted();
                    return [
                        index,
                        stampNotFound(match, normalizeError(router, lane, route, cause, signal))
                    ];
                });
                chunk.catch(()=>{});
                chunks.push(chunk);
            }
        } catch (cause) {
            signal?.throwIfAborted();
            chunks.push([
                index,
                stampNotFound(match, normalizeError(router, lane, route, cause, signal))
            ]);
        }
    }
    for (const chunk of chunks){
        const indexed = Array.isArray(chunk) ? chunk : await chunk;
        if (indexed) return indexed;
    }
}
async function projectLane(router, lane, signal) {
    for (const match of lane.matches){
        const routeOptions = getRoute(router, match).options;
        if (routeOptions.head || routeOptions.scripts || routeOptions.headers) {
            const context = {
                ssr: router.options.ssr,
                matches: lane.matches,
                match,
                params: match.params,
                loaderData: match.loaderData
            };
            try {
                const [head, scripts, headers] = await Promise.all([
                    routeOptions.head?.(context),
                    routeOptions.scripts?.(context),
                    routeOptions.headers?.(context)
                ]);
                signal?.throwIfAborted();
                match.meta = head?.meta;
                match.links = head?.links;
                match.headScripts = head?.scripts;
                match.styles = head?.styles;
                match.scripts = scripts;
                match.headers = headers;
            } catch (cause) {
                signal?.throwIfAborted();
                console.error(cause);
            }
        }
        if (match.ssr === false || match.status !== "success" || match._notFound) break;
    }
}
async function executeServerLane(router, location, matchedMatches, signal) {
    const matched = {
        location,
        matches: matchedMatches.map((match)=>({
                ...match,
                __beforeLoadContext: void 0,
                context: {},
                isFetching: false,
                abortController: new AbortController()
            }))
    };
    const abortLane = ()=>abortMatches(matched.matches, 0, signal?.reason ?? MATCH_SETTLED_ABORT_REASON);
    if (signal?.aborted) {
        abortLane();
        signal.throwIfAborted();
    }
    signal?.addEventListener("abort", abortLane, {
        once: true
    });
    try {
        const plannedGlobalBoundary = matched.matches.findIndex((match)=>match._notFound);
        if (router.options.notFoundMode !== "root" && plannedGlobalBoundary >= 0) {
            const boundary = await getNotFoundBoundary(router, matched.matches, void 0, signal, plannedGlobalBoundary);
            if (boundary !== plannedGlobalBoundary) {
                matched.matches[plannedGlobalBoundary]._notFound = void 0;
                matched.matches[boundary]._notFound = true;
            }
        }
        const lane = await contextualize(router, matched, signal);
        signal?.throwIfAborted();
        let loaderEnd = lane.end;
        if (lane.failure?.[1][0] === REDIRECTED) loaderEnd = 0;
        else if (lane.failure?.[1][0] === NOT_FOUND) {
            lane.failure[2] = await getNotFoundBoundary(router, lane.matches, lane.failure, signal);
            loaderEnd = Math.min(loaderEnd, lane.failure[2] + 1);
        }
        const tasks = [];
        for(let index = 0; index < loaderEnd; index++){
            const task = createLoaderTask(router, lane, index, tasks, signal);
            tasks.push(task);
        }
        let loaderFailure;
        let control = lane.failure?.[1][0] === REDIRECTED ? lane.failure : void 0;
        try {
            await Promise.all(tasks.map((task)=>task.outcome.then((loadedOutcome)=>{
                    const match = lane.matches[task.index];
                    const outcome = loadedOutcome;
                    if (outcome[0] === SUCCESS) {
                        match.loaderData = outcome[1];
                        match.status = "success";
                        match.error = void 0;
                        match.invalid = false;
                        match.isFetching = false;
                        match.updatedAt = Date.now();
                    } else if (outcome[0] === REDIRECTED) {
                        control = [
                            task.index,
                            outcome
                        ];
                        throw control;
                    } else {
                        if (match.ssr !== false) {
                            match.status = "success";
                            match.error = void 0;
                            match.invalid = true;
                            match.isFetching = false;
                        }
                        if (!loaderFailure && outcome[0] !== SKIPPED) loaderFailure = [
                            task.index,
                            outcome
                        ];
                    }
                })));
        } catch (cause) {
            if (!Array.isArray(cause)) throw cause;
            control = cause;
        }
        signal?.throwIfAborted();
        if (control?.[1][0] === REDIRECTED) {
            abortMatches(lane.matches, 0, REDIRECT_ABORT_REASON);
            return {
                type: "redirect",
                redirect: control[1][1]
            };
        }
        let failure = lane.failure ?? loaderFailure;
        const plannedBoundary = lane.matches.findIndex((match)=>match._notFound);
        let readinessEnd;
        if (failure) {
            const outcomeEnd = failure[2] ??= failure[1][0] === NOT_FOUND ? await getNotFoundBoundary(router, lane.matches, failure, signal) : failure[0];
            for (const task of tasks){
                if (task.index >= outcomeEnd) break;
                const outcome = await task.outcome;
                if (outcome[0] !== SUCCESS && outcome[0] < REDIRECTED && !("loaderData" in lane.matches[task.index])) {
                    failure = [
                        task.index,
                        outcome
                    ];
                    failure[2] = outcome[0] === NOT_FOUND ? await getNotFoundBoundary(router, lane.matches, failure, signal) : task.index;
                    break;
                }
            }
            readinessEnd = failure[2];
        } else readinessEnd = plannedBoundary < 0 ? lane.matches.length : plannedBoundary;
        const requiredFailure = await loadNormalChunks(router, lane, readinessEnd, signal);
        signal?.throwIfAborted();
        if (requiredFailure) {
            if (requiredFailure[1][0] === REDIRECTED) {
                abortMatches(lane.matches, 0, REDIRECT_ABORT_REASON);
                return {
                    type: "redirect",
                    redirect: requiredFailure[1][1]
                };
            }
            failure = requiredFailure;
        }
        const terminal = await applyFailure(router, lane, failure, signal);
        if (terminal.boundary !== void 0) {
            const match = lane.matches[terminal.boundary];
            if (match.ssr === true) {
                const route = getRoute(router, match);
                try {
                    if (terminal.kind === ERROR) await (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadRouteChunk"])(route, "errorComponent");
                    else if (match._notFound) await Promise.all([
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadRouteChunk"])(route),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadRouteChunk"])(route, "notFoundComponent")
                    ]);
                    else await (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadRouteChunk"])(route, "notFoundComponent");
                } catch  {}
                signal?.throwIfAborted();
            }
        }
        signal?.throwIfAborted();
        await projectLane(router, {
            location: lane.location,
            matches: lane.matches
        }, signal);
        signal?.throwIfAborted();
        router.serverSsr?.onCleanup((settled)=>{
            if (!settled) abortLane();
        });
        return {
            type: "render",
            status: terminal.status,
            matches: lane.matches
        };
    } finally{
        signal?.removeEventListener("abort", abortLane);
    }
}
async function loadServerRoute(router, opts) {
    router.updateLatestLocation();
    const next = router.latestLocation;
    const previous = router._committed;
    const previousEnd = router._lifecycleEnd;
    let result;
    try {
        const canonical = router.buildLocation({
            to: next.pathname,
            search: true,
            params: true,
            hash: true,
            state: true,
            _includeValidateSearch: true
        });
        if (next.publicHref !== canonical.publicHref) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$redirect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["redirect"])({
            href: canonical.publicHref || "/"
        });
        const changeInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$router$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocationChangeInfo"])(next, router.stores.resolvedLocation.get());
        router.emit({
            type: "onBeforeNavigate",
            ...changeInfo
        });
        router.emit({
            type: "onBeforeLoad",
            ...changeInfo
        });
        opts?._signal?.throwIfAborted();
        result = await waitFor(executeServerLane(router, next, router.matchRoutes(next), opts?._signal), opts?._signal);
        opts?._signal?.throwIfAborted();
    } catch (cause) {
        opts?._signal?.throwIfAborted();
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$redirect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isRedirect"])(cause)) throw cause;
        cause.options._fromLocation = next;
        result = {
            type: "redirect",
            redirect: router.resolveRedirect(cause)
        };
    }
    router._serverResult = result;
    let nextEnd = 0;
    router.batch(()=>{
        router.stores.location.set(next);
        router.stores.status.set("idle");
        if (result.type === "render") {
            router._committed = result.matches;
            nextEnd = router._lifecycleEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$router$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lifecycleEnd"])(result.matches);
            router.stores.setMatches(result.matches);
            router.stores.resolvedLocation.set(next);
        }
    });
    if (result.type === "render") (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$router$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runRouteLifecycle"])(router, previous, result.matches, previousEnd, nextEnd);
    router._commitPromise?.resolve();
    router._commitPromise = void 0;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/new-process-route-tree.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "buildRouteBranch",
    ()=>buildRouteBranch,
    "findFlatMatch",
    ()=>findFlatMatch,
    "findRouteMatch",
    ()=>findRouteMatch,
    "findSingleMatch",
    ()=>findSingleMatch,
    "parseSegments",
    ()=>parseSegments,
    "processRouteMasks",
    ()=>processRouteMasks,
    "processRouteTree",
    ()=>processRouteTree
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$invariant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/invariant.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/path.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$sieve$2d$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/sieve-cache.js [app-client] (ecmascript)");
;
;
;
;
const SEGMENT_TYPE_INDEX = 4;
const SEGMENT_TYPE_PATHLESS = 5;
function getParamNames(data) {
    const cached = data.names;
    if (cached) return cached;
    const keys = [];
    for (const segment of data)if (typeof segment !== "string") keys.push(segment[1]);
    return data.names = keys;
}
/** Parse one segment for matching and retain the same record for interpolation. */ function parseSegment(path, start, end) {
    const part = path.substring(start, end);
    if (part.charCodeAt(0) === 36) return part.length === 1 ? [
        2,
        "_splat",
        "",
        void 0
    ] : [
        1,
        part.substring(1),
        "",
        ""
    ];
    const open = part.indexOf("{");
    if (open >= 0) {
        const close = part.indexOf("}", open);
        const optional = part.charCodeAt(open + 1) === 45;
        const nameStart = open + (optional ? 3 : 2);
        if (close >= 0 && part.charCodeAt(nameStart - 1) === 36 && (!optional || nameStart < close)) {
            const key = part.substring(nameStart, close);
            return [
                optional ? 3 : key ? 1 : 2,
                key || "_splat",
                part.substring(0, open),
                path.substring(start + close + 1, key ? end : path.length)
            ];
        }
    }
    return part;
}
function parseSegments(defaultCaseSensitive, route, start, node, dynamicListsToSort, parentInterpolation) {
    let cursor = start;
    const path = route.fullPath ?? route.from;
    const options = route.options;
    const length = path.length;
    const literalEnd = path.endsWith("/") ? length - 1 : length;
    const caseSensitive = options?.caseSensitive ?? defaultCaseSensitive;
    const parseParams = options?.params?.parse ?? options?.parseParams;
    let interpolation;
    let literalStart = parentInterpolation ? start - 1 : 0;
    if (!node || path.includes("$")) {
        interpolation = parentInterpolation?.slice() ?? [];
        const tail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["last"])(interpolation);
        if (tail && typeof tail !== "string" && tail[0] === 2) {
            interpolation[interpolation.length - 1] = [
                tail[0],
                tail[1],
                tail[2],
                tail[3] === void 0 ? void 0 : tail[3] + path.substring(start - (path[start - 2] === "/" ? 2 : 1), literalEnd)
            ];
            literalStart = length;
        }
    }
    while(cursor < length){
        const start = cursor;
        const next = path.indexOf("/", start);
        let end = next === -1 ? length : next;
        const segment = parseSegment(path, start, end);
        cursor = end + 1;
        let nextNode;
        if (typeof segment === "string") {
            if (!node) continue;
            let name = segment;
            let staticChildren;
            if (caseSensitive) staticChildren = node.static ??= /* @__PURE__ */ new Map();
            else {
                name = segment.toLowerCase();
                staticChildren = node.staticInsensitive ??= /* @__PURE__ */ new Map();
            }
            const existingNode = staticChildren.get(name);
            if (existingNode) nextNode = existingNode;
            else {
                const next = createSegmentNode(node);
                nextNode = next;
                staticChildren.set(name, next);
            }
        } else {
            const kind = segment[0];
            let prefix = segment[2];
            let suffix = segment[3] ?? "";
            if (kind === 2) {
                end = length;
                cursor = end + 1;
            }
            if (interpolation && literalStart < end) {
                if (literalStart < start - 1) interpolation.push(path.substring(literalStart, start - 1));
                segment[2] = "/" + prefix;
                if (kind === 2 && segment[3] !== void 0 && literalEnd < length) segment[3] = suffix.slice(0, -1);
                interpolation.push(segment);
                literalStart = end;
            }
            if (!node) continue;
            const actuallyCaseSensitive = caseSensitive && !!(prefix || suffix);
            if (!caseSensitive) {
                prefix = prefix.toLowerCase();
                suffix = suffix.toLowerCase();
            }
            const siblings = kind === 1 ? node.dynamic ??= [] : kind === 3 ? node.optional ??= [] : node.wildcard ??= [];
            const existingNode = kind !== 2 && !parseParams && siblings.find((s)=>!s.parse && s.caseSensitive === actuallyCaseSensitive && s.prefix === prefix && s.suffix === suffix);
            if (existingNode) nextNode = existingNode;
            else {
                const next = createSegmentNode(node, kind, actuallyCaseSensitive, prefix, suffix);
                nextNode = next;
                siblings.push(next);
                if (siblings.length === 2) dynamicListsToSort?.push(siblings);
            }
        }
        node = nextNode;
    }
    if (interpolation && literalStart < literalEnd) interpolation.push(path.substring(literalStart, literalEnd));
    const segmentData = interpolation?.slice();
    if (!node) return segmentData;
    if (parseParams && route.children && !route.isRoot && route.id && route.id.charCodeAt(route.id.lastIndexOf("/") + 1) === 95) {
        const pathlessNode = createSegmentNode(node, SEGMENT_TYPE_PATHLESS);
        (node.pathless ??= []).push(pathlessNode);
        node = pathlessNode;
    }
    const isLeaf = (route.path || !route.children) && !route.isRoot;
    if (isLeaf && literalEnd < length) {
        const indexNode = createSegmentNode(node, SEGMENT_TYPE_INDEX);
        node.index = indexNode;
        node = indexNode;
    }
    node.parse = parseParams ?? null;
    node.priority = options?.params?.priority ?? 0;
    if (!node.route) {
        node.data = segmentData;
        if (isLeaf) node.route = route;
    }
    return [
        node,
        cursor,
        segmentData
    ];
}
function sortDynamic(a, b) {
    if (a.parse && !b.parse) return -1;
    if (!a.parse && b.parse) return 1;
    if (a.parse && b.parse && (a.priority || b.priority)) return b.priority - a.priority;
    if (a.prefix && b.prefix && a.prefix !== b.prefix) {
        if (a.prefix.startsWith(b.prefix)) return -1;
        if (b.prefix.startsWith(a.prefix)) return 1;
    }
    if (a.suffix && b.suffix && a.suffix !== b.suffix) {
        if (a.suffix.endsWith(b.suffix)) return -1;
        if (b.suffix.endsWith(a.suffix)) return 1;
    }
    if (a.prefix && !b.prefix) return -1;
    if (!a.prefix && b.prefix) return 1;
    if (a.suffix && !b.suffix) return -1;
    if (!a.suffix && b.suffix) return 1;
    if (a.caseSensitive && !b.caseSensitive) return -1;
    if (!a.caseSensitive && b.caseSensitive) return 1;
    return 0;
}
function createSegmentNode(parent, kind = 0, caseSensitive, prefix, suffix) {
    return {
        kind,
        depth: parent ? parent.depth + 1 : 0,
        pathless: null,
        index: null,
        static: null,
        staticInsensitive: null,
        dynamic: null,
        optional: null,
        wildcard: null,
        route: null,
        data: void 0,
        parent,
        parse: null,
        priority: 0,
        caseSensitive,
        prefix,
        suffix
    };
}
function processRouteMasks(routeList, processedTree) {
    const segmentTree = createSegmentNode();
    const dynamicListsToSort = [];
    function visit(route, start, parentNode, parentInterpolation) {
        const [node, cursor, segments] = parseSegments(false, route, start, parentNode, dynamicListsToSort, parentInterpolation);
        if (route.children) for (const child of route.children)visit(child, cursor, node, segments);
    }
    for (const route of routeList)visit(route, 1, segmentTree);
    for (const nodes of dynamicListsToSort)nodes.sort(sortDynamic);
    processedTree.masksTree = segmentTree;
    processedTree.flatCache = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$sieve$2d$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSieveCache"])(1e3);
}
/**
* Take an arbitrary list of routes, create a tree from them (if it hasn't been created already), and match a path against it.
*/ function findFlatMatch(path, processedTree) {
    path ||= "/";
    const cached = processedTree.flatCache.get(path);
    if (cached !== void 0) return cached;
    const result = findMatch(path, processedTree.masksTree);
    processedTree.flatCache.set(path, result);
    return result;
}
/**
* @deprecated keep until v2 so that `router.matchRoute` can keep not caring about the actual route tree
*/ function findSingleMatch(from, caseSensitive, fuzzy, path, processedTree) {
    from ||= "/";
    path ||= "/";
    const key = caseSensitive ? `case\0${from}` : from;
    let tree = processedTree.singleCache.get(key);
    if (!tree) {
        tree = createSegmentNode();
        parseSegments(caseSensitive, {
            from
        }, 1, tree);
        processedTree.singleCache.set(key, tree);
    }
    return findMatch(path, tree, fuzzy);
}
function findRouteMatch(path, processedTree, fuzzy = false) {
    const key = fuzzy ? path : `nofuzz\0${path}`;
    const cached = processedTree.matchCache.get(key);
    if (cached !== void 0) return cached;
    path ||= "/";
    let result;
    try {
        result = findMatch(path, processedTree.segmentTree, fuzzy);
    } catch (err) {
        if (err instanceof URIError) result = null;
        else throw err;
    }
    if (result) result.branch = buildRouteBranch(result.route);
    processedTree.matchCache.set(key, result);
    return result;
}
/**
* Processes a route tree into a segment trie for efficient path matching.
* Also builds lookup maps for routes by ID and by trimmed full path.
*/ function processRouteTree(routeTree, caseSensitive = false) {
    const segmentTree = createSegmentNode();
    const dynamicListsToSort = [];
    const routesById = {};
    const routesByPath = {};
    let index = 0;
    function visit(route, start, parentNode, parentInterpolation) {
        route.init(index);
        if (route.id in routesById) {
            if ("TURBOPACK compile-time truthy", 1) throw new Error(`Invariant failed: Duplicate routes found with id: ${String(route.id)}`);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$invariant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["invariant"])();
        }
        routesById[route.id] = route;
        if (index !== 0 && route.path) {
            const trimmedFullPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trimPathRight"])(route.fullPath);
            if (!routesByPath[trimmedFullPath] || route.fullPath.endsWith("/")) routesByPath[trimmedFullPath] = route;
        }
        index++;
        const [node, cursor, segments] = parseSegments(caseSensitive, route, start, parentNode, dynamicListsToSort, parentInterpolation);
        route._interpolation = segments;
        if (route.children) for (const child of route.children)visit(child, cursor, node, segments);
    }
    visit(routeTree, 1, segmentTree);
    for (const nodes of dynamicListsToSort)nodes.sort(sortDynamic);
    return {
        processedTree: {
            segmentTree,
            singleCache: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$sieve$2d$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSieveCache"])(1e3),
            matchCache: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$sieve$2d$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSieveCache"])(1e3),
            flatCache: null,
            masksTree: null
        },
        routesById,
        routesByPath
    };
}
function findMatch(path, segmentTree, fuzzy = false) {
    const parts = path.split("/");
    const leaf = getNodeMatch(path, parts, segmentTree, fuzzy);
    if (!leaf) return null;
    const [rawParams] = extractParams(path, parts, leaf);
    return {
        route: leaf.node.route,
        rawParams
    };
}
/**
* This function is "resumable":
* - the `leaf` input can contain `extract` and `rawParams` properties from a previous `extractParams` call
* - the returned `state` can be passed back as `extract` in a future call to continue extracting params from where we left off
*
* Inputs are *not* mutated.
*/ function extractParams(path, parts, leaf) {
    const list = buildBranch(leaf.node);
    const names = leaf.node.data && getParamNames(leaf.node.data);
    const rawParams = Object.create(null);
    /** which segment of the path we're currently processing */ let partIndex = leaf.extract?.part ?? 0;
    /** which node of the route tree branch we're currently processing */ let nodeIndex = leaf.extract?.node ?? 0;
    /** index of the 1st character of the segment we're processing in the path string */ let pathIndex = leaf.extract?.path ?? 0;
    /** Next original parameter name, independent of pathless/static nodes. */ let paramIndex = leaf.extract?.param ?? 0;
    for(; nodeIndex < list.length; partIndex++, nodeIndex++, pathIndex++){
        const node = list[nodeIndex];
        if (node.kind === SEGMENT_TYPE_INDEX) break;
        if (node.kind === SEGMENT_TYPE_PATHLESS) {
            partIndex--;
            pathIndex--;
            continue;
        }
        const part = parts[partIndex];
        const currentPathIndex = pathIndex;
        if (part) pathIndex += part.length;
        if (node.kind === 1 || node.kind === 3) {
            const name = names[paramIndex++];
            if (node.kind === 3 && leaf.skipped & 1 << nodeIndex) {
                partIndex--;
                pathIndex = currentPathIndex - 1;
                continue;
            }
            const value = node.suffix || node.prefix ? part.substring(node.prefix.length, part.length - node.suffix.length) : part;
            if (value || node.kind === 1) rawParams[name] = decodeURIComponent(value);
        } else if (node.kind === 2) {
            const n = node;
            const value = path.substring(currentPathIndex + n.prefix.length, path.length - n.suffix.length);
            const splat = decodeURIComponent(value);
            rawParams["*"] = splat;
            rawParams._splat = splat;
            break;
        }
    }
    if (leaf.rawParams) Object.assign(rawParams, leaf.rawParams);
    return [
        rawParams,
        {
            part: partIndex,
            node: nodeIndex,
            path: pathIndex,
            param: paramIndex
        }
    ];
}
function buildRouteBranch(route) {
    const list = [
        route
    ];
    while(route.parentRoute){
        route = route.parentRoute;
        list.push(route);
    }
    list.reverse();
    return list;
}
function buildBranch(node) {
    const list = Array(node.depth + 1);
    do {
        list[node.depth] = node;
        node = node.parent;
    }while (node)
    return list;
}
function getNodeMatch(path, parts, segmentTree, fuzzy) {
    if (path === "/" && segmentTree.index) return {
        node: segmentTree.index,
        skipped: 0
    };
    const trailingSlash = !(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["last"])(parts);
    const pathIsIndex = trailingSlash && path !== "/";
    const partsLength = parts.length - (trailingSlash ? 1 : 0);
    const stack = [
        {
            node: segmentTree,
            index: 1,
            skipped: 0,
            statics: 0,
            dynamics: 0,
            optionals: 0
        }
    ];
    let bestFuzzy = null;
    let bestMatch = null;
    while(stack.length){
        const frame = stack.pop();
        const { node, index, skipped, statics, dynamics, optionals } = frame;
        let { extract, rawParams } = frame;
        if (node.kind === 2 && node.route && !isFrameMoreSpecific(bestMatch, frame)) continue;
        if (node.parse) {
            if (!validateParseParams(path, parts, frame)) continue;
            rawParams = frame.rawParams;
            extract = frame.extract;
        }
        if (fuzzy && node.route && node.kind !== SEGMENT_TYPE_INDEX && isFrameMoreSpecific(bestFuzzy, frame)) bestFuzzy = frame;
        const isBeyondPath = index === partsLength;
        if (isBeyondPath) {
            if (node.route && (!pathIsIndex || node.kind === SEGMENT_TYPE_INDEX || node.kind === 2) && isFrameMoreSpecific(bestMatch, frame)) bestMatch = frame;
            if (!node.optional && !node.wildcard && !node.index && !node.pathless) continue;
        }
        const part = isBeyondPath ? void 0 : parts[index];
        let lowerPart;
        if (isBeyondPath && node.index) {
            const indexFrame = {
                node: node.index,
                index,
                skipped,
                statics,
                dynamics,
                optionals,
                extract,
                rawParams
            };
            let indexValid = true;
            if (node.index.parse) {
                if (!validateParseParams(path, parts, indexFrame)) indexValid = false;
            }
            if (indexValid) {
                if (!dynamics && !optionals && !skipped && isPerfectStaticMatch(statics, partsLength)) return indexFrame;
                if (isFrameMoreSpecific(bestMatch, indexFrame)) bestMatch = indexFrame;
            }
        }
        if (node.wildcard) for(let i = node.wildcard.length - 1; i >= 0; i--){
            const segment = node.wildcard[i];
            const { prefix, suffix } = segment;
            if (prefix) {
                if (isBeyondPath) continue;
                if (!(segment.caseSensitive ? part : lowerPart ??= part.toLowerCase()).startsWith(prefix)) continue;
            }
            if (suffix) {
                if (isBeyondPath) continue;
                const end = parts.slice(index).join("/");
                const suffixPart = end.slice(-suffix.length);
                if ((segment.caseSensitive ? suffixPart : suffixPart.toLowerCase()) !== suffix || end.length - suffix.length < prefix.length) continue;
            }
            stack.push({
                node: segment,
                index: partsLength,
                skipped,
                statics,
                dynamics,
                optionals,
                extract,
                rawParams
            });
        }
        if (node.optional) {
            const nextSkipped = skipped | 1 << node.depth + 1;
            for(let i = node.optional.length - 1; i >= 0; i--){
                const segment = node.optional[i];
                stack.push({
                    node: segment,
                    index,
                    skipped: nextSkipped,
                    statics,
                    dynamics,
                    optionals,
                    extract,
                    rawParams
                });
            }
            if (!isBeyondPath) for(let i = node.optional.length - 1; i >= 0; i--){
                const segment = node.optional[i];
                const { prefix, suffix } = segment;
                if (prefix || suffix) {
                    const casePart = segment.caseSensitive ? part : lowerPart ??= part.toLowerCase();
                    if (prefix && !casePart.startsWith(prefix)) continue;
                    if (suffix && casePart.indexOf(suffix, casePart.length - suffix.length) < prefix.length) continue;
                }
                stack.push({
                    node: segment,
                    index: index + 1,
                    skipped,
                    statics,
                    dynamics,
                    optionals: optionals + segmentScore(partsLength, index),
                    extract,
                    rawParams
                });
            }
        }
        if (!isBeyondPath && node.dynamic && part) for(let i = node.dynamic.length - 1; i >= 0; i--){
            const segment = node.dynamic[i];
            const { prefix, suffix } = segment;
            if (prefix || suffix) {
                const casePart = segment.caseSensitive ? part : lowerPart ??= part.toLowerCase();
                if (prefix && !casePart.startsWith(prefix)) continue;
                if (suffix && casePart.indexOf(suffix, casePart.length - suffix.length) < prefix.length) continue;
            }
            stack.push({
                node: segment,
                index: index + 1,
                skipped,
                statics,
                dynamics: dynamics + segmentScore(partsLength, index),
                optionals,
                extract,
                rawParams
            });
        }
        if (!isBeyondPath && node.staticInsensitive) {
            const match = node.staticInsensitive.get(lowerPart ??= part.toLowerCase());
            if (match) stack.push({
                node: match,
                index: index + 1,
                skipped,
                statics: statics + segmentScore(partsLength, index),
                dynamics,
                optionals,
                extract,
                rawParams
            });
        }
        if (!isBeyondPath && node.static) {
            const match = node.static.get(part);
            if (match) stack.push({
                node: match,
                index: index + 1,
                skipped,
                statics: statics + segmentScore(partsLength, index),
                dynamics,
                optionals,
                extract,
                rawParams
            });
        }
        if (node.pathless) for(let i = node.pathless.length - 1; i >= 0; i--){
            const segment = node.pathless[i];
            stack.push({
                node: segment,
                index,
                skipped,
                statics,
                dynamics,
                optionals,
                extract,
                rawParams
            });
        }
    }
    if (bestMatch) return bestMatch;
    if (fuzzy && bestFuzzy) {
        let sliceIndex = bestFuzzy.index;
        for(let i = 0; i < bestFuzzy.index; i++)sliceIndex += parts[i].length;
        const splat = sliceIndex === path.length ? "/" : path.slice(sliceIndex);
        bestFuzzy.rawParams ??= Object.create(null);
        bestFuzzy.rawParams["**"] = decodeURIComponent(splat);
        return bestFuzzy;
    }
    return null;
}
function segmentScore(partsLength, index) {
    return 2 ** (partsLength - index - 1);
}
function isPerfectStaticMatch(statics, partsLength) {
    return statics === 2 ** (partsLength - 1) - 1;
}
function validateParseParams(path, parts, frame) {
    let rawParams;
    let state;
    try {
        [rawParams, state] = extractParams(path, parts, frame);
    } catch  {
        return null;
    }
    frame.rawParams = rawParams;
    frame.extract = state;
    if (!frame.node.parse) return true;
    try {
        if (frame.node.parse(rawParams) === false) return null;
    } catch  {}
    return true;
}
function isFrameMoreSpecific(prev, next) {
    if (!prev) return true;
    return next.statics > prev.statics || next.statics === prev.statics && (next.dynamics > prev.dynamics || next.dynamics === prev.dynamics && (next.optionals > prev.optionals || next.optionals === prev.optionals && ((next.node.kind === SEGMENT_TYPE_INDEX) > (prev.node.kind === SEGMENT_TYPE_INDEX) || next.node.kind === SEGMENT_TYPE_INDEX === (prev.node.kind === SEGMENT_TYPE_INDEX) && next.node.depth > prev.node.depth)));
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/not-found.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isNotFound",
    ()=>isNotFound,
    "notFound",
    ()=>notFound
]);
//#region src/not-found.ts
/**
* Create a not-found error object recognized by TanStack Router.
*
* Throw this from loaders/actions to trigger the nearest `notFoundComponent`.
* Use `routeId` to target a specific route's not-found boundary. If `throw`
* is true, the error is thrown instead of returned.
*
* @param options Optional settings including `routeId`, `headers`, and `throw`.
* @returns A not-found error object that can be thrown or returned.
* @link https://tanstack.com/router/latest/docs/router/framework/react/api/router/notFoundFunction
*/ function notFound(options = {}) {
    options.isNotFound = true;
    if (options.throw) throw options;
    return options;
}
/** Determine if a value is a TanStack Router not-found error. */ function isNotFound(obj) {
    return obj?.isNotFound === true;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/path.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "cleanPath",
    ()=>cleanPath,
    "compileDecodeCharMap",
    ()=>compileDecodeCharMap,
    "exactPathTest",
    ()=>exactPathTest,
    "getRouteSegments",
    ()=>getRouteSegments,
    "hasMissingPathParams",
    ()=>hasMissingPathParams,
    "interpolatePath",
    ()=>interpolatePath,
    "joinPaths",
    ()=>joinPaths,
    "removeTrailingSlash",
    ()=>removeTrailingSlash,
    "resolvePath",
    ()=>resolvePath,
    "trimPath",
    ()=>trimPath,
    "trimPathLeft",
    ()=>trimPathLeft,
    "trimPathRight",
    ()=>trimPathRight
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/utils.js [app-client] (ecmascript)");
;
//#region src/path.ts
/** Join path segments, cleaning duplicate slashes between parts. */ function joinPaths(paths) {
    return cleanPath(paths.filter((val)=>{
        return val !== void 0;
    }).join("/"));
}
/** Remove repeated slashes from a path string. */ function cleanPath(path) {
    return path.replace(/\/{2,}/g, "/");
}
/** Trim leading slashes (except preserving root '/'). */ function trimPathLeft(path) {
    return path === "/" ? path : path.replace(/^\/+/, "");
}
/** Trim trailing slashes (except preserving root '/'). */ function trimPathRight(path) {
    const len = path.length;
    return len > 1 && path[len - 1] === "/" ? path.replace(/\/+$/, "") : path;
}
/** Trim both leading and trailing slashes. */ function trimPath(path) {
    return trimPathRight(trimPathLeft(path));
}
/** Remove a trailing slash from value when appropriate for comparisons. */ function removeTrailingSlash(value, basepath) {
    if (value?.endsWith("/") && value !== "/" && value !== `${basepath}/`) return value.slice(0, -1);
    return value;
}
/**
* Compare two pathnames for exact equality after normalizing trailing slashes
* relative to the provided `basepath`.
*/ function exactPathTest(pathName1, pathName2, basepath) {
    return removeTrailingSlash(pathName1, basepath) === removeTrailingSlash(pathName2, basepath);
}
/**
* Resolve a destination path against a base, honoring trailing-slash policy
* and supporting relative segments (`.`/`..`) and absolute `to` values.
*
* Internal: parameters are positional so the router's hot callers pass no
* options object.
*/ function resolvePath(base, to, trailingSlash = "never", cache) {
    if (to.includes("//")) to = cleanPath(to);
    if (to.startsWith("/")) {
        if (to.length === 1 || trailingSlash === "preserve") return to;
        if (trailingSlash === "always") return to.endsWith("/") ? to : `${to}/`;
        return to.endsWith("/") ? to.slice(0, -1) : to;
    }
    const isBase = to === ".";
    let key;
    if (cache) {
        key = isBase ? base : base + "\0" + to;
        const cached = cache.get(key);
        if (cached) return cached;
    }
    let baseSegments;
    if (isBase) baseSegments = base.split("/");
    else {
        if (base.includes("//")) base = cleanPath(base);
        baseSegments = base.split("/");
        while(baseSegments.length > 1 && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["last"])(baseSegments) === "")baseSegments.pop();
        const toSegments = to.split("/");
        for(let index = 0, length = toSegments.length; index < length; index++){
            const value = toSegments[index];
            if (value === "") {
                if (!index) baseSegments = [
                    value
                ];
                else if (index === length - 1) baseSegments.push(value);
            } else if (value === "..") if (baseSegments.length > 1) baseSegments.pop();
            else baseSegments = [
                ""
            ];
            else if (value === ".") {} else baseSegments.push(value);
        }
    }
    if (baseSegments.length > 1) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["last"])(baseSegments) === "") {
            if (trailingSlash === "never") baseSegments.pop();
        } else if (trailingSlash === "always") baseSegments.push("");
    }
    const joined = baseSegments.join("/");
    const result = (isBase ? cleanPath(joined) : joined) || "/";
    if (key && cache) cache.set(key, result);
    return result;
}
/**
* Create a pre-compiled decode config from allowed characters.
* Created once for the router's fixed encoding configuration.
*/ function compileDecodeCharMap(pathParamsAllowedCharacters) {
    const charMap = new Map(pathParamsAllowedCharacters.map((char)=>[
            encodeURIComponent(char),
            char
        ]));
    const regex = new RegExp([
        ...charMap.keys()
    ].join("|").replace(/[.*()]/g, "\\$&"), "g");
    return (encoded)=>encoded.replace(regex, (match)=>charMap.get(match) ?? match);
}
function getRouteSegments(route) {
    return route._interpolation;
}
/** A splat is missing when it has no value; `0` and `false` are stringified like any other param. */ function isMissingSplat(value) {
    return value == null || value === "";
}
/** Devtools checks navigation availability separately from the hot formatter. */ function hasMissingPathParams(segments, params) {
    return segments.some((part)=>{
        if (typeof part === "string") return false;
        const [kind, key] = part;
        return kind === 2 ? isMissingSplat(params[key]) : kind === 1 && !(key in params);
    });
}
function encodeParam(key, value, decoder) {
    if (typeof value !== "string") return "" + (value ?? void 0);
    const splat = key === "_splat";
    if (splat && (!value || /^[a-zA-Z0-9\-._~!/]*$/.test(value))) return value;
    let encoded = encodeURIComponent(value);
    if (splat) encoded = encoded.replaceAll("%2F", "/");
    return decoder ? decoder(encoded) : encoded;
}
/** Substitute current values into parsed segments, optionally collecting raw params. */ function interpolatePath(path, segments, params, decoder, usedParams) {
    const trailingSlash = path.endsWith("/") ? "/" : "";
    let joined = "";
    for (const part of segments){
        if (typeof part === "string") {
            joined += part;
            continue;
        }
        const [kind, key, prefix, rawSuffix] = part;
        const splat = kind === 2;
        const suffix = splat && rawSuffix !== void 0 ? rawSuffix + trailingSlash : rawSuffix;
        let paramValue = params[key];
        if (kind === 3 && paramValue == null) continue;
        if (usedParams) {
            usedParams[key] = paramValue;
            if (splat) usedParams["*"] = paramValue;
        }
        if (splat && isMissingSplat(paramValue)) {
            if (prefix === "/" && !suffix) continue;
            paramValue = "";
        }
        joined += prefix + encodeParam(key, paramValue, decoder) + (suffix || "");
    }
    return joined + trailingSlash || "/";
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/qss.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "decode",
    ()=>decode,
    "encode",
    ()=>encode
]);
//#region src/qss.ts
/**
* Program is a reimplementation of the `qss` package:
* Copyright (c) Luke Edwards luke.edwards05@gmail.com, MIT License
* https://github.com/lukeed/qss/blob/master/license.md
*
* This reimplementation uses modern browser APIs
* (namely URLSearchParams) and TypeScript while still
* maintaining the original functionality and interface.
*
* Update: this implementation has also been mangled to
* fit exactly our use-case (single value per key in encoding).
*/ /**
* Encodes an object into a query string.
* @param obj - The object to encode into a query string.
* @param stringify - An optional custom stringify function.
* @returns The encoded query string.
* @example
* ```
* // Example input: encode({ token: 'foo', key: 'value' })
* // Expected output: "token=foo&key=value"
* ```
*/ function encode(obj, stringify = String) {
    let result;
    for(const key in obj){
        const val = obj[key];
        if (val !== void 0) (result ||= new URLSearchParams()).set(key, stringify(val));
    }
    return result ? result.toString() : "";
}
/**
* Converts a string value to its appropriate type (string, number, boolean).
* @param mix - The string value to convert.
* @returns The converted value.
* @example
* // Example input: toValue("123")
* // Expected output: 123
*/ function toValue(str) {
    if (!str) return "";
    if (str === "false") return false;
    if (str === "true") return true;
    return +str * 0 === 0 && +str + "" === str ? +str : str;
}
/**
* Decodes a query string into an object.
* @param str - The query string to decode.
* @returns The decoded key-value pairs in an object format.
* @example
* // Example input: decode("token=foo&key=value")
* // Expected output: { "token": "foo", "key": "value" }
*/ function decode(str) {
    const searchParams = new URLSearchParams(str);
    const result = Object.create(null);
    for (const [key, value] of searchParams.entries()){
        const previousValue = result[key];
        if (previousValue == null) result[key] = toValue(value);
        else if (Array.isArray(previousValue)) previousValue.push(toValue(value));
        else result[key] = [
            previousValue,
            toValue(value)
        ];
    }
    return result;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/redirect.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isRedirect",
    ()=>isRedirect,
    "isResolvedRedirect",
    ()=>isResolvedRedirect,
    "parseRedirect",
    ()=>parseRedirect,
    "redirect",
    ()=>redirect
]);
//#region src/redirect.ts
/**
* Create a redirect Response understood by TanStack Router.
*
* Use from route `loader`/`beforeLoad` or server functions to trigger a
* navigation. If `throw: true` is set, the redirect is thrown instead of
* returned. External `href` values are classified as full-document
* navigations when the router resolves the redirect.
*
* @param opts Options for the redirect. Common fields:
* - `href`: absolute URL for external redirects.
* - `statusCode`: HTTP status code to use (defaults to 307).
* - `headers`: additional headers to include on the Response.
* - Standard navigation options like `to`, `params`, `search`, `replace`,
*   and `reloadDocument` for internal redirects.
* @returns A Response augmented with router navigation options.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/redirectFunction
*/ function redirect(opts) {
    opts.statusCode = opts.statusCode || opts.code || 307;
    const headers = new Headers(opts.headers);
    if (opts.href && headers.get("Location") === null) headers.set("Location", opts.href);
    const response = new Response(null, {
        status: opts.statusCode,
        headers
    });
    response.options = opts;
    if (opts.throw) throw response;
    return response;
}
/** Check whether a value is a TanStack Router redirect Response. */ function isRedirect(obj) {
    return obj instanceof Response && !!obj.options;
}
/** True if value is a redirect with a resolved `href` location. */ function isResolvedRedirect(obj) {
    return isRedirect(obj) && !!obj.options.href;
}
/** Parse a serialized redirect object back into a redirect Response. */ function parseRedirect(obj) {
    if (obj !== null && typeof obj === "object" && obj.isSerializedRedirect) return redirect(obj);
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/rewrite.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "composeRewrites",
    ()=>composeRewrites,
    "executeRewriteInput",
    ()=>executeRewriteInput,
    "executeRewriteOutput",
    ()=>executeRewriteOutput,
    "rewriteBasepath",
    ()=>rewriteBasepath
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/path.js [app-client] (ecmascript)");
;
//#region src/rewrite.ts
/** Compose multiple rewrite pairs into a single in/out rewrite. */ function composeRewrites(rewrites) {
    return {
        input: ({ url })=>{
            for (const rewrite of rewrites)url = executeRewriteInput(rewrite, url);
            return url;
        },
        output: ({ url })=>{
            for(let i = rewrites.length - 1; i >= 0; i--)url = executeRewriteOutput(rewrites[i], url);
            return url;
        }
    };
}
/** Create a rewrite pair that strips/adds a basepath on input/output. */ function rewriteBasepath(basepath, caseSensitive, rewrite) {
    const trimmedBasepath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trimPath"])(basepath);
    const normalizedBasepath = `/${trimmedBasepath}`;
    const checkBasepath = caseSensitive ? normalizedBasepath : normalizedBasepath.toLowerCase();
    const checkBasepathWithSlash = `${checkBasepath}/`;
    const basepathRewrite = {
        input: ({ url })=>{
            const pathname = caseSensitive ? url.pathname : url.pathname.toLowerCase();
            if (pathname === checkBasepath) url.pathname = "/";
            else if (pathname.startsWith(checkBasepathWithSlash)) url.pathname = url.pathname.slice(normalizedBasepath.length);
            return url;
        },
        output: ({ url })=>{
            url.pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanPath"])(`/${trimmedBasepath}${url.pathname}`);
            return url;
        }
    };
    return rewrite ? {
        input: ({ url })=>executeRewriteInput(rewrite, basepathRewrite.input({
                url
            })),
        output: ({ url })=>basepathRewrite.output({
                url: executeRewriteOutput(rewrite, url)
            })
    } : basepathRewrite;
}
/** Execute a location input rewrite if provided. */ function executeRewriteInput(rewrite, url) {
    const res = rewrite?.input?.({
        url
    });
    if (res) {
        if (typeof res === "string") return new URL(res);
        else if (res instanceof URL) return res;
    }
    return url;
}
/** Execute a location output rewrite if provided. */ function executeRewriteOutput(rewrite, url) {
    const res = rewrite?.output?.({
        url
    });
    if (res) {
        if (typeof res === "string") return new URL(res);
        else if (res instanceof URL) return res;
    }
    return url;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/root.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "rootRouteId",
    ()=>rootRouteId
]);
//#region src/root.ts
/** Stable identifier used for the root route in a route tree. */ const rootRouteId = "__root__";
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/router.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PathParamError",
    ()=>PathParamError,
    "RouterCore",
    ()=>RouterCore,
    "SearchParamError",
    ()=>SearchParamError,
    "defaultSerializeError",
    ()=>defaultSerializeError,
    "getInitialRouterState",
    ()=>getInitialRouterState,
    "getLocationChangeInfo",
    ()=>getLocationChangeInfo,
    "lazyFn",
    ()=>lazyFn,
    "lifecycleEnd",
    ()=>lifecycleEnd,
    "runRouteLifecycle",
    ()=>runRouteLifecycle,
    "trailingSlashOptions",
    ()=>trailingSlashOptions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/path.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$sieve$2d$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/sieve-cache.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$new$2d$process$2d$route$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/new-process-route-tree.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$not$2d$found$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/not-found.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$scroll$2d$restoration$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/scroll-restoration.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$searchParams$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/searchParams.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$root$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/root.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$redirect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/redirect.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/load-client.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$rewrite$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/rewrite.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$stores$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/stores.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$history$40$1$2e$162$2e$4$2f$node_modules$2f40$tanstack$2f$history$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+history@1.162.4/node_modules/@tanstack/history/dist/esm/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$server$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/load-server.js [app-client] (ecmascript)");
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
//#region src/router.ts
function isExternalUrl(url, origin) {
    return url.protocol !== "http:" && url.protocol !== "https:" || url.origin !== origin || !!url.username || !!url.password;
}
function getUrlPath(url) {
    return url.pathname + url.search + url.hash;
}
function routeNeedsLoad(route) {
    return route.options.loader || route.options.beforeLoad || route.lazyFn || route.options.component?.preload || route.options.pendingComponent?.preload;
}
/**
* Convert an unknown error into a minimal, serializable object.
* Includes name and message (and stack in development).
*/ function defaultSerializeError(err) {
    if (err instanceof Error) {
        const obj = {
            name: err.name,
            message: err.message
        };
        if ("TURBOPACK compile-time truthy", 1) obj.stack = err.stack;
        return obj;
    }
    return {
        data: err
    };
}
/** Options for configuring trailing-slash behavior. */ const trailingSlashOptions = {
    always: "always",
    never: "never",
    preserve: "preserve"
};
/**
* Compute whether path, href or hash changed between previous and current
* resolved locations.
*/ function getLocationChangeInfo(location, resolvedLocation) {
    return {
        fromLocation: resolvedLocation,
        toLocation: location,
        pathChanged: resolvedLocation?.pathname !== location.pathname,
        hrefChanged: resolvedLocation?.href !== location.href,
        hashChanged: resolvedLocation?.hash !== location.hash
    };
}
/**
* Return only state owned by the application, excluding volatile history
* bookkeeping. Mask payloads (`__tempLocation`/`__tempKey`) are kept: they
* distinguish otherwise-identical locations.
*/ function _getUserHistoryState({ key: _key, __TSR_key: _tsrKey, __TSR_index: _tsrIndex, __hashScrollIntoViewOptions: _hashScroll, ...state }) {
    return state;
}
function lifecycleEnd(matches) {
    return matches.findIndex((match)=>match.status === "error" || match.status === "notFound" || match._notFound) + 1;
}
/** Run route lifecycle callbacks in leave/enter/stay phases. */ function runRouteLifecycle(router, previous, matches, previousEnd, nextEnd, owner) {
    if (previousEnd) previous = previous.slice(0, previousEnd);
    if (nextEnd) matches = matches.slice(0, nextEnd);
    for (const match of previous){
        if (owner && router._tx !== owner) return;
        if (!matches.some((candidate)=>candidate.routeId === match.routeId)) router.routesById[match.routeId].options.onLeave?.(match);
    }
    for (const match of matches){
        if (owner && router._tx !== owner) return;
        router.routesById[match.routeId].options[previous.some((candidate)=>candidate.routeId === match.routeId) ? "onStay" : "onEnter"]?.(match);
    }
}
/**
* Core, framework-agnostic router engine that powers TanStack Router.
*
* Provides navigation, matching, loading, preloading, caching and event APIs
* used by framework adapters (React/Solid). Prefer framework helpers like
* `createRouter` in app code.
*
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/RouterType
*/ var RouterCore = class {
    /**
	* @deprecated Use the `createRouter` function instead
	*/ constructor(options, getStoreConfig){
        this.tempLocationKey = `${Math.round(Math.random() * 1e7)}`;
        this._scroll = {
            n: true
        };
        this.subscribers = /* @__PURE__ */ new Set();
        this._cache = /* @__PURE__ */ new Map();
        this._committed = [];
        this.startTransition = async (fn)=>{
            fn();
            return false;
        };
        this.update = (newOptions)=>{
            if ("TURBOPACK compile-time truthy", 1) {
                if (newOptions.notFoundRoute) console.warn("The notFoundRoute API is deprecated and will be removed in the next major version. See https://tanstack.com/router/v1/docs/framework/react/guide/not-found-errors#migrating-from-notfoundroute for more info.");
            }
            const prevOptions = this.options;
            this.options = {
                ...prevOptions,
                ...newOptions
            };
            this.isServer = this.options.isServer ?? __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? typeof document === "undefined";
            if (!(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer)) this.staticLocations = /* @__PURE__ */ new WeakMap();
            this.protocolAllowlist = new Set(this.options.protocolAllowlist);
            if (!this.history || this.options.history && this.options.history !== this.history) if (!this.options.history) {
                if (!(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer)) this.history = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$history$40$1$2e$162$2e$4$2f$node_modules$2f40$tanstack$2f$history$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createBrowserHistory"])();
            } else this.history = this.options.history;
            this.origin = this.options.origin;
            if (!this.origin) if (!(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer) && window?.origin && window.origin !== "null") this.origin = window.origin;
            else this.origin = "http://localhost";
            const nextBasepath = this.options.basepath ?? "/";
            const nextRewriteOption = this.options.rewrite;
            const rewriteChanged = this.basepath !== nextBasepath || prevOptions?.rewrite !== nextRewriteOption || prevOptions?.caseSensitive !== this.options.caseSensitive;
            if (rewriteChanged) {
                this.basepath = nextBasepath;
                this.rewrite = nextBasepath !== "/" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trimPath"])(nextBasepath) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$rewrite$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rewriteBasepath"])(nextBasepath, this.options.caseSensitive, nextRewriteOption) : nextRewriteOption;
            }
            if (this.history) this.updateLatestLocation();
            if (this.options.routeTree !== this.routeTree || (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer) && prevOptions?.caseSensitive !== this.options.caseSensitive) {
                this.routeTree = this.options.routeTree;
                let processRouteTreeResult;
                if (("TURBOPACK compile-time value", "development") !== "development" && (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer) && globalThis.__TSR_CACHE__ && globalThis.__TSR_CACHE__.routeTree === this.routeTree && globalThis.__TSR_CACHE__.caseSensitive === this.options.caseSensitive) //TURBOPACK unreachable
                ;
                else {
                    processRouteTreeResult = this.buildRouteTree();
                    if (("TURBOPACK compile-time value", "development") !== "development" && (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer) && globalThis.__TSR_CACHE__ === void 0) //TURBOPACK unreachable
                    ;
                }
                this.setRoutes(processRouteTreeResult);
            }
            if (!this.stores) {
                if (this.latestLocation) {
                    const config = this.getStoreConfig(this);
                    this.batch = config.batch;
                    this.stores = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$stores$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRouterStores"])(this.latestLocation, config);
                    if (!(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$scroll$2d$restoration$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setupScrollRestoration"])(this);
                }
            } else if (rewriteChanged) this.stores.location.set(this.latestLocation);
        };
        this.updateLatestLocation = ()=>{
            this.latestLocation = this.parseLocation(this.history.location, this.latestLocation);
        };
        this.buildRouteTree = ()=>{
            const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$new$2d$process$2d$route$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["processRouteTree"])(this.routeTree, this.options.caseSensitive);
            if (this.options.routeMasks) (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$new$2d$process$2d$route$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["processRouteMasks"])(this.options.routeMasks, result.processedTree);
            return {
                ...result,
                resolvePathCache: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$sieve$2d$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSieveCache"])(1e3)
            };
        };
        this.subscribe = (eventType, fn)=>{
            const listener = {
                eventType,
                fn
            };
            this.subscribers.add(listener);
            return ()=>{
                this.subscribers.delete(listener);
            };
        };
        this.emit = (routerEvent)=>{
            for (const listener of this.subscribers)if (listener.eventType === routerEvent.type) try {
                listener.fn(routerEvent);
            } catch (e) {
                console.error(e);
            }
        };
        this.parseLocation = (locationToParse, previousLocation)=>{
            const parse = ({ pathname, search, hash, href }, state)=>{
                if (!this.rewrite && !/[ \x00-\x1f\x7f\u0080-\uffff]/.test(pathname)) {
                    const parsedSearch = this.options.parseSearch(search);
                    const searchStr = this.options.stringifySearch(parsedSearch);
                    return {
                        href: pathname + searchStr + hash,
                        publicHref: pathname + searchStr + hash,
                        pathname: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["decodePath"])(pathname),
                        external: false,
                        searchStr,
                        search: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nullReplaceEqualDeep"])(previousLocation?.search, parsedSearch),
                        hash: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["decodePath"])(hash.slice(1)),
                        state: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceEqualDeep"])(previousLocation?.state, state)
                    };
                }
                const url = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$rewrite$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["executeRewriteInput"])(this.rewrite, new URL(href, this.origin));
                const parsedSearch = this.options.parseSearch(url.search);
                const searchStr = this.options.stringifySearch(parsedSearch);
                url.search = searchStr;
                return {
                    href: url.href.replace(url.origin, ""),
                    publicHref: href,
                    pathname: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["decodePath"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$history$40$1$2e$162$2e$4$2f$node_modules$2f40$tanstack$2f$history$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeProtocolRelative"])(url.pathname)),
                    external: !!this.rewrite && isExternalUrl(url, this.origin),
                    searchStr,
                    search: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nullReplaceEqualDeep"])(previousLocation?.search, parsedSearch),
                    hash: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["decodePath"])(url.hash.slice(1)),
                    state: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceEqualDeep"])(previousLocation?.state, state)
                };
            };
            const location = parse(locationToParse, locationToParse.state);
            const { __tempLocation, __tempKey } = location.state;
            if (__tempLocation && (!__tempKey || __tempKey === this.tempLocationKey)) {
                const parsedTempLocation = parse(__tempLocation, {
                    ...__tempLocation.state,
                    __tempLocation: void 0,
                    key: location.state.key,
                    __TSR_key: location.state.__TSR_key
                });
                parsedTempLocation.maskedLocation = location;
                return parsedTempLocation;
            }
            return location;
        };
        this.matchRoutes = (pathnameOrNext, locationSearchOrOpts, opts)=>{
            if (typeof pathnameOrNext === "string") return this.matchRoutesInternal({
                pathname: pathnameOrNext,
                search: locationSearchOrOpts
            }, opts);
            return this.matchRoutesInternal(pathnameOrNext, locationSearchOrOpts);
        };
        this.getMatchedRoutes = (pathname)=>{
            const rawParams = Object.create(null);
            const match = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$new$2d$process$2d$route$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findRouteMatch"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trimPathRight"])(pathname), this.processedTree, true);
            if (match) Object.assign(rawParams, match.rawParams);
            return [
                match?.branch || [
                    this.routesById["__root__"]
                ],
                rawParams,
                match?.route
            ];
        };
        this.buildLocation = (opts)=>{
            if (!(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer)) {
                const cached = this.staticLocations.get(opts);
                if (cached) return cached;
            }
            let usedCurrent = false;
            const build = (dest = {})=>{
                if (dest.href) {
                    const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$history$40$1$2e$162$2e$4$2f$node_modules$2f40$tanstack$2f$history$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseHref"])(dest.href, {});
                    dest = {
                        ...dest,
                        to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$rewrite$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["executeRewriteInput"])(this.rewrite, new URL(parsed.pathname, this.origin)).pathname,
                        search: this.options.parseSearch(parsed.search),
                        hash: parsed.hash.slice(1)
                    };
                }
                const currentLocation = dest._fromLocation || this._pendingLocation || this.latestLocation;
                let lightweight;
                const current = ()=>{
                    usedCurrent = true;
                    return currentLocation;
                };
                const currentMatch = ()=>{
                    usedCurrent = true;
                    return lightweight ??= this.matchRoutesLightweight(currentLocation);
                };
                if (("TURBOPACK compile-time value", "development") !== "production" && dest.from && dest._isNavigate) {
                    const [allFromMatches] = this.getMatchedRoutes(dest.from);
                    const [matchedRoutes, fullPath] = currentMatch();
                    const matchedFrom = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findLast"])(matchedRoutes, (d)=>{
                        return comparePaths(d.fullPath, dest.from);
                    });
                    const matchedCurrent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findLast"])(allFromMatches, (d)=>{
                        return comparePaths(d.fullPath, fullPath);
                    });
                    if (!matchedFrom && !matchedCurrent) console.warn(`Could not find match for from: ${dest.from}`);
                }
                const to = dest.to ? `${dest.to}` : ".";
                const nextTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolvePath"])(to[0] === "/" ? "" : dest.unsafeRelative === "path" ? current().pathname : dest.from ?? currentMatch()[1], to, this.options.trailingSlash, this.resolvePathCache);
                const destRoute = this.routesByPath[(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trimPathRight"])(nextTo)];
                const isTemplate = nextTo.includes("$");
                let destRoutes;
                if (destRoute) destRoutes = destRoute._branch ??= (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$new$2d$process$2d$route$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildRouteBranch"])(destRoute);
                else if (isTemplate) destRoutes = [];
                else {
                    const [matchedRoutes, rawParams, foundRoute] = this.getMatchedRoutes(nextTo);
                    destRoutes = matchedRoutes;
                    if (this.options.notFoundRoute && (!foundRoute || foundRoute.path !== "/" && rawParams["**"])) destRoutes = [
                        ...destRoutes,
                        this.options.notFoundRoute
                    ];
                }
                const interpolation = isTemplate ? destRoute?._interpolation ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$new$2d$process$2d$route$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseSegments"])(false, {
                    fullPath: nextTo
                }, 0) : void 0;
                let nextParams;
                for (const route of destRoutes){
                    const fn = route.options.params?.stringify ?? route.options.stringifyParams;
                    if (fn) {
                        const fromParams = currentMatch()[3];
                        nextParams ??= resolveNextParams(dest.params, fromParams);
                        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasKeys"])(nextParams)) break;
                        if (nextParams === fromParams) nextParams = Object.assign((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createNull"])(), nextParams);
                        try {
                            Object.assign(nextParams, fn(nextParams));
                        } catch  {}
                    }
                }
                nextParams ??= resolveNextParams(dest.params, needsInheritedParams(dest.params, interpolation) ? currentMatch()[3] : EMPTY_RECORD);
                const nextPathname = opts.leaveParams ? nextTo : (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$history$40$1$2e$162$2e$4$2f$node_modules$2f40$tanstack$2f$history$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeProtocolRelative"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["decodePath"])(interpolation ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["interpolatePath"])(nextTo, interpolation, nextParams, this.pathParamsDecoder) : nextTo));
                if (("TURBOPACK compile-time value", "development") !== "production" && destRoute && !opts.leaveParams) try {
                    const foundRoute = this.getMatchedRoutes(nextPathname)[2];
                    if (foundRoute?.id !== destRoute.id) console.warn(`Generated path "${nextPathname}" for route "${destRoute.id}" matched route "${foundRoute?.id}" instead. This can happen when multiple route templates resolve to the same URL. Use the route template that matches the intended route, or adjust params.stringify if it changed the target path.`);
                } catch  {}
                const middlewares = getSearchMiddlewares(destRoutes, opts._includeValidateSearch);
                const fromSearch = ()=>{
                    let search = currentMatch()[2];
                    if (opts._includeValidateSearch && this.options.search?.strict) {
                        const validatedSearch = {};
                        destRoutes.forEach((route)=>{
                            if (route.options.validateSearch) try {
                                Object.assign(validatedSearch, validateSearch(route.options.validateSearch, {
                                    ...validatedSearch,
                                    ...search
                                }));
                            } catch  {}
                        });
                        search = validatedSearch;
                    }
                    return search;
                };
                const nextSearch = middlewares.length ? applySearchMiddleware(middlewares, fromSearch(), dest) : dest.search === true ? fromSearch() : typeof dest.search === "function" ? dest.search(fromSearch()) : dest.search || EMPTY_RECORD;
                const searchStr = this.options.stringifySearch(nextSearch);
                const hash = dest.hash === true ? current().hash : typeof dest.hash === "function" ? dest.hash(current().hash) : dest.hash || void 0;
                const hashStr = hash ? `#${hash}` : "";
                const nextState = !dest.state ? EMPTY_RECORD : dest.state === true ? current().state : typeof dest.state === "function" ? dest.state(current().state) : dest.state;
                const fullPath = `${nextPathname}${searchStr}${hashStr}`;
                let href;
                let publicHref;
                let external = false;
                if (this.rewrite) {
                    const url = new URL(fullPath, this.origin);
                    const origin = url.origin;
                    const rewrittenUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$rewrite$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["executeRewriteOutput"])(this.rewrite, url);
                    href = getUrlPath(url);
                    if (isExternalUrl(rewrittenUrl, origin)) {
                        publicHref = rewrittenUrl.href;
                        external = true;
                    } else publicHref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$history$40$1$2e$162$2e$4$2f$node_modules$2f40$tanstack$2f$history$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeProtocolRelative"])(getUrlPath(rewrittenUrl));
                } else {
                    href = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["encodePathLikeUrl"])(fullPath);
                    publicHref = href;
                }
                return {
                    publicHref,
                    href,
                    pathname: nextPathname,
                    search: nextSearch,
                    searchStr,
                    state: nextState,
                    hash: hash ?? "",
                    external,
                    unmaskOnReload: dest.unmaskOnReload
                };
            };
            const next = build(opts);
            if (opts.mask) next.maskedLocation = build({
                from: opts.from,
                ...opts.mask
            });
            else if (this.options.routeMasks) {
                const match = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$new$2d$process$2d$route$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findFlatMatch"])(next.pathname, this.processedTree);
                if (match) {
                    const params = Object.assign((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createNull"])(), match.rawParams);
                    const { from: _from, params: maskParams, ...maskProps } = match.route;
                    const nextParams = resolveNextParams(maskParams, params);
                    next.maskedLocation = build({
                        from: opts.from,
                        ...maskProps,
                        params: nextParams
                    });
                }
            }
            if (!(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer) && !usedCurrent && opts._fromLocation && !next.maskedLocation) this.staticLocations.set(opts, next);
            return next;
        };
        this.commitLocation = async ({ viewTransition, ignoreBlocker, ...next })=>{
            if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer) return;
            const nextLocation = next.maskedLocation ?? next;
            if (nextLocation.external && !(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer)) return documentNavigation(this, nextLocation.publicHref, {
                replace: next.replace,
                ignoreBlocker
            });
            let historyAction;
            const isSameLocation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trimPathRight"])(this.latestLocation.href) === (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trimPathRight"])(next.href) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepEqual"])(_getUserHistoryState(next.state), _getUserHistoryState(this.latestLocation.state));
            const previousCommitPromise = this._commitPromise;
            let resolve;
            const commitPromise = new Promise((done)=>{
                resolve = done;
            });
            commitPromise.resolve = ()=>{
                resolve();
                previousCommitPromise?.resolve();
            };
            this._commitPromise = commitPromise;
            if (isSameLocation) this.load();
            else {
                let { maskedLocation, hashScrollIntoView, ...nextHistory } = next;
                if (maskedLocation) {
                    nextHistory = {
                        ...maskedLocation,
                        state: {
                            ...maskedLocation.state,
                            __tempKey: void 0,
                            __tempLocation: {
                                ...nextHistory,
                                search: nextHistory.searchStr,
                                state: {
                                    ...nextHistory.state,
                                    __tempKey: void 0,
                                    __tempLocation: void 0,
                                    __TSR_key: void 0,
                                    key: void 0
                                }
                            }
                        }
                    };
                    if (nextHistory.unmaskOnReload ?? this.options.unmaskOnReload ?? false) nextHistory.state.__tempKey = this.tempLocationKey;
                }
                nextHistory.state = {
                    ...nextHistory.state,
                    __hashScrollIntoViewOptions: hashScrollIntoView ?? this.options.defaultHashScrollIntoView ?? true
                };
                this.shouldViewTransition = viewTransition;
                historyAction = next.replace ? "REPLACE" : "PUSH";
                this.history[historyAction === "REPLACE" ? "replace" : "push"](nextHistory.publicHref, nextHistory.state, {
                    ignoreBlocker
                });
                if (!this.history.subscribers.size) this.load({
                    action: {
                        type: historyAction
                    }
                });
            }
            this._scroll.n = next.resetScroll ?? true;
            return this._commitPromise;
        };
        this.buildAndCommitLocation = ({ replace, resetScroll, hashScrollIntoView, viewTransition, ignoreBlocker, ...rest } = {})=>{
            if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer) return Promise.resolve();
            const location = this.buildLocation({
                ...rest,
                _includeValidateSearch: true
            });
            this._pendingLocation = location;
            const commitPromise = this.commitLocation({
                ...location,
                viewTransition,
                replace,
                resetScroll,
                hashScrollIntoView,
                ignoreBlocker
            });
            queueMicrotask(()=>{
                if (this._pendingLocation === location) this._pendingLocation = void 0;
            });
            return commitPromise;
        };
        this.navigate = async ({ to, reloadDocument, href, publicHref, ...rest })=>{
            if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer) return;
            const hrefScheme = href ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUrlScheme"])(href) : void 0;
            if (hrefScheme || reloadDocument) {
                if (to !== void 0 || !href) {
                    const location = this.buildLocation({
                        to,
                        ...rest
                    });
                    const publicLocation = location.maskedLocation ?? location;
                    href ??= publicLocation.publicHref;
                    publicHref ??= publicLocation.publicHref;
                }
                const reloadHref = !hrefScheme && publicHref ? publicHref : href;
                return documentNavigation(this, reloadHref, rest);
            }
            return this.buildAndCommitLocation({
                ...rest,
                href,
                to,
                _isNavigate: true
            });
        };
        this.load = async (opts)=>{
            if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$server$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadServerRoute"])(this, opts);
            this.updateLatestLocation();
            if (opts?.action) this._scroll.h = opts.action.type === "PUSH" || opts.action.type === "REPLACE";
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadClientRoute"])(this, opts);
        };
        this.startViewTransition = (fn)=>{
            const shouldViewTransition = this.shouldViewTransition ?? this.options.defaultViewTransition;
            this.shouldViewTransition = void 0;
            if (shouldViewTransition && !(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? typeof document === "undefined") && typeof document.startViewTransition === "function") {
                let startViewTransitionParams;
                if (typeof shouldViewTransition === "object" && window.CSS?.supports?.("selector(:active-view-transition-type(a))")) {
                    const next = this.latestLocation;
                    const prevLocation = this.stores.resolvedLocation.get();
                    const resolvedViewTransitionTypes = typeof shouldViewTransition.types === "function" ? shouldViewTransition.types(getLocationChangeInfo(next, prevLocation)) : shouldViewTransition.types;
                    if (resolvedViewTransitionTypes === false) return fn();
                    startViewTransitionParams = {
                        update: fn,
                        types: resolvedViewTransitionTypes
                    };
                } else startViewTransitionParams = fn;
                return document.startViewTransition(startViewTransitionParams).updateCallbackDone;
            }
            return fn();
        };
        this.invalidate = (opts)=>{
            const committedMatches = this._committed;
            const filter = opts?.filter;
            const preloads = this._preloads;
            const invalidIds = /* @__PURE__ */ new Set();
            const consider = (match)=>{
                if (!filter || filter(match)) invalidIds.add(match.id);
            };
            committedMatches.forEach(consider);
            this._cache.forEach(consider);
            preloads?.forEach((matches)=>matches.forEach(consider));
            this._tx?.[3].forEach(consider);
            const abort = [];
            for (const [controller, matches] of preloads ?? [])if (matches.some((match)=>invalidIds.has(match.id))) {
                preloads.delete(controller);
                abort.push(controller);
            }
            const invalidate = (d)=>{
                if (invalidIds.has(d.id)) {
                    const route = this.routesById[d.routeId];
                    const next = {
                        ...d,
                        invalid: true,
                        ...(opts?.forcePending || d.status === "error" || d.status === "notFound") && routeNeedsLoad(route) ? {
                            status: "pending",
                            error: void 0
                        } : void 0
                    };
                    d._flight = void 0;
                    return next;
                }
                return d;
            };
            this._committed = committedMatches.map(invalidate);
            for (const [id, match] of this._cache)if (invalidIds.has(id)) {
                match.invalid = true;
                if (opts?.forcePending) match.status = "pending";
            }
            for (const id of invalidIds){
                const flight = this._flights?.get(id);
                this._flights?.delete(id);
                if (flight && !flight[2]) abort.push(flight[1]);
            }
            for (const controller of abort)controller.abort();
            this.shouldViewTransition = false;
            return this.load({
                sync: opts?.sync
            });
        };
        this.resolveRedirect = (redirect)=>{
            const options = redirect.options;
            let href = redirect.headers.get("Location") || options.href;
            if (!href) {
                const location = this.buildLocation(options);
                href = (location.maskedLocation ?? location).publicHref || "/";
            }
            let scheme;
            if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["protocolRelativePrefixRegex"].test(href) || (scheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUrlScheme"])(href)) && !this.protocolAllowlist.has(scheme)) throw new Error(("TURBOPACK compile-time truthy", 1) ? `Redirect blocked: unsafe protocol in href "${href}". Allowed protocols: ${Array.from(this.protocolAllowlist).join(", ")}.` : "TURBOPACK unreachable");
            if (scheme === "http:" || scheme === "https:") {
                const url = new URL(href);
                if (url.pathname.startsWith("//")) href = url.href;
                else if (!isExternalUrl(url, this.origin)) {
                    href = getUrlPath(url);
                    scheme = void 0;
                }
            }
            if (scheme) options.reloadDocument = true;
            options.href = href;
            redirect.headers.set("Location", href);
            return redirect;
        };
        this.clearCache = (opts)=>{
            const cached = this._cache;
            const preloads = this._preloads;
            const filter = opts?.filter;
            const discarded = [];
            const discardedIds = [];
            for (const [id, match] of cached)if (!filter || filter(match)) {
                discardedIds.push(id);
                discarded.push(match);
            }
            const abort = [];
            for (const [controller, matches] of preloads ?? [])if (!filter || matches.some(filter)) {
                abort.push(controller);
                discarded.push(...matches);
            }
            for (const id of discardedIds)cached.delete(id);
            for (const controller of abort)preloads.delete(controller);
            for (const match of discarded){
                const flight = match._flight;
                match._flight = void 0;
                if (flight && !--flight[2]) {
                    if (this._flights?.get(match.id) === flight) this._flights.delete(match.id);
                    abort.push(flight[1]);
                }
            }
            for (const controller of abort)controller.abort();
        };
        this.loadRouteChunk = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadRouteChunk"];
        this.preloadRoute = (opts)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["preloadClientRoute"])(this, opts);
        this.matchRoute = (location, opts)=>{
            const matchLocation = {
                ...location,
                to: location.to ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolvePath"])(location.from || "", location.to, this.options.trailingSlash, this.resolvePathCache) : void 0,
                params: location.params || {},
                leaveParams: true
            };
            const next = this.buildLocation(matchLocation);
            const isPending = this.stores.status.get() === "pending";
            if (opts?.pending && !isPending) return false;
            const baseLocation = opts?.pending ?? !isPending ? this.latestLocation : this.stores.resolvedLocation.get() || this.stores.location.get();
            const match = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$new$2d$process$2d$route$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSingleMatch"])(next.pathname, opts?.caseSensitive ?? false, opts?.fuzzy ?? false, baseLocation.pathname, this.processedTree);
            if (!match) return false;
            if (location.params) {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepEqual"])(match.rawParams, location.params, true)) return false;
            }
            if (opts?.includeSearch ?? true) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deepEqual"])(baseLocation.search, next.search, true) ? match.rawParams : false;
            return match.rawParams;
        };
        this.getStoreConfig = getStoreConfig;
        if (options.pathParamsAllowedCharacters?.length) this.pathParamsDecoder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["compileDecodeCharMap"])(options.pathParamsAllowedCharacters);
        this.update({
            defaultPreloadDelay: 50,
            defaultPendingMs: 1e3,
            defaultPendingMinMs: 500,
            context: void 0,
            ...options,
            caseSensitive: options.caseSensitive ?? false,
            notFoundMode: options.notFoundMode ?? "fuzzy",
            stringifySearch: options.stringifySearch ?? __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$searchParams$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultStringifySearch"],
            parseSearch: options.parseSearch ?? __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$searchParams$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultParseSearch"],
            protocolAllowlist: options.protocolAllowlist ?? __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_PROTOCOL_ALLOWLIST"]
        });
        if (!(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? typeof document === "undefined")) self.__TSR_ROUTER__ = this;
    }
    isShell() {
        return !!this.options.isShell;
    }
    get state() {
        return this.stores.__store.get();
    }
    setRoutes(caches) {
        Object.assign(this, caches);
        this.lightweightCache = /* @__PURE__ */ new WeakMap();
        if (!(__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer)) this.staticLocations = /* @__PURE__ */ new WeakMap();
        const notFoundRoute = this.options.notFoundRoute;
        if (notFoundRoute) {
            notFoundRoute.init(99999999999);
            if (this.routesById[notFoundRoute.id] !== notFoundRoute) notFoundRoute._interpolation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$new$2d$process$2d$route$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseSegments"])(false, notFoundRoute, 0);
            this.routesById[notFoundRoute.id] = notFoundRoute;
        }
    }
    matchRoutesInternal(next, opts) {
        const [initialMatchedRoutes, rawParams, foundRoute] = this.getMatchedRoutes(next.pathname);
        let matchedRoutes = initialMatchedRoutes;
        let isGlobalNotFound = false;
        if (foundRoute ? foundRoute.path !== "/" && rawParams["**"] : (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trimPathRight"])(next.pathname)) if (this.options.notFoundRoute) matchedRoutes = [
            ...matchedRoutes,
            this.options.notFoundRoute
        ];
        else isGlobalNotFound = true;
        const _notFoundRouteId = isGlobalNotFound ? findGlobalNotFoundRouteId(this.options.notFoundMode, matchedRoutes) : void 0;
        const matches = new Array(matchedRoutes.length);
        const committed = this._committed;
        const previousAt = (route, index)=>{
            const match = committed[index];
            return match?.routeId === route.id ? match : route === this.options.notFoundRoute ? committed.find((candidate)=>candidate.routeId === route.id) : void 0;
        };
        let strictParams;
        for(let index = 0; index < matchedRoutes.length; index++){
            const route = matchedRoutes[index];
            const parentMatch = matches[index - 1];
            let preMatchSearch;
            let strictMatchSearch;
            let searchError;
            {
                const parentSearch = parentMatch?.search ?? next.search;
                const parentStrictSearch = parentMatch?._strictSearch ?? void 0;
                try {
                    const strictSearch = validateSearch(route.options.validateSearch, {
                        ...parentSearch
                    }) ?? void 0;
                    preMatchSearch = {
                        ...parentSearch,
                        ...strictSearch
                    };
                    strictMatchSearch = {
                        ...parentStrictSearch,
                        ...strictSearch
                    };
                } catch (err) {
                    let searchParamError = err;
                    if (!(err instanceof SearchParamError)) searchParamError = new SearchParamError(err.message, {
                        cause: err
                    });
                    if (opts?.throwOnError) throw searchParamError;
                    preMatchSearch = parentSearch;
                    strictMatchSearch = {};
                    searchError = searchParamError;
                }
            }
            let loaderDeps = "";
            let loaderDepsHash = "";
            try {
                loaderDeps = route.options.loaderDeps?.({
                    search: preMatchSearch
                }) ?? "";
                loaderDepsHash = loaderDeps ? JSON.stringify(loaderDeps) || "" : "";
            } catch (cause) {
                if (opts?.throwOnError) throw cause;
                searchError ??= cause;
            }
            const usedParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createNull"])();
            const interpolatedPath = route._interpolation ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$path$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["interpolatePath"])(route.fullPath, route._interpolation, rawParams, this.pathParamsDecoder, usedParams) : route.fullPath;
            const matchId = route.id + interpolatedPath + loaderDepsHash;
            const previousMatch = previousAt(route, index);
            const existingMatch = ("TURBOPACK compile-time value", "development") !== "production" && opts?._rematerialize ? void 0 : this._cache.get(matchId) ?? (previousMatch?.id === matchId ? previousMatch : void 0);
            strictParams = existingMatch?._strictParams ?? Object.assign(usedParams, strictParams);
            let paramsError;
            if (!existingMatch) try {
                extractStrictParams(route, strictParams);
            } catch (err) {
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$not$2d$found$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isNotFound"])(err) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$redirect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isRedirect"])(err)) paramsError = err;
                else paramsError = new PathParamError(err.message, {
                    cause: err
                });
                if (opts?.throwOnError) throw paramsError;
            }
            const cause = previousMatch ? "stay" : "enter";
            let match;
            if (existingMatch) match = {
                ...existingMatch,
                cause,
                search: previousMatch ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nullReplaceEqualDeep"])(previousMatch.search, preMatchSearch) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nullReplaceEqualDeep"])(existingMatch.search, preMatchSearch),
                _strictSearch: strictMatchSearch,
                searchError
            };
            else {
                const status = routeNeedsLoad(route) ? "pending" : "success";
                match = {
                    id: matchId,
                    ssr: __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? this.isServer ? void 0 : route.options.ssr,
                    index,
                    routeId: route.id,
                    params: previousMatch?.params ?? strictParams,
                    _strictParams: strictParams,
                    pathname: interpolatedPath,
                    updatedAt: Date.now(),
                    search: previousMatch ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nullReplaceEqualDeep"])(previousMatch.search, preMatchSearch) : preMatchSearch,
                    _strictSearch: strictMatchSearch,
                    searchError,
                    status,
                    isFetching: false,
                    error: void 0,
                    paramsError,
                    context: {},
                    abortController: opts?._controller ?? new AbortController(),
                    cause,
                    loaderDeps: previousMatch ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceEqualDeep"])(previousMatch.loaderDeps, loaderDeps) : loaderDeps,
                    invalid: false,
                    preload: false,
                    staticData: route.options.staticData || {},
                    fullPath: route.fullPath
                };
            }
            const _notFound = _notFoundRouteId === route.id;
            if (match._notFound && !_notFound) match.error = void 0;
            match._notFound = _notFound;
            matches[index] = match;
        }
        for(let index = 0; index < matches.length; index++){
            const match = matches[index];
            match.params = match.cause === "stay" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nullReplaceEqualDeep"])(match.params, strictParams) : strictParams;
            if (opts?._controller) match.context = {};
        }
        return matches;
    }
    /**
	* Lightweight route matching for buildLocation.
	* Only computes fullPath, accumulated search, and params - skipping expensive
	* operations like AbortController, loaderDeps, and full match objects.
	*/ matchRoutesLightweight(location) {
        const lastRouteId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["last"])(this.stores.ids.get());
        const lastStateMatch = lastRouteId ? this.stores.byRoute.get(lastRouteId).get() : void 0;
        const lastStateMatchId = lastStateMatch?.id;
        const cached = this.lightweightCache.get(location);
        if (cached && cached[0] === lastStateMatchId) return cached[1];
        const [matchedRoutes, rawParams] = this.getMatchedRoutes(location.pathname);
        const lastRoute = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["last"])(matchedRoutes);
        const accumulatedSearch = {
            ...location.search
        };
        for (const route of matchedRoutes)try {
            Object.assign(accumulatedSearch, validateSearch(route.options.validateSearch, accumulatedSearch));
        } catch  {}
        const canReuseParams = lastStateMatch && lastStateMatch.routeId === lastRoute.id && lastStateMatch.pathname === location.pathname;
        let params;
        if (canReuseParams) params = lastStateMatch.params;
        else {
            const strictParams = rawParams;
            for (const route of matchedRoutes)try {
                extractStrictParams(route, strictParams);
            } catch  {}
            params = strictParams;
        }
        const result = [
            matchedRoutes,
            lastRoute.fullPath,
            accumulatedSearch,
            params
        ];
        this.lightweightCache.set(location, [
            lastStateMatchId,
            result
        ]);
        return result;
    }
};
async function documentNavigation(router, href, { replace, ignoreBlocker }) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDangerousProtocol"])(href, router.protocolAllowlist)) {
        if ("TURBOPACK compile-time truthy", 1) console.warn(`Blocked navigation to dangerous protocol: ${href}`);
        return;
    }
    if (!ignoreBlocker) {
        const blockers = router.history._getBlockers();
        for (const blocker of blockers)if (blocker?.blockerFn) {
            if (await blocker.blockerFn({
                currentLocation: router.history.location,
                nextLocation: router.history.location,
                action: replace ? "REPLACE" : "PUSH"
            })) return;
        }
    }
    router.history._ignoreNextBeforeUnload?.(href);
    if (replace) window.location.replace(href);
    else window.location.href = href;
}
/**
* In non-production environments,
* augment the RouterCore class with a `_refreshRoute` method
* dedicated to HMR.
*/ if ("TURBOPACK compile-time truthy", 1) {
    RouterCore.prototype._replaceRouteChunk = __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replaceRouteChunk"];
    RouterCore.prototype._refreshRoute = async function() {
        this._serverResult = void 0;
        this.updateLatestLocation();
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$load$2d$client$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["refreshClientRoute"])(this);
    };
}
/** Error thrown when search parameter validation fails. */ var SearchParamError = class extends Error {
};
/** Error thrown when path parameter parsing/validation fails. */ var PathParamError = class extends Error {
};
const normalize = (str)=>str.endsWith("/") && str.length > 1 ? str.slice(0, -1) : str;
function comparePaths(a, b) {
    return normalize(a) === normalize(b);
}
/**
* Lazily import a module function and forward arguments to it, retaining
* parameter and return types for the selected export key.
*/ function lazyFn(fn, key) {
    return async (...args)=>{
        return (await fn())[key || "default"](...args);
    };
}
/** Create an initial RouterState from a parsed location. */ function getInitialRouterState(location) {
    return {
        isLoading: false,
        status: "idle",
        resolvedLocation: void 0,
        location,
        matches: []
    };
}
function validateSearch(validateSearch, input) {
    if (validateSearch == null) return {};
    if ("~standard" in validateSearch) {
        const result = validateSearch["~standard"].validate(input);
        if (result instanceof Promise) throw new SearchParamError("Async validation not supported");
        if (result.issues) throw new SearchParamError(JSON.stringify(result.issues, void 0, 2), {
            cause: result
        });
        return result.value;
    }
    if ("parse" in validateSearch) return validateSearch.parse(input);
    if (typeof validateSearch === "function") return validateSearch(input);
    return {};
}
function resolveNextParams(spec, base) {
    if (spec === void 0 || spec === true) return base;
    const next = Object.create(null);
    if (spec === false || spec === null) return next;
    if (typeof spec === "function") {
        Object.assign(next, base);
        return Object.assign(next, spec(next));
    }
    return Object.assign(next, base, spec);
}
function needsInheritedParams(spec, interpolation) {
    if (typeof spec === "function") return true;
    if (!interpolation || spec === false || spec === null) return false;
    return spec === void 0 || spec === true || interpolation.some((part)=>typeof part !== "string" && !__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasOwn"].call(spec, part[1]));
}
const EMPTY_RECORD = Object.freeze({});
function getSearchMiddlewares(destRoutes, includeValidateSearch) {
    const middlewares = [];
    for(let i = 0; i < destRoutes.length; i++){
        const routeOptions = destRoutes[i].options;
        if ("search" in routeOptions) {
            if (routeOptions.search?.middlewares) middlewares.push(...routeOptions.search.middlewares);
        } else if (routeOptions.preSearchFilters || routeOptions.postSearchFilters) {
            const legacyMiddleware = ({ search, next })=>{
                const result = next(routeOptions.preSearchFilters ? routeOptions.preSearchFilters.reduce((prev, next)=>next(prev), search) : search);
                return routeOptions.postSearchFilters ? routeOptions.postSearchFilters.reduce((prev, next)=>next(prev), result) : result;
            };
            middlewares.push(legacyMiddleware);
        }
        const routeValidateSearch = routeOptions.validateSearch;
        if (includeValidateSearch && routeValidateSearch) {
            const validate = ({ search, next, meta })=>{
                const result = next(search);
                try {
                    const validated = validateSearch(routeValidateSearch, result);
                    if (meta && validated) {
                        for(const key in validated)if (!(key in result)) (meta.defaulted ||= /* @__PURE__ */ new Map()).set(key, validated[key]);
                    }
                    return {
                        ...result,
                        ...validated
                    };
                } catch  {}
                return result;
            };
            middlewares.push(validate);
        }
    }
    return middlewares;
}
function applySearchMiddleware(middlewares, search, dest) {
    const applyNext = (index, currentSearch, meta)=>{
        if (index >= middlewares.length) {
            if (!dest.search) return {};
            if (dest.search === true) return currentSearch;
            const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["functionalUpdate"])(dest.search, currentSearch);
            if (meta) meta.explicit = result;
            return result;
        }
        const next = (newSearch, collectMeta)=>{
            if (collectMeta) {
                const nextMeta = meta || {};
                return {
                    search: applyNext(index + 1, newSearch, nextMeta),
                    meta: nextMeta
                };
            }
            return applyNext(index + 1, newSearch, meta);
        };
        return middlewares[index]({
            search: currentSearch,
            next,
            meta
        });
    };
    return applyNext(0, search);
}
function findGlobalNotFoundRouteId(notFoundMode, routes) {
    if (notFoundMode !== "root") {
        let fallback;
        for(let i = routes.length - 1; i >= 0; i--){
            const route = routes[i];
            if (route.options.notFoundComponent) return route.id;
            fallback ||= route.children && route.id;
        }
        if (fallback) return fallback;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$root$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rootRouteId"];
}
function extractStrictParams(route, accumulatedParams) {
    const parseParams = route.options.params?.parse ?? route.options.parseParams;
    if (parseParams) Object.assign(accumulatedParams, parseParams(accumulatedParams));
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/scroll-restoration.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "defaultGetScrollRestorationKey",
    ()=>defaultGetScrollRestorationKey,
    "getElementScrollRestorationEntry",
    ()=>getElementScrollRestorationEntry,
    "setupScrollRestoration",
    ()=>setupScrollRestoration,
    "storageKey",
    ()=>storageKey
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-client] (ecmascript) <locals>");
;
//#region src/scroll-restoration.ts
function getSafeSessionStorage() {
    try {
        return sessionStorage;
    } catch  {
        return;
    }
}
const storageKey = "tsr-scroll-restoration-v1_3";
const safeSessionStorage = getSafeSessionStorage();
function createScrollRestorationCache() {
    try {
        return JSON.parse(safeSessionStorage?.getItem("tsr-scroll-restoration-v1_3") || "{}");
    } catch  {
        return {};
    }
}
const scrollRestorationCache = /* @__PURE__ */ createScrollRestorationCache();
const scrollRestorationIdAttribute = "data-scroll-restoration-id";
/**
* The default `getKey` function for `useScrollRestoration`.
* It returns the `key` from the location state or the `href` of the location.
*
* The `location.href` is used as a fallback to support the use case where the location state is not available like the initial render.
*/ const defaultGetScrollRestorationKey = (location)=>{
    return location.state.__TSR_key || location.href;
};
function getScrollRestorationSelector(element) {
    const attrId = element.getAttribute(scrollRestorationIdAttribute);
    if (attrId) return `[${scrollRestorationIdAttribute}="${attrId}"]`;
    let selector = "";
    let el = element;
    let parent;
    while(parent = el.parentNode){
        let index = 1;
        let sibling = el;
        while(sibling = sibling.previousElementSibling)index++;
        const part = `${el.localName}:nth-child(${index})`;
        selector = selector ? `${part} > ${selector}` : part;
        el = parent;
    }
    return selector;
}
function getElementScrollRestorationEntry(router, options) {
    const entries = scrollRestorationCache[(options.getKey || defaultGetScrollRestorationKey)(router.latestLocation)];
    if (!entries) return;
    if (options.id) return entries[`[${scrollRestorationIdAttribute}="${options.id}"]`];
    const element = options.getElement?.();
    if (!element) return;
    return entries[element === window ? windowScrollTarget : getScrollRestorationSelector(element)];
}
let ignoreScroll = false;
const windowScrollTarget = "window";
function getElement(selector) {
    try {
        return typeof selector === "function" ? selector() : document.querySelector(selector);
    } catch  {}
}
function getScrollToTopElements(scrollToTopSelectors) {
    const elements = /* @__PURE__ */ new Set();
    for (const selector of scrollToTopSelectors){
        if (selector === windowScrollTarget) continue;
        const element = getElement(selector);
        if (element) elements.add(element);
    }
    return elements;
}
function setupScrollRestoration(router, force) {
    const shouldSetupScrollRestoration = force ?? router.options.scrollRestoration;
    const scroll = router._scroll;
    if (shouldSetupScrollRestoration) scroll.e = true;
    if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"] ?? router.isServer) return;
    const getKey = router.options.getScrollRestorationKey || defaultGetScrollRestorationKey;
    const trackedScrollTargets = /* @__PURE__ */ new Set();
    const snapshotCurrentScrollTargets = (restoreKey)=>{
        const keyEntry = scrollRestorationCache[restoreKey] ||= {};
        for (const target of trackedScrollTargets)if (target === document) keyEntry[windowScrollTarget] = {
            scrollX,
            scrollY
        };
        else if (target.isConnected) keyEntry[getScrollRestorationSelector(target)] = {
            scrollX: target.scrollLeft,
            scrollY: target.scrollTop
        };
    };
    if (shouldSetupScrollRestoration && !scroll.s) {
        scroll.s = true;
        ignoreScroll = false;
        history.scrollRestoration = "manual";
        document.addEventListener("scroll", (event)=>{
            if (ignoreScroll) return;
            trackedScrollTargets.add(event.target);
        }, true);
        router.subscribe("onBeforeLoad", (event)=>{
            if (event.fromLocation) snapshotCurrentScrollTargets(getKey(event.fromLocation));
            trackedScrollTargets.clear();
        });
        addEventListener("pagehide", ()=>{
            history.scrollRestoration = "auto";
            snapshotCurrentScrollTargets(getKey(router.stores.resolvedLocation.get() ?? router.stores.location.get()));
            try {
                safeSessionStorage?.setItem(storageKey, JSON.stringify(scrollRestorationCache));
            } catch  {
                if ("TURBOPACK compile-time truthy", 1) console.warn("[ts-router] Could not persist scroll restoration state to sessionStorage.");
            }
        });
        addEventListener("pageshow", (event)=>{
            if (event.persisted) history.scrollRestoration = "manual";
        });
    }
    if (scroll.r) return;
    scroll.r = true;
    router.subscribe("onRendered", (event)=>{
        const behavior = router.options.scrollRestorationBehavior;
        const scrollToTopSelectors = router.options.scrollToTopSelectors;
        const shouldResetScroll = scroll.n;
        const hashNavigation = scroll.h;
        let scrollToTopElements;
        trackedScrollTargets.clear();
        scroll.n = true;
        scroll.h = false;
        if (typeof router.options.scrollRestoration === "function" && !router.options.scrollRestoration({
            location: router.latestLocation
        })) return;
        const cacheKey = getKey(event.toLocation);
        const fromCacheKey = event.fromLocation && getKey(event.fromLocation);
        if (scroll.e && fromCacheKey && fromCacheKey !== cacheKey) {
            const fromElementEntries = scrollRestorationCache[fromCacheKey];
            if (fromElementEntries) {
                let toElementEntries = scrollRestorationCache[cacheKey];
                for(const elementSelector in fromElementEntries){
                    if (elementSelector === windowScrollTarget) {
                        if (shouldResetScroll) continue;
                    } else {
                        const element = getElement(elementSelector);
                        if (!element) continue;
                        if (shouldResetScroll && scrollToTopSelectors) {
                            scrollToTopElements ??= getScrollToTopElements(scrollToTopSelectors);
                            if (scrollToTopElements.has(element)) continue;
                        }
                    }
                    if (!toElementEntries) toElementEntries = scrollRestorationCache[cacheKey] = {};
                    toElementEntries[elementSelector] ??= fromElementEntries[elementSelector];
                }
            }
        }
        ignoreScroll = true;
        try {
            const hash = event.toLocation.hash;
            const hashScrollIntoViewOptions = event.toLocation.state.__hashScrollIntoViewOptions ?? true;
            let windowRestored = false;
            if (shouldResetScroll) {
                if (!hash && scrollToTopSelectors) scrollToTopElements ??= getScrollToTopElements(scrollToTopSelectors);
                const skipWindowRestore = hash && hashScrollIntoViewOptions && hashNavigation;
                const elementEntries = scroll.e ? scrollRestorationCache[cacheKey] : void 0;
                if (elementEntries) for(const elementSelector in elementEntries){
                    const { scrollX: scrollX1, scrollY: scrollY1 } = elementEntries[elementSelector];
                    if (elementSelector === windowScrollTarget) {
                        if (skipWindowRestore) continue;
                        scrollTo({
                            top: scrollY1,
                            left: scrollX1,
                            behavior
                        });
                        windowRestored = true;
                    } else {
                        const element = getElement(elementSelector);
                        if (element) {
                            element.scrollLeft = scrollX1;
                            element.scrollTop = scrollY1;
                            scrollToTopElements?.delete(element);
                        }
                    }
                }
                if (!hash) {
                    const scrollOptions = {
                        top: 0,
                        left: 0,
                        behavior
                    };
                    if (!windowRestored) scrollTo(scrollOptions);
                    if (scrollToTopElements) for (const element of scrollToTopElements)element.scrollTo(scrollOptions);
                }
            }
            if (!windowRestored && hash && hashScrollIntoViewOptions) document.getElementById(hash)?.scrollIntoView(hashScrollIntoViewOptions);
        } finally{
            ignoreScroll = false;
        }
    });
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/searchParams.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "defaultParseSearch",
    ()=>defaultParseSearch,
    "defaultStringifySearch",
    ()=>defaultStringifySearch,
    "parseSearchWith",
    ()=>parseSearchWith,
    "stringifySearchWith",
    ()=>stringifySearchWith
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$qss$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/qss.js [app-client] (ecmascript)");
;
//#region src/searchParams.ts
const jsonStart = /^(?:\s|["[{\d-]|fa|nu|tr)/;
/** Default `parseSearch` that strips leading '?' and JSON-parses values. */ const defaultParseSearch = parseSearchWith(JSON.parse);
/** Default `stringifySearch` using JSON.stringify for complex values. */ const defaultStringifySearch = stringifySearchWith(JSON.stringify, JSON.parse);
/**
* Build a `parseSearch` function using a provided JSON-like parser.
*
* The returned function strips a leading `?`, decodes values, and attempts to
* JSON-parse string values using the given `parser`.
*
* @param parser Function to parse a string value (e.g. `JSON.parse`).
* @returns A `parseSearch` function compatible with `Router` options.
* @link https://tanstack.com/router/latest/docs/framework/react/guide/custom-search-param-serialization
*/ function parseSearchWith(parser) {
    const isJsonParser = parser === JSON.parse;
    return (searchStr)=>{
        if (searchStr[0] === "?") searchStr = searchStr.substring(1);
        const query = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$qss$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["decode"])(searchStr);
        for(const key in query){
            const value = query[key];
            if (typeof value === "string") {
                if (isJsonParser && !jsonStart.test(value)) continue;
                try {
                    query[key] = parser(value);
                } catch (_err) {}
            }
        }
        return query;
    };
}
/**
* Build a `stringifySearch` function using a provided serializer.
*
* Non-primitive values are serialized with `stringify`. If a `parser` is
* supplied, string values that are parseable are re-serialized to ensure
* symmetry with `parseSearch`.
*
* @param stringify Function to serialize a value (e.g. `JSON.stringify`).
* @param parser Optional parser to detect parseable strings.
* @returns A `stringifySearch` function compatible with `Router` options.
* @link https://tanstack.com/router/latest/docs/framework/react/guide/custom-search-param-serialization
*/ function stringifySearchWith(stringify, parser) {
    const isJsonParser = parser === JSON.parse;
    function stringifyValue(val) {
        if (val && typeof val === "object") try {
            return stringify(val);
        } catch (_err) {}
        else if (parser && typeof val === "string") {
            if (isJsonParser && !jsonStart.test(val)) return val;
            try {
                parser(val);
                return stringify(val);
            } catch (_err) {}
        }
        return val;
    }
    return (search)=>{
        const searchStr = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$qss$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["encode"])(search, stringifyValue);
        return searchStr ? `?${searchStr}` : "";
    };
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/sieve-cache.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createSieveCache",
    ()=>createSieveCache
]);
//#region src/sieve-cache.ts
/**
* A fixed-capacity cache using the SIEVE eviction algorithm
* (https://cachemon.github.io/SIEVE-website/).
*
* Entries live in the Map's FIFO insertion order; a hit only flips a `visited`
* bit instead of relinking the entry, which makes `get` (by far the hottest
* operation here) one `Map.get` plus a boolean store. Eviction sweeps a `hand`
* from the oldest entry towards the newest, clearing `visited` bits until it
* finds an unvisited entry to drop, so entries touched since the last sweep
* survive one more round. This keeps LRU-like hit ratios while being
* scan-resistant.
*/ function createSieveCache(max) {
    const cache = /* @__PURE__ */ new Map();
    let hand;
    let newest;
    return {
        get (key) {
            const entry = cache.get(key);
            if (!entry) return;
            entry.visited = true;
            return entry.value;
        },
        set (key, value) {
            const existing = cache.get(key);
            if (existing) {
                existing.value = value;
                return;
            }
            if (cache.size >= max) {
                let node = hand?.next().value;
                while(!node || node.visited){
                    if (node) node.visited = false;
                    else hand = cache.values();
                    node = hand.next().value;
                }
                if (node === newest) hand = void 0;
                cache.delete(node.key);
            }
            const entry = {
                key,
                value,
                visited: false
            };
            newest = entry;
            cache.set(key, entry);
        },
        clear () {
            cache.clear();
            hand = void 0;
            newest = void 0;
        }
    };
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/ssr/ssr-match-id.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "dehydrateSsrMatchId",
    ()=>dehydrateSsrMatchId,
    "hydrateSsrMatchId",
    ()=>hydrateSsrMatchId
]);
//#region src/ssr/ssr-match-id.ts
function dehydrateSsrMatchId(id) {
    return id.replaceAll("~", "~~").replaceAll("\0", "~0").replaceAll("�", "~r").replaceAll("/", "\0");
}
function hydrateSsrMatchId(id) {
    return id.replaceAll("\0", "/").replaceAll("�", "/").replace(/~([~0r])/g, (_, code)=>code === "0" ? "\0" : code === "r" ? "�" : code);
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/stores.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createNonReactiveMutableStore",
    ()=>createNonReactiveMutableStore,
    "createNonReactiveReadonlyStore",
    ()=>createNonReactiveReadonlyStore,
    "createRouterStores",
    ()=>createRouterStores
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/utils.js [app-client] (ecmascript)");
;
//#region src/stores.ts
/** SSR non-reactive createMutableStore */ function createNonReactiveMutableStore(initialValue) {
    let value = initialValue;
    return {
        get () {
            return value;
        },
        set (nextOrUpdater) {
            value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["functionalUpdate"])(nextOrUpdater, value);
        }
    };
}
/** SSR non-reactive createReadonlyStore */ function createNonReactiveReadonlyStore(read) {
    return {
        get () {
            return read();
        }
    };
}
function createRouterStores(initialLocation, config) {
    const { createMutableStore, createReadonlyStore, batch } = config;
    const byRoute = /* @__PURE__ */ new Map();
    const status = createMutableStore("idle");
    const location = createMutableStore(initialLocation);
    const resolvedLocation = createMutableStore(void 0);
    const ids = createMutableStore([]);
    const matches = createReadonlyStore(()=>ids.get().map((id)=>byRoute.get(id).get()));
    const __store = createReadonlyStore(()=>({
            status: status.get(),
            isLoading: status.get() === "pending",
            matches: matches.get(),
            location: location.get(),
            resolvedLocation: resolvedLocation.get()
        }));
    function getMatchStore(routeId) {
        let matchStore = byRoute.get(routeId);
        if (!matchStore) {
            matchStore = createMutableStore(void 0);
            byRoute.set(routeId, matchStore);
        }
        return matchStore;
    }
    const store = {
        status,
        location,
        resolvedLocation,
        ids,
        matches,
        byRoute,
        __store,
        getMatchStore,
        setMatches
    };
    function setMatches(nextMatches) {
        const previousIds = ids.get();
        const nextIds = nextMatches.map((match)=>match.routeId);
        batch(()=>{
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arraysEqual"])(previousIds, nextIds)) ids.set(nextIds);
            for (const id of previousIds)if (!nextIds.includes(id)) byRoute.get(id).set(()=>void 0);
            for (const nextMatch of nextMatches){
                const matchStore = getMatchStore(nextMatch.routeId);
                if (matchStore.get() !== nextMatch) matchStore.set(nextMatch);
            }
        });
    }
    return store;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/utils.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEFAULT_PROTOCOL_ALLOWLIST",
    ()=>DEFAULT_PROTOCOL_ALLOWLIST,
    "arraysEqual",
    ()=>arraysEqual,
    "buildDevStylesUrl",
    ()=>buildDevStylesUrl,
    "createControlledPromise",
    ()=>createControlledPromise,
    "createNull",
    ()=>createNull,
    "decodePath",
    ()=>decodePath,
    "deepEqual",
    ()=>deepEqual,
    "encodePathLikeUrl",
    ()=>encodePathLikeUrl,
    "escapeHtml",
    ()=>escapeHtml,
    "findLast",
    ()=>findLast,
    "functionalUpdate",
    ()=>functionalUpdate,
    "getUrlScheme",
    ()=>getUrlScheme,
    "hasKeys",
    ()=>hasKeys,
    "hasOwn",
    ()=>hasOwn,
    "isDangerousProtocol",
    ()=>isDangerousProtocol,
    "isModuleNotFoundError",
    ()=>isModuleNotFoundError,
    "isPromise",
    ()=>isPromise,
    "last",
    ()=>last,
    "nullReplaceEqualDeep",
    ()=>nullReplaceEqualDeep,
    "protocolRelativePrefixRegex",
    ()=>protocolRelativePrefixRegex,
    "replaceEqualDeep",
    ()=>replaceEqualDeep
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/week2_umc/week2-react/node_modules/.pnpm/@tanstack+router-core@1.171.33/node_modules/@tanstack/router-core/dist/esm/isServer/development.js [app-client] (ecmascript) <locals>");
;
//#region src/utils.ts
/**
* Return the last element of an array.
* Intended for non-empty arrays used within router internals.
*/ function last(arr) {
    return arr[arr.length - 1];
}
/**
* Apply a value-or-updater to a previous value.
* Accepts either a literal value or a function of the previous value.
*/ function functionalUpdate(updater, previous) {
    if (typeof updater === "function") return updater(previous);
    return updater;
}
const hasOwn = Object.prototype.hasOwnProperty;
function hasKeys(obj) {
    for(const key in obj)if (hasOwn.call(obj, key)) return true;
    return false;
}
const createNull = ()=>Object.create(null);
const nullReplaceEqualDeep = (prev, next)=>replaceEqualDeep(prev, next, true);
function replaceEqualDeep(prev, next, _nullProto, _depth = 0) {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$week2_umc$2f$week2$2d$react$2f$node_modules$2f2e$pnpm$2f40$tanstack$2b$router$2d$core$40$1$2e$171$2e$33$2f$node_modules$2f40$tanstack$2f$router$2d$core$2f$dist$2f$esm$2f$isServer$2f$development$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["isServer"]) return next;
    if (prev === next) return prev;
    if (_depth++ > 500) return next;
    const array = Array.isArray(prev) && Array.isArray(next);
    if (!array && !(isPlainObject(prev) && isPlainObject(next))) return next;
    const prevKeys = Object.keys(prev);
    const previousCount = prevKeys.length;
    const nextKeys = Object.keys(next);
    const length = nextKeys.length;
    if (array ? previousCount !== prev.length || length !== next.length || previousCount && last(prevKeys) !== `${previousCount - 1}` || length && last(nextKeys) !== `${length - 1}` : previousCount !== Object.getOwnPropertyNames(prev).length || length !== Object.getOwnPropertyNames(next).length || Object.getOwnPropertySymbols(next).length) return next;
    let i = 0;
    let child;
    let previous;
    let key;
    if (array) {
        for(; i < length; i++){
            key = i;
            previous = prev[key];
            child = next[key];
            child = previous === child ? previous : typeof previous === "object" ? replaceEqualDeep(previous, child, _nullProto, _depth) : child;
            if (child !== previous) break;
        }
        if (i === length && previousCount === length) return prev;
    } else {
        let equal = previousCount === length;
        let unchanged = true;
        for(; i < length; i++){
            key = nextKeys[i];
            previous = prev[key];
            const incoming = next[key];
            child = previous === incoming ? previous : typeof previous === "object" ? replaceEqualDeep(previous, incoming, _nullProto, _depth) : incoming;
            equal &&= child === previous && (prevKeys[i] === key || hasOwn.call(prev, key));
            unchanged &&= Object.is(child, incoming);
            prevKeys[i] = child;
        }
        if (equal) return Object.getOwnPropertySymbols(prev).length ? next : prev;
        if (unchanged) return next;
    }
    const copy = array ? nextKeys.fill(0) : _nullProto ? createNull() : {};
    for(let j = 0; j < length; j++){
        key = array ? j : nextKeys[j];
        if (array) {
            previous = prev[key];
            if (j > i) {
                child = next[key];
                child = previous === child ? previous : typeof previous === "object" ? replaceEqualDeep(previous, child, _nullProto, _depth) : child;
            }
            copy[key] = j < i ? previous : child;
        } else copy[key] = prevKeys[j];
    }
    return copy;
}
function isPlainObject(o) {
    if (!o || typeof o !== "object") return false;
    return (Object.getPrototypeOf(o)?.constructor ?? Object) === Object;
}
/**
* Perform a deep equality check optimized for router state comparisons.
*
* - `partial`: `b` may omit keys that `a` has (arrays stay length-exact).
* - `explicitUndefined`: keys holding `undefined` take part in the comparison
*   instead of being ignored.
*
* Internal: the flags are positional so hot callers pass no options object.
*/ function deepEqual(a, b, partial, explicitUndefined) {
    if (a === b) return true;
    if (Array.isArray(a) && Array.isArray(b)) {
        if (a.length !== b.length) return false;
        for(let i = 0, l = a.length; i < l; i++){
            const av = a[i];
            const bv = b[i];
            if (av !== bv && !deepEqual(av, bv, partial, explicitUndefined)) return false;
        }
        return true;
    }
    if (isPlainObject(a) && isPlainObject(b)) {
        if (partial) {
            for(const k in b)if (explicitUndefined || b[k] !== void 0) {
                if (!deepEqual(a[k], b[k], partial, explicitUndefined)) return false;
            }
            return true;
        }
        let aCount = 0;
        if (explicitUndefined) aCount = Object.keys(a).length;
        else for(const k in a)if (a[k] !== void 0) aCount++;
        for(const k in b)if (explicitUndefined || b[k] !== void 0) {
            if (aCount-- === 0 || !deepEqual(a[k], b[k], partial, explicitUndefined)) return false;
        }
        return aCount === 0;
    }
    return false;
}
/**
* Create a promise with exposed resolve/reject and status fields.
* Useful for coordinating async router lifecycle operations.
*/ function createControlledPromise(onResolve) {
    let resolveLoadPromise;
    let rejectLoadPromise;
    const controlledPromise = new Promise((resolve, reject)=>{
        resolveLoadPromise = resolve;
        rejectLoadPromise = reject;
    });
    controlledPromise.status = "pending";
    controlledPromise.resolve = (value)=>{
        controlledPromise.status = "resolved";
        controlledPromise.value = value;
        resolveLoadPromise(value);
        onResolve?.(value);
    };
    controlledPromise.reject = (e)=>{
        controlledPromise.status = "rejected";
        rejectLoadPromise(e);
    };
    return controlledPromise;
}
/**
* Heuristically detect dynamic import "module not found" errors
* across major browsers for lazy route component handling.
*/ function isModuleNotFoundError(error) {
    if (typeof error?.message !== "string") return false;
    return error.message.startsWith("Failed to fetch dynamically imported module") || error.message.startsWith("error loading dynamically imported module") || error.message.startsWith("Importing a module script failed");
}
function isPromise(value) {
    return Boolean(value && typeof value === "object" && typeof value.then === "function");
}
function findLast(array, predicate) {
    for(let i = array.length - 1; i >= 0; i--){
        const item = array[i];
        if (predicate(item)) return item;
    }
}
/**
* Re-encode characters that are unsafe in URL paths.
* Includes ASCII control characters (0x00-0x1F, 0x7F) and a subset of the
* WHATWG URL "path percent-encode set" (", <, >, `, {, }).
*
* Space (0x20) is intentionally excluded — decodeURI decodes %20 to space
* and the router stores decoded spaces in location.pathname. The existing
* encodePathLikeUrl already handles re-encoding spaces for outgoing URLs.
*
* These characters are decoded by decodeURI but must remain percent-encoded
* in paths to match how upstream layers (CDNs, edge middleware, browsers)
* interpret the URL, preventing infinite redirect loops and path mismatches.
*/ const PATH_UNSAFE_RE = /[\x00-\x1f\x7f"<>`{}]/g;
function sanitizePathSegment(segment) {
    return segment.replace(PATH_UNSAFE_RE, (ch)=>"%" + ch.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"));
}
function decodeSegment(segment) {
    let decoded;
    try {
        decoded = decodeURI(segment);
    } catch  {
        decoded = segment.replaceAll(/%[0-9A-F]{2}/gi, (match)=>{
            try {
                return decodeURI(match);
            } catch  {
                return match;
            }
        });
    }
    return sanitizePathSegment(decoded);
}
/**
* Default list of URL protocols to allow in links, redirects, and navigation.
* Any absolute URL protocol not in this list is treated as dangerous by default.
*/ const DEFAULT_PROTOCOL_ALLOWLIST = [
    "http:",
    "https:",
    "mailto:",
    "tel:"
];
/**
* Extract the explicit URL scheme, including its colon, using WHATWG
* normalization rules. This does not validate the rest of the URL.
*
* Returning `undefined` means "no explicit scheme", not "safe URL";
* protocol-relative URLs such as "//evil.example" require a separate check.
*/ function getUrlScheme(url) {
    if (url[0] === "/") return;
    if (!url.includes(":")) return;
    return /^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(url)?.[1]?.replace(/[\t\n\r]/g, "").toLowerCase();
}
const protocolRelativePrefixRegex = /^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;
/**
* Check if a URL string uses a protocol that is not in the allowlist or is
* protocol-relative (e.g. "//evil.example"), which can navigate to another host.
* Returns true for blocked protocols like javascript:, blob:, and data:, as
* well as slash/backslash variants of protocol-relative URLs.
*
* Scheme parsing normalizes:
* - Mixed case (JavaScript: → javascript:)
* - Whitespace/control characters (java\nscript: → javascript:)
* - Leading whitespace
*
* For relative URLs without a protocol-relative prefix, returns false.
*
* @param url - The URL string to check
* @param allowlist - Set of protocols to allow
* @returns true if the URL uses a protocol that is not allowed or can escape
* the current origin through a protocol-relative URL
*/ function isDangerousProtocol(url, allowlist) {
    if (!url) return false;
    if (protocolRelativePrefixRegex.test(url)) return true;
    const scheme = getUrlScheme(url);
    return scheme ? !allowlist.has(scheme) : false;
}
const HTML_ESCAPE_LOOKUP = {
    "&": "\\u0026",
    ">": "\\u003e",
    "<": "\\u003c",
    "\u2028": "\\u2028",
    "\u2029": "\\u2029"
};
const HTML_ESCAPE_REGEX = /[&><\u2028\u2029]/g;
/**
* Escape HTML special characters in a string to prevent XSS attacks
* when embedding strings in script tags during SSR.
*
* This is essential for preventing XSS vulnerabilities when user-controlled
* content is embedded in inline scripts.
*/ function escapeHtml(str) {
    return str.replace(HTML_ESCAPE_REGEX, (match)=>HTML_ESCAPE_LOOKUP[match]);
}
function decodePath(path) {
    if (!path) return path;
    let result = path;
    if (/[%\\\x00-\x1f\x7f]/.test(path)) {
        const re = /%25|%5C/gi;
        let cursor = 0;
        let match;
        result = "";
        while(null !== (match = re.exec(path))){
            result += decodeSegment(path.slice(cursor, match.index)) + match[0];
            cursor = re.lastIndex;
        }
        result += decodeSegment(cursor ? path.slice(cursor) : path);
    }
    return result;
}
/**
* Encodes a path the same way `new URL()` would, but without the overhead of full URL parsing.
*
* This function encodes:
* - Whitespace characters (spaces → %20, tabs → %09, etc.)
* - Non-ASCII/Unicode characters (emojis, accented characters, etc.)
*
* It preserves:
* - Already percent-encoded sequences (won't double-encode %2F, %25, etc.)
* - ASCII special characters valid in URL paths (@, $, &, +, etc.)
* - Forward slashes as path separators
*
* Used to generate proper href values for SSR without constructing URL objects.
*
* @example
* encodePathLikeUrl('/path/file name.pdf') // '/path/file%20name.pdf'
* encodePathLikeUrl('/path/日本語') // '/path/%E6%97%A5%E6%9C%AC%E8%AA%9E'
* encodePathLikeUrl('/path/already%20encoded') // '/path/already%20encoded' (preserved)
*/ function encodePathLikeUrl(path) {
    if (!/[\s\u0080-\uFFFF]/.test(path)) return path;
    return path.replace(/\s|[^\u0000-\u007F]/gu, encodeURIComponent);
}
/**
* Builds the dev-mode CSS styles URL for route-scoped CSS collection.
* Used by HeadContent components in all framework implementations to construct
* the URL for the `/@tanstack-start/styles.css` endpoint.
*
* @param basepath - The router's basepath (may or may not have leading slash)
* @param routeIds - Array of matched route IDs to include in the CSS collection
* @returns The full URL path for the dev styles CSS endpoint
*/ function buildDevStylesUrl(basepath, routeIds) {
    const trimmedBasepath = basepath.replace(/^\/+|\/+$/g, "");
    return `${trimmedBasepath === "" ? "" : `/${trimmedBasepath}`}/@tanstack-start/styles.css?routes=${encodeURIComponent(routeIds.join(","))}`;
}
function arraysEqual(a, b) {
    if (a === b) return true;
    if (a.length !== b.length) return false;
    for(let i = 0; i < a.length; i++)if (a[i] !== b[i]) return false;
    return true;
}
;
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/bfcache-state-manager.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "useRouterBFCache", {
    enumerable: true,
    get: function() {
        return useRouterBFCache;
    }
});
const _react = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// When the flag is disabled, only track the currently active tree
const MAX_BF_CACHE_ENTRIES = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 1;
function useRouterBFCache(activeTree, activeRenderTree, activeStateKey) {
    // The currently active entry. The entries form a linked list, sorted in
    // order of most recently active. This allows us to reuse parts of the list
    // without cloning, unless there's a reordering or removal.
    // TODO: Once we start tracking back/forward history at each route level,
    // we should use the history order instead. In other words, when traversing
    // to an existing entry as a result of a popstate event, we should maintain
    // the existing order instead of moving it to the front of the list. I think
    // an initial implementation of this could be to pass an incrementing id
    // to history.pushState/replaceState, then use that here for ordering.
    const [prevActiveEntry, setPrevActiveEntry] = (0, _react.useState)(()=>{
        const initialEntry = {
            tree: activeTree,
            renderTree: activeRenderTree,
            stateKey: activeStateKey,
            next: null
        };
        return initialEntry;
    });
    if (prevActiveEntry.tree === activeTree) {
        // Fast path. The active tree hasn't changed, so we can reuse the
        // existing state.
        return prevActiveEntry;
    }
    // The route tree changed. Note that this doesn't mean that the tree changed
    // *at this level* — the change may be due to a child route. Either way, we
    // need to either add or update the router tree in the bfcache.
    //
    // The rest of the code looks more complicated than it actually is because we
    // can't mutate the state in place; we have to copy-on-write.
    // Create a new entry for the active cache key. This is the head of the new
    // linked list.
    const newActiveEntry = {
        tree: activeTree,
        renderTree: activeRenderTree,
        stateKey: activeStateKey,
        next: null
    };
    // We need to append the old list onto the new list. If the head of the new
    // list was already present in the cache, then we'll need to clone everything
    // that came before it. Then we can reuse the rest.
    let n = 1;
    let oldEntry = prevActiveEntry;
    let clonedEntry = newActiveEntry;
    while(oldEntry !== null && n < MAX_BF_CACHE_ENTRIES){
        if (oldEntry.stateKey === activeStateKey) {
            // Fast path. This entry in the old list that corresponds to the key that
            // is now active. We've already placed a clone of this entry at the front
            // of the new list. We can reuse the rest of the old list without cloning.
            // NOTE: We don't need to worry about eviction in this case because we
            // haven't increased the size of the cache, and we assume the max size
            // is constant across renders. If we were to change it to a dynamic limit,
            // then the implementation would need to account for that.
            clonedEntry.next = oldEntry.next;
            break;
        } else {
            // Clone the entry and append it to the list.
            n++;
            const entry = {
                tree: oldEntry.tree,
                renderTree: oldEntry.renderTree,
                stateKey: oldEntry.stateKey,
                next: null
            };
            clonedEntry.next = entry;
            clonedEntry = entry;
        }
        oldEntry = oldEntry.next;
    }
    setPrevActiveEntry(newActiveEntry);
    return newActiveEntry;
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


// Browser variant of `./client-boundary-params`. In the browser the params and
// searchParams are created at render time rather than dynamically tracked.
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    createClientParams: null,
    createClientSearchParams: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    createClientParams: function() {
        return _paramsbrowser.createRenderParamsFromClient;
    },
    createClientSearchParams: function() {
        return _searchparamsbrowser.createRenderSearchParamsFromClient;
    }
});
const _paramsbrowser = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/request/params.browser.js [app-client] (ecmascript)");
const _searchparamsbrowser = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/request/search-params.browser.js [app-client] (ecmascript)");
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/client-page.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClientPageRoot", {
    enumerable: true,
    get: function() {
        return ClientPageRoot;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _routeparams = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/route-params.js [app-client] (ecmascript)");
const _hooksclientcontextsharedruntime = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/hooks-client-context.shared-runtime.js [app-client] (ecmascript)");
const _clientboundaryparams = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)");
function ClientPageRoot({ Component, serverProvidedParams }) {
    let searchParams;
    let params;
    if (serverProvidedParams !== null) {
        searchParams = serverProvidedParams.searchParams;
        params = serverProvidedParams.params;
    } else {
        // When Cache Components is enabled, the server does not pass the params as
        // props; they are parsed on the client and passed via context.
        const layoutRouterContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
        params = layoutRouterContext !== null ? layoutRouterContext.parentParams : {};
        // This is an intentional behavior change: when Cache Components is enabled,
        // client segments receive the "canonical" search params, not the
        // rewritten ones. Users should either call useSearchParams directly or pass
        // the rewritten ones in from a Server Component.
        // TODO: Log a deprecation error when this object is accessed
        searchParams = (0, _routeparams.urlSearchParamsToParsedUrlQuery)((0, _react.use)(_hooksclientcontextsharedruntime.SearchParamsContext));
    }
    const clientSearchParams = (0, _clientboundaryparams.createClientSearchParams)(searchParams);
    const clientParams = (0, _clientboundaryparams.createClientParams)(params);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(Component, {
        params: clientParams,
        searchParams: clientSearchParams
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/client-segment.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClientSegmentRoot", {
    enumerable: true,
    get: function() {
        return ClientSegmentRoot;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _clientboundaryparams = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)");
function ClientSegmentRoot({ Component, slots, serverProvidedParams }) {
    let params;
    if (serverProvidedParams !== null) {
        params = serverProvidedParams.params;
    } else {
        // When Cache Components is enabled, the server does not pass the params
        // as props; they are parsed on the client and passed via context.
        const layoutRouterContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
        params = layoutRouterContext !== null ? layoutRouterContext.parentParams : {};
    }
    const clientParams = (0, _clientboundaryparams.createClientParams)(params);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(Component, {
        ...slots,
        params: clientParams
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/instant-validation/boundary.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    InstantValidationBoundaryContext: null,
    PlaceValidationBoundaryBelowThisLevel: null,
    RenderValidationBoundaryAtThisLevel: null,
    SlotMarker: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    InstantValidationBoundaryContext: function() {
        return _impl.InstantValidationBoundaryContext;
    },
    PlaceValidationBoundaryBelowThisLevel: function() {
        return _impl.PlaceValidationBoundaryBelowThisLevel;
    },
    RenderValidationBoundaryAtThisLevel: function() {
        return _impl.RenderValidationBoundaryAtThisLevel;
    },
    SlotMarker: function() {
        return _impl.SlotMarker;
    }
});
const _impl = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/instant-validation/impl.browser.js [app-client] (ecmascript)");
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/instant-validation/impl.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    InstantValidationBoundaryContext: null,
    PlaceValidationBoundaryBelowThisLevel: null,
    RenderValidationBoundaryAtThisLevel: null,
    SlotMarker: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    InstantValidationBoundaryContext: function() {
        return InstantValidationBoundaryContext;
    },
    PlaceValidationBoundaryBelowThisLevel: function() {
        return PlaceValidationBoundaryBelowThisLevel;
    },
    RenderValidationBoundaryAtThisLevel: function() {
        return RenderValidationBoundaryAtThisLevel;
    },
    SlotMarker: function() {
        return SlotMarker;
    }
});
const InstantValidationBoundaryContext = null;
const PlaceValidationBoundaryBelowThisLevel = null;
const RenderValidationBoundaryAtThisLevel = null;
const SlotMarker = null;
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/layout-router.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    LoadingBoundaryProvider: null,
    default: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    LoadingBoundaryProvider: function() {
        return LoadingBoundaryProvider;
    },
    /**
 * OuterLayoutRouter handles the current segment as well as <Offscreen> rendering of other segments.
 * It can be rendered next to each other with a different `parallelRouterKey`, allowing for Parallel routes.
 */ default: function() {
        return OuterLayoutRouter;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _unresolvedthenable = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/unresolved-thenable.js [app-client] (ecmascript)");
const _errorboundary = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/error-boundary.js [app-client] (ecmascript)");
const _disablesmoothscroll = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/router/utils/disable-smooth-scroll.js [app-client] (ecmascript)");
const _redirectboundary = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/redirect-boundary.js [app-client] (ecmascript)");
const _errorboundary1 = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/http-access-fallback/error-boundary.js [app-client] (ecmascript)");
const _boundary = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/instant-validation/boundary.js [app-client] (ecmascript)");
const _createsegmentkey = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/router-reducer/create-segment-key.browser.js [app-client] (ecmascript)");
const _bfcachestatemanager = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/bfcache-state-manager.js [app-client] (ecmascript)");
const _apppaths = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/router/utils/app-paths.js [app-client] (ecmascript)");
const _hooksclientcontextsharedruntime = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/hooks-client-context.shared-runtime.js [app-client] (ecmascript)");
const _routeparams = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/route-params.js [app-client] (ecmascript)");
const _rendertree = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/render-tree.js [app-client] (ecmascript)");
/**
 * Resolve the root scroll padding used by the viewport check.
 *
 * Computed lengths serialize as pixels, but percentages remain relative to
 * the scrollport. Preserve the existing behavior for values that still
 * contain unresolved CSS math.
 */ function getScrollPaddingTopInPixels(htmlElement, viewportHeight) {
    const scrollPaddingTop = getComputedStyle(htmlElement).scrollPaddingTop;
    const value = Number.parseFloat(scrollPaddingTop);
    if (!Number.isFinite(value) || value < 0) {
        return 0;
    }
    if (scrollPaddingTop.endsWith('px')) {
        return value;
    }
    if (scrollPaddingTop.endsWith('%')) {
        return value / 100 * viewportHeight;
    }
    return 0;
}
/**
 * Check where the top corner of the HTMLElement is relative to the usable
 * viewport.
 *
 * Scroll padding is resolved lazily so an empty Fragment does not trigger a
 * computed style read. The caller caches the value for the second check.
 */ function getScrollTargetState(instance, viewportHeight, getScrollPaddingTop) {
    const rects = instance.getClientRects();
    if (rects.length === 0) {
        return 0;
    }
    let elementTop = Number.POSITIVE_INFINITY;
    for(let i = 0; i < rects.length; i++){
        const rect = rects[i];
        if (rect.top < elementTop) {
            elementTop = rect.top;
        }
    }
    return elementTop >= getScrollPaddingTop() && elementTop <= viewportHeight ? 1 : 2;
}
/**
 * Find the DOM node for a hash fragment.
 * If `top` the page has to scroll to the top of the page. This mirrors the browser's behavior.
 * If the hash fragment is an id, the page has to scroll to the element with that id.
 * If the hash fragment is a name, the page has to scroll to the first element with that name.
 */ function getHashFragmentDomNode(hashFragment) {
    // If the hash fragment is `top` the page has to scroll to the top of the page.
    if (hashFragment === 'top') {
        return document.body;
    }
    // If the hash fragment is an id, the page has to scroll to the element with that id.
    return document.getElementById(hashFragment) ?? // If the hash fragment is a name, the page has to scroll to the first element with that name.
    document.getElementsByName(hashFragment)[0] ?? null;
}
/**
 * Uses Fragment refs for scrolling.
 * Does not focus the first host descendant.
 */ function InnerScrollHandler(props) {
    const childrenRef = _react.default.useRef(null);
    (0, _react.useLayoutEffect)(()=>{
        const { scrollRef: scrollHandlerRef, renderTree } = props;
        const scrollRef = scrollHandlerRef.forceScroll ? scrollHandlerRef.scrollRef : renderTree.data.scrollRef;
        if (scrollRef === null || !scrollRef.current) return;
        let instance = null;
        const hashFragment = scrollHandlerRef.hashFragment;
        if (hashFragment) {
            instance = getHashFragmentDomNode(hashFragment);
            if (instance === null) {
                // A missing hash target is still a handled scroll intent. Do not
                // fall back to the route Fragment or leave the intent pending.
                scrollRef.current = false;
                scrollHandlerRef.onlyHashChange = false;
                scrollHandlerRef.hashFragment = null;
                return;
            }
        } else {
            instance = childrenRef.current;
        }
        // If there is no DOM node this layout-router level is skipped. It'll be handled higher-up in the tree.
        if (instance === null) {
            return;
        }
        let didHandleScroll = false;
        (0, _disablesmoothscroll.disableSmoothScrollDuringRouteTransition)(()=>{
            const htmlElement = document.documentElement;
            let viewportHeight = null;
            let initialTargetState = null;
            let scrollPaddingTop = null;
            const getScrollPaddingTop = ()=>{
                if (scrollPaddingTop === null) {
                    // Reuse the style and layout update from the geometry read.
                    scrollPaddingTop = getScrollPaddingTopInPixels(htmlElement, viewportHeight);
                }
                return scrollPaddingTop;
            };
            if (!hashFragment) {
                // Store the current viewport height because reading `clientHeight` causes a reflow,
                // and it won't change during this function.
                viewportHeight = htmlElement.clientHeight;
                initialTargetState = getScrollTargetState(instance, viewportHeight, getScrollPaddingTop);
                // An empty Fragment is not a scroll target. In particular, avoid
                // React's sibling fallback and leave the scroll signal available
                // for another changed segment.
                if (initialTargetState === 0) {
                    return;
                }
            }
            didHandleScroll = true;
            // Mark as scrolled so no other segment scrolls for this navigation.
            scrollRef.current = false;
            // This handler intentionally leaves focus untouched; resetting focus on
            // navigation is deferred.
            // In case of hash scroll, we only need to scroll the element into view
            if (hashFragment) {
                instance.scrollIntoView();
                return;
            }
            // If the element's top edge is already in the viewport, exit early.
            if (initialTargetState === 1) {
                return;
            }
            // Otherwise, try scrolling go the top of the document to be backward compatible with pages
            // scrollIntoView() called on `<html/>` element scrolls horizontally on chrome and firefox (that shouldn't happen)
            // We could use it to scroll horizontally following RTL but that also seems to be broken - it will always scroll left
            // scrollLeft = 0 also seems to ignore RTL and manually checking for RTL is too much hassle so we will scroll just vertically
            htmlElement.scrollTop = 0;
            // Scroll to domNode if domNode is not in viewport when scrolled to top of document
            if (getScrollTargetState(instance, viewportHeight, getScrollPaddingTop) === 2) {
                // Scroll into view doesn't scroll horizontally by default when not needed
                instance.scrollIntoView();
            }
        }, {
            // We will force layout by querying domNode position
            dontForceLayout: true,
            onlyHashChange: scrollHandlerRef.onlyHashChange
        });
        if (!didHandleScroll) {
            return;
        }
        // Mutate after scrolling so that it can be read by `disableSmoothScrollDuringRouteTransition`
        scrollHandlerRef.onlyHashChange = false;
        scrollHandlerRef.hashFragment = null;
    }, // but be prepared for lots of manual testing.
    undefined);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_react.Fragment, {
        ref: childrenRef,
        children: props.children
    });
}
function ScrollHandler({ children, renderTree }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.GlobalLayoutRouterContext);
    if (!context) {
        throw new Error('invariant global layout router not mounted');
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(InnerScrollHandler, {
        scrollRef: context.scrollRef,
        renderTree: renderTree,
        children: children
    });
}
/**
 * InnerLayoutRouter handles rendering the provided segment based on the cache.
 */ function InnerLayoutRouter({ tree, segmentPath, debugNameContext, renderTree, params, url, isActive }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.GlobalLayoutRouterContext);
    const parentNavPromises = (0, _react.useContext)(_hooksclientcontextsharedruntime.NavigationPromisesContext);
    if (!context) {
        throw new Error('invariant global layout router not mounted');
    }
    // `rsc` represents the renderable node for this segment.
    // If this segment has a `prefetchRsc`, it's the statically prefetched data.
    // We should use that on initial render instead of `rsc`. Then we'll switch
    // to `rsc` when the dynamic response streams in.
    //
    // If no prefetch data is available, then we go straight to rendering `rsc`.
    const resolvedPrefetchRsc = renderTree.data.prefetchRsc !== null ? renderTree.data.prefetchRsc : renderTree.data.rsc;
    // We use `useDeferredValue` to handle switching between the prefetched and
    // final values. The second argument is returned on initial render, then it
    // re-renders with the first argument.
    const rsc = (0, _react.useDeferredValue)(renderTree.data.rsc, resolvedPrefetchRsc);
    // `rsc` is either a React node or a promise for a React node, except we
    // special case `null` to represent that this segment's data is missing. If
    // it's a promise, we need to unwrap it so we can determine whether or not the
    // data is missing.
    let resolvedRsc;
    if ((0, _rendertree.isDeferredRsc)(rsc)) {
        const unwrappedRsc = (0, _react.use)(rsc);
        if (unwrappedRsc === null) {
            // If the promise was resolved to `null`, it means the data for this
            // segment was not returned by the server. Suspend indefinitely. When this
            // happens, the router is responsible for triggering a new state update to
            // un-suspend this segment.
            (0, _react.use)(_unresolvedthenable.unresolvedThenable);
        }
        resolvedRsc = unwrappedRsc;
    } else {
        // This is not a deferred RSC promise. Don't need to unwrap it.
        if (rsc === null) {
            (0, _react.use)(_unresolvedthenable.unresolvedThenable);
        }
        resolvedRsc = rsc;
    }
    // In dev, we create a NavigationPromisesContext containing the instrumented promises that provide
    // `useSelectedLayoutSegment` and `useSelectedLayoutSegments`.
    // Promises are cached outside of render to survive suspense retries.
    let navigationPromises = null;
    if ("TURBOPACK compile-time truthy", 1) {
        const { createNestedLayoutNavigationPromises } = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/navigation-devtools.js [app-client] (ecmascript)");
        navigationPromises = createNestedLayoutNavigationPromises(tree, parentNavPromises);
    }
    let children = resolvedRsc;
    if (navigationPromises) {
        children = /*#__PURE__*/ (0, _jsxruntime.jsx)(_hooksclientcontextsharedruntime.NavigationPromisesContext.Provider, {
            value: navigationPromises,
            children: resolvedRsc
        });
    }
    children = /*#__PURE__*/ (0, _jsxruntime.jsx)(_approutercontextsharedruntime.LayoutRouterContext.Provider, {
        value: {
            parentTree: tree,
            parentRenderTree: renderTree,
            parentSegmentPath: segmentPath,
            parentParams: params,
            // This is always set to null as we enter a child segment. It's
            // populated by LoadingBoundaryProvider the next time we reach a
            // loading boundary.
            parentLoadingData: null,
            debugNameContext: debugNameContext,
            // TODO-APP: overriding of url for parallel routes
            url: url,
            isActive: isActive
        },
        children: children
    });
    return children;
}
function LoadingBoundaryProvider({ loading, children }) {
    // Provides the data needed to render a loading.tsx boundary, via context.
    //
    // loading.tsx creates a Suspense boundary around each of a layout's child
    // slots. (Might be bit confusing to think about the data flow, but: if
    // loading.tsx and layout.tsx are in the same directory, they are assigned
    // to the same render tree.)
    //
    // This provider component does not render the Suspense boundary directly;
    // that's handled by LoadingBoundary.
    //
    // TODO: For simplicity, we should combine this provider with LoadingBoundary
    // and render the Suspense boundary directly. The only real benefit of doing
    // it separately is so that when there are multiple parallel routes, we only
    // send the boundary data once, rather than once per child. But that's a
    // negligible benefit and can be achieved via caching instead.
    const parentContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
    if (parentContext === null) {
        return children;
    }
    // All values except for parentLoadingData are the same as the parent context.
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_approutercontextsharedruntime.LayoutRouterContext.Provider, {
        value: {
            parentTree: parentContext.parentTree,
            parentRenderTree: parentContext.parentRenderTree,
            parentSegmentPath: parentContext.parentSegmentPath,
            parentParams: parentContext.parentParams,
            parentLoadingData: loading,
            debugNameContext: parentContext.debugNameContext,
            url: parentContext.url,
            isActive: parentContext.isActive
        },
        children: children
    });
}
/**
 * Renders suspense boundary with the provided "loading" property as the fallback.
 * If no loading property is provided it renders the children without a suspense boundary.
 */ function LoadingBoundary({ name, loading, children }) {
    // TODO: For LoadingBoundary, and the other built-in boundary types, don't
    // wrap in an extra function component if no user-defined boundary is
    // provided. In other words, inline this conditional wrapping logic into
    // the parent component. More efficient and keeps unnecessary junk out of
    // the component stack.
    if (loading !== null) {
        const loadingRsc = loading[0];
        const loadingStyles = loading[1];
        const loadingScripts = loading[2];
        return /*#__PURE__*/ (0, _jsxruntime.jsx)(_react.Suspense, {
            name: name,
            fallback: /*#__PURE__*/ (0, _jsxruntime.jsxs)(_jsxruntime.Fragment, {
                children: [
                    loadingStyles,
                    loadingScripts,
                    loadingRsc
                ]
            }),
            children: children
        });
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: children
    });
}
function OuterLayoutRouter({ parallelRouterKey, error, errorStyles, errorScripts, templateStyles, templateScripts, template, notFound, forbidden, unauthorized, segmentViewBoundaries }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.LayoutRouterContext);
    if (!context) {
        throw new Error('invariant expected layout router to be mounted');
    }
    const { parentTree, parentRenderTree, parentSegmentPath, parentParams, parentLoadingData, url, isActive, debugNameContext } = context;
    // Get the render tree for this segment by reading it from the parent segment's
    // child map.
    const parentTreeSegment = parentTree[0];
    const segmentPath = parentSegmentPath === null ? // the code. We should clean this up.
    [
        parallelRouterKey
    ] : parentSegmentPath.concat([
        parentTreeSegment,
        parallelRouterKey
    ]);
    // The "state" key of a segment is the one passed to React. In the browser it
    // represents the identity of the UI tree. Whenever the state key changes,
    // the tree is recreated and the state is reset. In the App Router model,
    // search params do not cause state to be lost, so two segments with the same
    // segment path but different search params should have the same state key.
    // On the server, the key describes the segment's structure instead, so it
    // stays the same when unknown params become known during HTML resume.
    //
    // Whether the data can be reused is tracked separately, by the segment
    // cache's vary paths.
    const activeTree = parentTree[1][parallelRouterKey];
    const activeRenderTree = parentRenderTree.slots?.get(parallelRouterKey);
    if (activeTree === undefined || activeRenderTree === undefined) {
        // Could not find a matching segment. The client tree is inconsistent with
        // the server tree. Suspend indefinitely; the router will have already
        // detected the inconsistency when handling the server response, and
        // triggered a refresh of the page to recover.
        (0, _react.use)(_unresolvedthenable.unresolvedThenable);
    }
    let maybeValidationBoundaryId = null;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const activeSegment = activeTree[0];
    const activeStateKey = (0, _createsegmentkey.createSegmentKey)(activeSegment);
    // At each level of the route tree, not only do we render the currently
    // active segment — we also render the last N segments that were active at
    // this level inside a hidden <Activity> boundary, to preserve their state
    // if or when the user navigates to them again.
    //
    // bfcacheEntry is a linked list of FlightRouterStates.
    let bfcacheEntry = (0, _bfcachestatemanager.useRouterBFCache)(activeTree, activeRenderTree, activeStateKey);
    let children = [];
    do {
        const tree = bfcacheEntry.tree;
        const renderTree = bfcacheEntry.renderTree;
        const stateKey = bfcacheEntry.stateKey;
        const segment = tree[0];
        /*
    - Error boundary
      - Only renders error boundary if error component is provided.
      - Rendered for each segment to ensure they have their own error state.
      - When gracefully degrade for bots, skip rendering error boundary.
    - Loading boundary
      - Only renders suspense boundary if loading components is provided.
      - Rendered for each segment to ensure they have their own loading state.
      - Passed to the router during rendering to ensure it can be immediately rendered when suspending on a Flight fetch.
  */ let segmentBoundaryTriggerNode = null;
        let segmentViewStateNode = null;
        if ("TURBOPACK compile-time truthy", 1) {
            const { SegmentBoundaryTriggerNode, SegmentViewStateNode } = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/next-devtools/userspace/app/segment-explorer-node.js [app-client] (ecmascript)");
            const pagePrefix = (0, _apppaths.normalizeAppPath)(url);
            segmentViewStateNode = /*#__PURE__*/ (0, _jsxruntime.jsx)(SegmentViewStateNode, {
                page: pagePrefix
            }, pagePrefix);
            segmentBoundaryTriggerNode = /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
                children: /*#__PURE__*/ (0, _jsxruntime.jsx)(SegmentBoundaryTriggerNode, {})
            });
        }
        let params = parentParams;
        if (Array.isArray(segment)) {
            // This segment contains a route param. Accumulate these as we traverse
            // down the router tree. The result represents the set of params that
            // the layout/page components are permitted to access below this point.
            const paramName = segment[0];
            const paramCacheKey = segment[1];
            const paramType = segment[2];
            const paramValue = (0, _routeparams.getParamValueFromCacheKey)(paramCacheKey, paramType);
            if (paramValue !== null) {
                params = {
                    ...parentParams,
                    [paramName]: paramValue
                };
            }
        }
        const debugName = getBoundaryDebugNameFromSegment(segment);
        // `debugNameContext` represents the nearest non-"virtual" parent segment.
        // `getBoundaryDebugNameFromSegment` returns undefined for virtual segments.
        // So if `debugName` is undefined, the context is passed through unchanged.
        const childDebugNameContext = debugName ?? debugNameContext;
        // In practical terms, clicking this name in the Suspense DevTools
        // should select the child slots of that layout.
        //
        // So the name we apply to the Activity boundary is actually based on
        // the nearest parent segments.
        //
        // We skip over "virtual" parents, i.e. ones inserted by Next.js that
        // don't correspond to application-defined code.
        const isVirtual = debugName === undefined;
        const debugNameToDisplay = isVirtual ? undefined : debugNameContext;
        let templateValue = /*#__PURE__*/ (0, _jsxruntime.jsxs)(ScrollHandler, {
            renderTree: renderTree,
            children: [
                /*#__PURE__*/ (0, _jsxruntime.jsx)(_errorboundary.ErrorBoundary, {
                    errorComponent: error,
                    errorStyles: errorStyles,
                    errorScripts: errorScripts,
                    children: /*#__PURE__*/ (0, _jsxruntime.jsx)(LoadingBoundary, {
                        name: debugNameToDisplay,
                        // TODO: The loading module data for a segment is stored on the
                        // parent, then applied to each of that parent segment's
                        // parallel route slots. In the simple case where there's only
                        // one parallel route (the `children` slot), this is no
                        // different from if the loading module data were stored on the
                        // child directly. But I'm not sure this actually makes sense
                        // when there are multiple parallel routes. It's not a huge
                        // issue because you always have the option to define a narrower
                        // loading boundary for a particular slot. But this sort of
                        // smells like an implementation accident to me.
                        loading: parentLoadingData,
                        children: /*#__PURE__*/ (0, _jsxruntime.jsx)(_errorboundary1.HTTPAccessFallbackBoundary, {
                            notFound: notFound,
                            forbidden: forbidden,
                            unauthorized: unauthorized,
                            children: /*#__PURE__*/ (0, _jsxruntime.jsxs)(_redirectboundary.RedirectBoundary, {
                                children: [
                                    /*#__PURE__*/ (0, _jsxruntime.jsx)(InnerLayoutRouter, {
                                        url: url,
                                        tree: tree,
                                        params: params,
                                        renderTree: renderTree,
                                        segmentPath: segmentPath,
                                        debugNameContext: childDebugNameContext,
                                        isActive: isActive && stateKey === activeStateKey
                                    }),
                                    segmentBoundaryTriggerNode
                                ]
                            })
                        })
                    })
                }),
                segmentViewStateNode
            ]
        });
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        let child = /*#__PURE__*/ (0, _jsxruntime.jsxs)(_approutercontextsharedruntime.TemplateContext.Provider, {
            value: templateValue,
            children: [
                templateStyles,
                templateScripts,
                template
            ]
        }, stateKey);
        if ("TURBOPACK compile-time truthy", 1) {
            const { SegmentStateProvider } = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/next-devtools/userspace/app/segment-explorer-node.js [app-client] (ecmascript)");
            child = /*#__PURE__*/ (0, _jsxruntime.jsxs)(SegmentStateProvider, {
                children: [
                    child,
                    segmentViewBoundaries
                ]
            }, stateKey);
        }
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        children.push(child);
        bfcacheEntry = bfcacheEntry.next;
    }while (bfcacheEntry !== null)
    return children;
}
function getBoundaryDebugNameFromSegment(segment) {
    if (segment === '/') {
        // Reached the root
        return '/';
    }
    if (typeof segment === 'string') {
        if (isVirtualLayout(segment)) {
            return undefined;
        } else {
            return segment + '/';
        }
    }
    const paramCacheKey = segment[1];
    return paramCacheKey + '/';
}
function isVirtualLayout(segment) {
    return(// (like __PAGE__ and __DEFAULT__) to avoid collisions with
    // user-defined route groups.
    segment === '(__SLOT__)');
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/components/render-from-template-context.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return RenderFromTemplateContext;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/@swc+helpers@0.5.24/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
function RenderFromTemplateContext() {
    const children = (0, _react.useContext)(_approutercontextsharedruntime.TemplateContext);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: children
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/request/params.browser.dev.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderParamsFromClient;
    }
});
const _reflect = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)");
const _reflectutils = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)");
const CachedParams = new WeakMap();
function makeDynamicallyTrackedParamsWithDevWarnings(underlyingParams) {
    const cachedParams = CachedParams.get(underlyingParams);
    if (cachedParams) {
        return cachedParams;
    }
    const promise = Promise.resolve(underlyingParams);
    const proxiedProperties = new Set();
    Object.keys(underlyingParams).forEach((prop)=>{
        if (_reflectutils.wellKnownProperties.has(prop)) {
        // These properties cannot be shadowed because they need to be the
        // true underlying value for Promises to work correctly at runtime
        } else {
            proxiedProperties.add(prop);
        }
    });
    const proxiedPromise = new Proxy(promise, {
        get (target, prop, receiver) {
            if (typeof prop === 'string') {
                if (proxiedProperties.has(prop)) {
                    const expression = (0, _reflectutils.describeStringPropertyAccess)('params', prop);
                    warnForSyncAccess(expression);
                }
            }
            return _reflect.ReflectAdapter.get(target, prop, receiver);
        },
        set (target, prop, value, receiver) {
            if (typeof prop === 'string') {
                proxiedProperties.delete(prop);
            }
            return _reflect.ReflectAdapter.set(target, prop, value, receiver);
        },
        ownKeys (target) {
            warnForEnumeration();
            return Reflect.ownKeys(target);
        }
    });
    proxiedPromise.status = 'fulfilled';
    proxiedPromise.value = underlyingParams;
    CachedParams.set(underlyingParams, proxiedPromise);
    return proxiedPromise;
}
function warnForSyncAccess(expression) {
    console.error(`A param property was accessed directly with ${expression}. ` + `\`params\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function warnForEnumeration() {
    console.error(`params are being enumerated. ` + `\`params\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function createRenderParamsFromClient(clientParams) {
    return makeDynamicallyTrackedParamsWithDevWarnings(clientParams);
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/request/params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderParamsFromClient;
    }
});
const createRenderParamsFromClient = ("TURBOPACK compile-time truthy", 1) ? __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/request/params.browser.dev.js [app-client] (ecmascript)").createRenderParamsFromClient : "TURBOPACK unreachable";
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/request/search-params.browser.dev.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderSearchParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderSearchParamsFromClient;
    }
});
const _reflect = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)");
const _reflectutils = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)");
const CachedSearchParams = new WeakMap();
function makeUntrackedSearchParamsWithDevWarnings(underlyingSearchParams) {
    const cachedSearchParams = CachedSearchParams.get(underlyingSearchParams);
    if (cachedSearchParams) {
        return cachedSearchParams;
    }
    const proxiedProperties = new Set();
    const promise = Promise.resolve(underlyingSearchParams);
    Object.keys(underlyingSearchParams).forEach((prop)=>{
        if (_reflectutils.wellKnownProperties.has(prop)) {
        // These properties cannot be shadowed because they need to be the
        // true underlying value for Promises to work correctly at runtime
        } else {
            proxiedProperties.add(prop);
        }
    });
    const proxiedPromise = new Proxy(promise, {
        get (target, prop, receiver) {
            if (typeof prop === 'string') {
                if (!_reflectutils.wellKnownProperties.has(prop) && (proxiedProperties.has(prop) || // We are accessing a property that doesn't exist on the promise nor
                // the underlying searchParams.
                Reflect.has(target, prop) === false)) {
                    const expression = (0, _reflectutils.describeStringPropertyAccess)('searchParams', prop);
                    warnForSyncAccess(expression);
                }
            }
            return _reflect.ReflectAdapter.get(target, prop, receiver);
        },
        set (target, prop, value, receiver) {
            if (typeof prop === 'string') {
                proxiedProperties.delete(prop);
            }
            return Reflect.set(target, prop, value, receiver);
        },
        has (target, prop) {
            if (typeof prop === 'string') {
                if (!_reflectutils.wellKnownProperties.has(prop) && (proxiedProperties.has(prop) || // We are accessing a property that doesn't exist on the promise nor
                // the underlying searchParams.
                Reflect.has(target, prop) === false)) {
                    const expression = (0, _reflectutils.describeHasCheckingStringProperty)('searchParams', prop);
                    warnForSyncAccess(expression);
                }
            }
            return Reflect.has(target, prop);
        },
        ownKeys (target) {
            warnForSyncSpread();
            return Reflect.ownKeys(target);
        }
    });
    proxiedPromise.status = 'fulfilled';
    proxiedPromise.value = underlyingSearchParams;
    CachedSearchParams.set(underlyingSearchParams, proxiedPromise);
    return proxiedPromise;
}
function warnForSyncAccess(expression) {
    console.error(`A searchParam property was accessed directly with ${expression}. ` + `\`searchParams\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function warnForSyncSpread() {
    console.error(`The keys of \`searchParams\` were accessed directly. ` + `\`searchParams\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function createRenderSearchParamsFromClient(underlyingSearchParams) {
    return makeUntrackedSearchParamsWithDevWarnings(underlyingSearchParams);
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/request/search-params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderSearchParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderSearchParamsFromClient;
    }
});
const createRenderSearchParamsFromClient = ("TURBOPACK compile-time truthy", 1) ? __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/client/request/search-params.browser.dev.js [app-client] (ecmascript)").createRenderSearchParamsFromClient : "TURBOPACK unreachable";
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status && isValidElement(node._payload.value) ? node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/lib/metadata/generate/icon-mark.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IconMark", {
    enumerable: true,
    get: function() {
        return IconMark;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const IconMark = ()=>{
    if (typeof window !== 'undefined') {
        return null;
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)("meta", {
        name: "\xabnxt-icon\xbb"
    });
};
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReflectAdapter", {
    enumerable: true,
    get: function() {
        return ReflectAdapter;
    }
});
class ReflectAdapter {
    static get(target, prop, receiver) {
        const value = Reflect.get(target, prop, receiver);
        if (typeof value === 'function') {
            return value.bind(target);
        }
        return value;
    }
    static set(target, prop, value, receiver) {
        return Reflect.set(target, prop, value, receiver);
    }
    static has(target, prop) {
        return Reflect.has(target, prop);
    }
    static deleteProperty(target, prop) {
        return Reflect.deleteProperty(target, prop);
    }
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/router/utils/disable-smooth-scroll.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * Run function with `scroll-behavior: auto` applied to `<html/>`.
 * This css change will be reverted after the function finishes.
 */ Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "disableSmoothScrollDuringRouteTransition", {
    enumerable: true,
    get: function() {
        return disableSmoothScrollDuringRouteTransition;
    }
});
function disableSmoothScrollDuringRouteTransition(fn, options = {}) {
    // if only the hash is changed, we don't need to disable smooth scrolling
    // we only care to prevent smooth scrolling when navigating to a new page to avoid jarring UX
    if (options.onlyHashChange) {
        fn();
        return;
    }
    const htmlElement = document.documentElement;
    const hasDataAttribute = htmlElement.dataset.scrollBehavior === 'smooth';
    if (!hasDataAttribute) {
        // Warn if smooth scrolling is detected but no data attribute is present
        if (("TURBOPACK compile-time value", "development") === 'development' && getComputedStyle(htmlElement).scrollBehavior === 'smooth') {
            const { warnOnce } = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/utils/warn-once.js [app-client] (ecmascript)");
            warnOnce('Detected `scroll-behavior: smooth` on the `<html>` element. To disable smooth scrolling during route transitions, ' + 'add `data-scroll-behavior="smooth"` to your <html> element. ' + 'Learn more: https://nextjs.org/docs/messages/missing-data-scroll-behavior');
        }
        // No smooth scrolling configured, run directly without style manipulation
        fn();
        return;
    }
    // Proceed with temporarily disabling smooth scrolling
    const existing = htmlElement.style.scrollBehavior;
    htmlElement.style.scrollBehavior = 'auto';
    if (!options.dontForceLayout) {
        // In Chrome-based browsers we need to force reflow before calling `scrollTo`.
        // Otherwise it will not pickup the change in scrollBehavior
        // More info here: https://github.com/vercel/next.js/issues/40719#issuecomment-1336248042
        htmlElement.getClientRects();
    }
    fn();
    htmlElement.style.scrollBehavior = existing;
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


// This regex will have fast negatives meaning valid identifiers may not pass
// this test. However this is only used during static generation to provide hints
// about why a page bailed out of some or all prerendering and we can use bracket notation
// for example while `ಠ_ಠ` is a valid identifier it's ok to print `searchParams['ಠ_ಠ']`
// even if this would have been fine too `searchParams.ಠ_ಠ`
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    describeHasCheckingStringProperty: null,
    describeStringPropertyAccess: null,
    wellKnownProperties: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    describeHasCheckingStringProperty: function() {
        return describeHasCheckingStringProperty;
    },
    describeStringPropertyAccess: function() {
        return describeStringPropertyAccess;
    },
    wellKnownProperties: function() {
        return wellKnownProperties;
    }
});
const isDefinitelyAValidIdentifier = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
function describeStringPropertyAccess(target, prop) {
    if (isDefinitelyAValidIdentifier.test(prop)) {
        return `\`${target}.${prop}\``;
    }
    return `\`${target}[${JSON.stringify(prop)}]\``;
}
function describeHasCheckingStringProperty(target, prop) {
    const stringifiedProp = JSON.stringify(prop);
    return `\`Reflect.has(${target}, ${stringifiedProp})\`, \`${stringifiedProp} in ${target}\`, or similar`;
}
const wellKnownProperties = new Set([
    'hasOwnProperty',
    'isPrototypeOf',
    'propertyIsEnumerable',
    'toString',
    'valueOf',
    'toLocaleString',
    // Promise prototype
    'then',
    'catch',
    'finally',
    // React Promise extension
    'status',
    // 'value',
    // 'error',
    // React introspection
    'displayName',
    '_debugInfo',
    // Common tested properties
    'toJSON',
    '$$typeof',
    '__esModule',
    // Tested by flight when checking for iterables
    '@@iterator'
]);
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.development.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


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
        useLayoutEffect({
            "useSyncExternalStore$2.useLayoutEffect": function() {
                inst.value = value;
                inst.getSnapshot = getSnapshot;
                checkIfSnapshotChanged(inst) && forceUpdate({
                    inst: inst
                });
            }
        }["useSyncExternalStore$2.useLayoutEffect"], [
            subscribe,
            value,
            getSnapshot
        ]);
        useEffect({
            "useSyncExternalStore$2.useEffect": function() {
                checkIfSnapshotChanged(inst) && forceUpdate({
                    inst: inst
                });
                return subscribe({
                    "useSyncExternalStore$2.useEffect": function() {
                        checkIfSnapshotChanged(inst) && forceUpdate({
                            inst: inst
                        });
                    }
                }["useSyncExternalStore$2.useEffect"]);
            }
        }["useSyncExternalStore$2.useEffect"], [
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
    var React = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), objectIs = "function" === typeof Object.is ? Object.is : is, useState = React.useState, useEffect = React.useEffect, useLayoutEffect = React.useLayoutEffect, useDebugValue = React.useDebugValue, didWarnOld18Alpha = !1, didWarnUncachedGetSnapshot = !1, shim = "undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement ? useSyncExternalStore$1 : useSyncExternalStore$2;
    exports.useSyncExternalStore = void 0 !== React.useSyncExternalStore ? React.useSyncExternalStore : shim;
    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
}();
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.development.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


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
    var React = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/next@16.5.2_@babel+core@7.2_e4c46fe5793d41a230988f77eac53c04/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), shim = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/shim/index.js [app-client] (ecmascript)"), objectIs = "function" === typeof Object.is ? Object.is : is, useSyncExternalStore = shim.useSyncExternalStore, useRef = React.useRef, useEffect = React.useEffect, useMemo = React.useMemo, useDebugValue = React.useDebugValue;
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
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/shim/index.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.development.js [app-client] (ecmascript)");
}
}),"[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/shim/with-selector.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/week2_umc/week2-react/node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.development.js [app-client] (ecmascript)");
}
})]);})()

//# sourceMappingURL=1bq1__pnpm_113krsosi0u2-._.js.map