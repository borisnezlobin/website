/** Page coordinates of points inside the hero whale, and the way it is swimming. */
export type FlockRelease = {
    points: [number, number][];
    heading: [number, number];
    centre: [number, number];
};

type Listener = (release: FlockRelease) => void;

let released: FlockRelease | null = null;
const listeners = new Set<Listener>();

export function releaseFlock(release: FlockRelease) {
    released = release;
    listeners.forEach((listener) => listener(release));
}

/** Calls back once the hero has revealed, straight away if it already has. */
export function onFlockRelease(listener: Listener) {
    if (released) listener(released);
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

type RevealListener = () => void;
let revealed = false;
const revealListeners = new Set<RevealListener>();

export function announceReveal() {
    revealed = true;
    revealListeners.forEach((listener) => listener());
}

export function onReveal(listener: RevealListener) {
    if (revealed) listener();
    revealListeners.add(listener);
    return () => {
        revealListeners.delete(listener);
    };
}
