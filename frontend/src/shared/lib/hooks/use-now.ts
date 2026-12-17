"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
let snapshot = Date.now();
let timer: ReturnType<typeof setInterval> | null = null;

function subscribe(listener: () => void) {
    listeners.add(listener);
    if (!timer) {
        snapshot = Date.now();
        timer = setInterval(() => {
            snapshot = Date.now();
            listeners.forEach((l) => l());
        }, 60_000);
    }
    return () => {
        listeners.delete(listener);
        if (listeners.size === 0 && timer) {
            clearInterval(timer);
            timer = null;
        }
    };
}

/** Current timestamp refreshed every minute; null during SSR to avoid hydration mismatch. */
export function useNow(): number | null {
    return useSyncExternalStore(
        subscribe,
        () => snapshot,
        () => null,
    );
}
