import { Separator } from "@/app/components/separator";
import { SocialLinks } from "@/app/components/social-links";
import {
    TextAlignCenterIcon as HighlighterCircleIcon,
    AtomIcon as Atom,
    HouseIcon as House,
    AddressBookIcon as AddressBook,
    NewspaperIcon as Newspaper,
    HighlighterCircleIcon as HighlighterCircle,
    CameraIcon,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export const FOOTER_ID = "site-footer";
const SITE_FIRST_PUBLISHED_YEAR = 2023;
const copyrightNotice = () => `Copyright Boris Nezlobin ${SITE_FIRST_PUBLISHED_YEAR}–${new Date().getFullYear()}. All rights reserved.`;

const LinkWithIcon = ({
    href,
    title,
    children,
    Icon,
}: {
    href: string;
    title: string;
    children?: React.ReactNode;
    Icon: any;
}) => {
    return (
        <Link
            href={href}
            aria-label={title}
            target={href.startsWith("/") ? "_self" : "_blank"}
            className="flex flex-row justify-start items-center gap-2 group cursor-pointer link"
        >
            <Icon className="w-6 h-6 transition-colors duration-300" />
            <p className="">
                {children}
            </p>
        </Link>
    );
};

const Footer = () => {
    return (
        <>
            <footer
                id={FOOTER_ID}
                className="print:hidden relative z-0 max-w-6xl mx-auto mt-4 flex flex-wrap md:pl-8 pb-24 justify-start items-center py-12 border-t gap-8 border-muted dark:border-muted-dark"
            >
                <section data-nosnippet>
                    <p className="pl-8 md:pl-0 text-muted dark:text-muted-dark mb-2">
                        About Me
                    </p>
                    <div className="pl-8 md:pl-0 flex flex-row gap-2 justify-start items-start flex-wrap">
                        <span>
                            <LinkWithIcon title="Home" href="/" Icon={House}>
                                Home
                            </LinkWithIcon>
                        </span>
                        <span>
                            <Separator />
                        </span>
                        <span>
                            <LinkWithIcon title="Contact" href="/contact" Icon={AddressBook}>
                                Contact
                            </LinkWithIcon>
                        </span>
                    </div>
                </section>

                <Separator size="xlarge" className="hidden md:flex" />

                <section data-nosnippet>
                    <p className="pl-8 md:pl-0 text-muted dark:text-muted-dark mb-2">
                        My Work
                    </p>
                    <div className="pl-8 md:pl-0 flex flex-row gap-2 gap-y-4 justify-start items-start flex-wrap">
                        <span>
                            <LinkWithIcon title="Projects" href="/projects" Icon={Atom}>
                                Projects
                            </LinkWithIcon>
                        </span>
                        <span>
                            <Separator />
                        </span>
                        <span>
                            <LinkWithIcon title="Writing" href="/writing" Icon={Newspaper}>
                                Writing
                            </LinkWithIcon>
                        </span>
                        <span>
                            <Separator />
                        </span>
                        <span>
                            <LinkWithIcon title="Notes" href="/notes" Icon={HighlighterCircleIcon}>
                                Notes
                            </LinkWithIcon>
                        </span>
                        <span>
                            <Separator />
                        </span>
                        <span>
                            <LinkWithIcon title="Photography" href="/photography" Icon={CameraIcon}>
                                Photography
                            </LinkWithIcon>
                        </span>
                    </div>
                </section>

                <Separator size="xlarge" className="hidden md:flex" />

                <section data-nosnippet className="pl-8 md:pl-0 md:pr-8">
                    <p className="text-muted dark:text-muted-dark mb-2">Contact Me</p>
                    <div className="flex flex-row gap-2 justify-start items-start flex-wrap text-color">
                        <SocialLinks />
                    </div>
                </section>

                <p className="w-full text-muted dark:text-muted-dark text-center mt-8">
                    <span data-nosnippet>{copyrightNotice()}</span>
                </p>

                <p className="w-full pl-8">
                    <span data-nosnippet className="vectra">Boris Nezlobin.</span>
                </p>
            </footer>

            <p aria-hidden className="w-full text-center hidden print:flex gap-4 justify-between items-center print-footer border-t pt-2 border-muted">
                <Link href="https://www.borisnezlobin.com" className="font-bold underline">
                    borisnezlobin.com
                </Link>
                <span className="text-muted dark:text-muted-dark">
                    {copyrightNotice()}
                </span>
            </p>

        </>
    );
};

export default Footer;
