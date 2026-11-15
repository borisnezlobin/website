import "../styles/globals.css";
import "../styles/obsidian.css";
import "../styles/code-styler.css";
import getMetadata from "../lib/metadata";
import Footer from "../components/footer";
import Link from "next/link";
import SocialLinksBubble from "@/app/components/social-links-bubble";
// import { ThemeProvider } from 'next-themes'
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Theme } from "../components/theme";
import TopBar from "../components/topbar";

export const metadata = { ...getMetadata({}), alternates: { canonical: "./" } };

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link rel="alternate" type="application/rss+xml" title="Boris Nezlobin" href="/feed.xml" />
                <link
                    rel="preload"
                    as="font"
                    type="font/woff2"
                    href="/charter_regular.woff2"
                    crossOrigin="anonymous"
                />
            </head>
            <body suppressHydrationWarning>
                <Theme>
                    <div className="w-screen min-w-screen min-h-[100svh] print:min-h-0 ">
                        <div className="">
                            <TopBar />
                            <div className="w-full h-full bg-light-background dark:bg-dark-background pt-[3rem] print:pt-0 print:pb-4">
                                {children}
                            </div>
                            <Footer />
                        </div>
                        <SocialLinksBubble />
                    </div>
                </Theme>
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}
