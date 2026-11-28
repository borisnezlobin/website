"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

interface AbbreviationProps {
    label: string;
    children: React.ReactNode;
    className?: string;
}

const VIEWPORT_GUTTER = 8;
const GAP_ABOVE_TERM = 8;

const subscribeToNothing = () => () => {};
const useIsClient = () =>
    useSyncExternalStore(
        subscribeToNothing,
        () => true,
        () => false,
    );

type TooltipPosition = { left: number; top: number };

// The tooltip is fixed to the viewport, so it can never widen the page, and is
// placed above its term, slid sideways as needed to stay on screen. It keeps its
// last position after closing so it fades out where it was.
function useTooltipPosition(
    termRef: React.RefObject<HTMLButtonElement | null>,
    tooltipRef: React.RefObject<HTMLSpanElement | null>,
    isOpen: boolean,
): TooltipPosition {
    const [position, setPosition] = useState<TooltipPosition>({ left: 0, top: 0 });

    useLayoutEffect(() => {
        if (!isOpen) return;
        const place = () => {
            const term = termRef.current?.getBoundingClientRect();
            const tooltip = tooltipRef.current?.getBoundingClientRect();
            if (!term || !tooltip) return;
            const centred = term.left + term.width / 2 - tooltip.width / 2;
            const maxLeft = window.innerWidth - VIEWPORT_GUTTER - tooltip.width;
            setPosition({ left: Math.max(VIEWPORT_GUTTER, Math.min(centred, maxLeft)), top: term.top - GAP_ABOVE_TERM });
        };
        place();
        window.addEventListener("scroll", place, true);
        window.addEventListener("resize", place);
        return () => {
            window.removeEventListener("scroll", place, true);
            window.removeEventListener("resize", place);
        };
    }, [termRef, tooltipRef, isOpen]);

    return position;
}

export const Abbreviation = ({ label, children, className }: AbbreviationProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLSpanElement>(null);
    const termRef = useRef<HTMLButtonElement>(null);
    const tooltipRef = useRef<HTMLSpanElement>(null);
    const tooltipId = useId();
    const position = useTooltipPosition(termRef, tooltipRef, isOpen);
    const isClient = useIsClient();

    useEffect(() => {
        if (!isOpen) return;

        const closeOnOutsideInteraction = (event: PointerEvent) => {
            if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };

        document.addEventListener("pointerdown", closeOnOutsideInteraction);
        document.addEventListener("keydown", closeOnEscape);
        return () => {
            document.removeEventListener("pointerdown", closeOnOutsideInteraction);
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, [isOpen]);

    return (
        <span ref={containerRef} className="relative inline align-baseline">
            <button
                ref={termRef}
                type="button"
                aria-describedby={isOpen ? tooltipId : undefined}
                aria-expanded={isOpen}
                onClick={() => setIsOpen((open) => !open)}
                onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setIsOpen(true);
                }}
                onPointerLeave={(e) => {
                    if (e.pointerType === "mouse") setIsOpen(false);
                }}
                onFocus={(e) => {
                    if (e.currentTarget.matches(":focus-visible")) setIsOpen(true);
                }}
                onBlur={() => setIsOpen(false)}
                className={`inline align-baseline cursor-help underline decoration-dotted decoration-current underline-offset-4 ${className ?? ""}`}
            >
                {children}
            </button>
            {isClient &&
                createPortal(
                    <span
                        ref={tooltipRef}
                        id={tooltipId}
                        role="tooltip"
                        style={position}
                        className={`pointer-events-none fixed z-50 w-max max-w-[min(18rem,70vw)] rounded-lg bg-neutral-900 px-3 py-1.5 text-center text-xs font-normal leading-snug text-white shadow-lg transition-[opacity,transform] duration-150 dark:bg-white dark:text-neutral-900 ${
                            isOpen ? "opacity-100 -translate-y-full" : "-translate-y-[calc(100%-4px)] opacity-0"
                        }`}
                        aria-hidden={!isOpen}
                    >
                        {label}
                    </span>,
                    document.body,
                )}
        </span>
    );
};
