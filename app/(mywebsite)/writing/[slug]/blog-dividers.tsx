"use client";

import { useEffect } from "react";
import { createSpinDrive, dividerMask } from "@/app/lib/spin-drive";

// component that replaces <hr> in blogs with a thin spin-drive texture band thingy
export function BlogDividers() {
    useEffect(() => {
        const root = document.querySelector(".blog-article");
        if (!root) return;

        root.querySelectorAll("hr").forEach((hr) => {
            const canvas = document.createElement("canvas");
            canvas.className = "blog-divider-canvas";
            canvas.style.display = "block";
            canvas.style.width = "100%";
            canvas.style.height = "30px";
            const wrap = document.createElement("div");
            wrap.setAttribute("aria-hidden", "true");
            // The band bleeds 3.5rem past the text column only where the page has that much margin; on a phone
            // the bleed would push the page wider than the screen and let it scroll sideways.
            wrap.className = "my-[2.4rem] md:-mx-14 md:w-[calc(100%+7rem)]";
            wrap.appendChild(canvas);
            hr.replaceWith(wrap);
        });

        const cleanups: Array<() => void> = [];
        root.querySelectorAll<HTMLCanvasElement>("canvas.blog-divider-canvas").forEach((canvas) => {
            cleanups.push(createSpinDrive(canvas, dividerMask, { cell: 13 }));
        });
        return () => cleanups.forEach((c) => c());
    }, []);

    return null;
}
