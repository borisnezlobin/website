import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';
import { SIGNED_NAME } from './signed-name';

export const runtime = 'edge';

const SIGNATURE_PX_PER_UNIT = 60 / SIGNED_NAME.unitsPerEm;

async function loadFont(origin: string, file: string): Promise<ArrayBuffer | null> {
    try {
        const res = await fetch(`${origin}/${file}`);
        if (!res.ok) return null;
        return await res.arrayBuffer();
    } catch {
        return null;
    }
}

export async function GET(request: NextRequest) {
    const params = request.nextUrl.searchParams;
    const origin = request.nextUrl.origin;

    // Satori reads static TTF and OTF only, so the title takes idolic Serif's static Regular from the release, with
    // Charter behind it for characters idolic doesn't have yet.
    const [idolic, charter] = await Promise.all([
        loadFont(origin, "type/idolic/idolicSerif-Regular.ttf"),
        loadFont(origin, "Charter Regular.ttf"),
    ]);

    const title = params.get("title") || "Boris Nezlobin.";
    const subtitle = params.get("subtitle") || "";

    const withoutAuthor = (value: string) => value
        .replace(/\s*(?:by\s+)?Boris Nezlobin\.?/gi, "")
        .trim()
        .replace(/[,.—-]+$/, "");
    const standfirst = withoutAuthor(subtitle);

    const titleSize = title.length > 90 ? 46 : title.length > 48 ? 56 : 68;

    const fonts = [
        idolic && { name: 'idolic Serif', data: idolic, style: 'normal' as const },
        charter && { name: 'Charter', data: charter, style: 'normal' as const },
    ].filter(Boolean) as { name: string; data: ArrayBuffer; style: 'normal' }[];

    return new ImageResponse(
        (
            <div
                tw="flex flex-col w-full h-full bg-[#f5f5f5] p-20"
                style={{ fontFamily: 'idolic Serif, Charter' }}
            >
                <div tw="flex flex-1 flex-col justify-center">
                    <p
                        tw="flex m-0 text-[#232323]"
                        style={{ fontSize: titleSize, lineHeight: 1.14 }}
                    >
                        {title}
                    </p>
                    {standfirst ? (
                        <p tw="flex mt-5 mb-0 text-2xl text-[#707070]">{standfirst}</p>
                    ) : null}
                </div>

                <div tw="flex w-full justify-end">
                    <svg
                        viewBox={SIGNED_NAME.viewBox}
                        width={SIGNED_NAME.width * SIGNATURE_PX_PER_UNIT}
                        height={SIGNED_NAME.height * SIGNATURE_PX_PER_UNIT}
                    >
                        <path d={SIGNED_NAME.outline} fill="#2b2b2b" />
                    </svg>
                </div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
            fonts,
        }
    );
}
