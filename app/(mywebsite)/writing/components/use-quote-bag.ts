"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "quote-bag";

type QuoteBag = { size: number; remaining: number[] };

function shuffledIndices(size: number, avoidFirst?: number): number[] {
    const indices = Array.from({ length: size }, (_, i) => i);
    for (let i = size - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    if (size > 1 && indices[0] === avoidFirst) [indices[0], indices[1]] = [indices[1], indices[0]];
    return indices;
}

function isUsableBag(bag: unknown, size: number): bag is QuoteBag {
    if (!bag || typeof bag !== "object") return false;
    const { size: storedSize, remaining } = bag as QuoteBag;
    return storedSize === size && Array.isArray(remaining) && remaining.every((i) => Number.isInteger(i) && i >= 0 && i < size);
}

function readBag(size: number): number[] {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
        return isUsableBag(stored, size) ? stored.remaining : [];
    } catch {
        return [];
    }
}

function writeBag(size: number, remaining: number[]) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ size, remaining }));
    } catch {
        // Storage can be blocked; the bag then lasts only for this page view.
    }
}

/**
 * Deals quotes like cards from a shuffled deck, so none repeats until every one has been shown.
 * The deck survives reloads in localStorage, and a reshuffled deck never opens on the quote just shown.
 */
export function useQuoteBag(size: number): [number, () => void] {
    const [index, setIndex] = useState(0);

    const deal = useCallback(
        (previous?: number) => {
            const remaining = readBag(size);
            const deck = remaining.length > 0 ? remaining : shuffledIndices(size, previous);
            const [next, ...rest] = deck;
            writeBag(size, rest);
            setIndex(next);
        },
        [size],
    );

    useEffect(() => deal(), [deal]);

    const showNext = useCallback(() => deal(index), [deal, index]);

    return [index, showNext];
}
