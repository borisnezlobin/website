"use client";

import { useState } from "react";
import { CHANNELS, EMAIL_ACTIONS, EMAIL_ADDRESS, EMAIL_STATION } from "../channels";
import { useCopyFeedback } from "../lib/use-copy-feedback";
import { ChannelActionControl } from "./channel-action";
import { UI_EASE } from "./tones";

type EmailReadoutProps = { station: number; onPreview: () => void };

const CROSSFADE = `col-start-1 row-start-1 transition-[opacity,filter] duration-200 ${UI_EASE}`;
const SHOWN = "opacity-100 blur-0";
const HIDDEN = "opacity-0 blur-sm";
const READOUT_TYPE = "max-w-full select-text text-2xl leading-tight [overflow-wrap:anywhere] sm:text-3xl md:text-5xl";

export function EmailReadout({ station, onPreview }: EmailReadoutProps) {
    const { copied, copy } = useCopyFeedback();
    const previewedHandle = useLastPreviewedHandle(station);
    const showingHandle = station !== EMAIL_STATION;

    return (
        <section aria-label="Email" onPointerEnter={onPreview} onFocus={onPreview} className="flex w-full flex-col items-center gap-5 text-center">
            <div className="grid w-full justify-items-center">
                <p className={`${READOUT_TYPE} ${CROSSFADE} ${showingHandle ? HIDDEN : SHOWN}`}>{EMAIL_ADDRESS}</p>
                <p aria-hidden="true" className={`${READOUT_TYPE} pointer-events-none ${CROSSFADE} ${showingHandle ? SHOWN : HIDDEN}`}>
                    {previewedHandle}
                </p>
            </div>
            <div className={`flex flex-wrap items-center justify-center gap-x-6 gap-y-3 ${CROSSFADE} ${showingHandle ? "opacity-0" : "opacity-100"}`}>
                {EMAIL_ACTIONS.map((action, index) => (
                    <ChannelActionControl
                        key={action.label}
                        action={action}
                        tone={index === 0 ? "solid" : "quiet"}
                        copied={action.kind === "copy" && copied === action.value}
                        onCopy={copy}
                    />
                ))}
            </div>
            <p role="status" className="sr-only">{copied ? `Copied ${copied}` : ""}</p>
        </section>
    );
}

// Keeps the last channel's handle after the pointer leaves, so it fades out instead of vanishing.
function useLastPreviewedHandle(station: number) {
    const [handle, setHandle] = useState("");
    const channel = CHANNELS[station];
    const current = station === EMAIL_STATION ? handle : channel.handle ?? channel.name;
    if (current !== handle) setHandle(current);
    return current;
}
