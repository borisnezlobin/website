"use client";

import { DiceFiveIcon } from "@phosphor-icons/react/dist/ssr";
import { QuoteShader } from "./quote-shader";
import { useQuoteBag } from "./use-quote-bag";


const quotes = [
    {
        text: "We dream of a brand new start, but we dream in the dark for the most part.",
        source: "Aaron Burr, Hamilton",
    },
    {
        text: "I’ll write my way out... write everything down far as I can see.",
        source: "Alexander Hamilton, Hamilton",
    },
    {
        text: "I love deadlines. I love the whooshing sound they make as they go by.",
        source: "Douglas Adams, The Salmon Of Doubt",
    }, {
        text: "’Til the roof comes off, ’til the lights go out, ’till my legs give out, can’t shut my mouth.",
        source: "Till I Collapse, Eminem",
    },
    {
        text: "Writing is just a socially acceptable form of schizophrenia.",
        source: "E.L. Doctrow",
    },
    {
        text: "Write me off and I’d love to read it.",
        source: "Wake Up, Imagine Dragons",
    },
    {
        text: "Ordinary life is pretty complex stuff.",
        source: "Harvey Pekar",
    },
    {
        text: "This little manuever is gonna cost us 51 years.",
        source: "Me, deleting my database",
    },
    {
        text: "Outliers are those who have been given opportunities.",
        source: "Malcolm Gladwell, Outliers",
    },
    {
        text: "It’s harder to give away fish than it is to catch them.",
        source: "The Winter of Our Discontent"
    },
    {
        text: "Strength and success — they are above morality, above criticism. It seems, then, that it is not what you do, but how you do it and what you call it... The only punishment is for failure.",
        source: "The Winter of Our Discontent"
    },
    {
        text: "And confidence is a stain they can’t wipe off.",
        source: "Drop the World, Lil Wayne"
    },
    {
        text: "I’m not a businessman; I’m a business, man.",
        source: "Jay-Z"
    },
    {
        text: "You can’t concentrate on doing anything if you are thinking, “What’s gonna happen if it doesn’t go right?”",
        source: "Malcolm Gladwell, David and Goliath"
    },
    {
        text: "Because the act of facing overwhelming odds produces greatness and beauty.",
        source: "Malcolm Gladwell, David and Goliath"
    },
    {
        text: "’Til all my sleeves are stained red from all the truth that I’ve said.",
        source: "Secrets, One Republic"
    },
    {
        text: "There’s no mountain I can’t climb, no tower too high, no plane I can’t learn how to fly.",
        source: "My Dad’s Gone Crazy, Eminem"
    },
    {
        text: "I’m going to hell. Who’s coming with me?",
        source: "My Dad’s Gone Crazy, Eminem"
    }, {
        text: "I’m going to Wichita.",
        source: "Seven Nation Army, The White Stripes"
    }, {
        text: "All the words are gonna bleed from me and I will sing no more.",
        source: "Seven Nation Army, The White Stripes"
    }, {
        text: "The issue with quotes, though, is attribution inaccuracy.",
        source: "John F. Kennedy"
    }, {
        text: "You met me at a very strange time in my life.",
        source: "Fight Club"
    }, {
        text: "The ships hung in the sky in much the same way that bricks don’t.",
        source: "The Hitchhiker's Guide to the Galaxy"
    }, {
        text: "In the beginning the Universe was created. This has made a lot of people very angry and been widely regarded as a bad move.",
        source: "The Hitchhiker's Guide to the Galaxy"
    }, {
        text: "He gestured Arthur toward a chair which looked as if it had been made out of the rib cage of a stegosaurus. “It was made out of the rib cage of a stegosaurus,” explained the old man...",
        source: "The Hitchhiker's Guide to the Galaxy"
    }, {
        text: "Close your eyes and let the word paint a thousand pictures.",
        source: "Kanye West"
    }, {
        text: "I'm a product, you're a product. The end of the world is a product.",
        source: "Fallout"
    }, {
        text: "What's the difference between me and you?",
        source: "Dr. Dre"
    }, {
        text: "Nowadays, everybody talks like they got something to say, but nothing comes out when they move their lips, just a bunch of gibberish.",
        source: "Forgot About Dre, Dr. Dre"
    }, {
        text: "We ain't ever getting older.",
        source: "Closer, The Chainsmokers"
    }, {
        text: "Straight from the page of your favorite author...",
        source: "Flashing Lights, Ye"
    }, {
        text: "You are not invited to the other side of sanity.",
        source: "ET, Katy Perry"
    }, {
        text: "Only I could have lived this life.",
        source: "Boris Nezlobin"
    }, {
        text: "I’m not a writer, I’m a choir filled with coke lines.",
        source: "The Landing, Apashe & Wasiu"
    }, {
        text: "Smoke weed every day.",
        source: "The Next Episode, Dr. Dre"
    }, {
        text: "(What NWA said)",
        source: "NWA"
    }, {
        text: "It’s this, the high life. The mountains stood in the distance, still watching...",
        source: "This The High Life, Boris Nezlobin"
    }, {
        text: "And we will never be alone again, because it doesn’t happen every day.",
        source: "Instant Crush, Daft Punk"
    }, {
        text: "If you ask, lost my soul / Drivin’ fast, lost control / Off the road, jaw was broke / ’Member we all was broke / ’Member I’m comin’ back / I’ll be takin’ all the stacks, oh",
        source: "Pt. 2, Ye"
    }, {
        text: "It’s 4a.m. and I can’t sleep.",
        source: "Coldest Winter, Ye"
    }, {
        text: "When I die, they’ll read this and say a genius wrote it.",
        source: "50 Cent"
    }, {
        text: "Reise, reise.",
        source: "Reise, Reise, Rammstein"
    }, {
        text: "The early morning DJ says democracy’s a joke.",
        source: "Comfort Eagle, CAKE"
    }, {
        text: "You’re sitting there thinking your thoughts.",
        source: "Commissioning a Symphony in C, CAKE"
    }, {
        text: "Am I insane?",
        source: "Fire, The Score"
    }, {
        text: "Half-way and one step forward.",
        source: "Marilyn Manson"
    }, {
        text: "That’s me in the corner, that’s me in the spotlight.",
        source: "Losing My Religion, R.E.M."
    }, {
        text: "I wanna play the game, I want the friction.",
        source: "Time Is Running Out, Muse"
    }, {
        text: "Where’s your heart?",
        source: "Famous Last Words, My Chemical Romance"
    }, {
        text: "I’ll stop my plans / But you’ll have to tie me down and then break both my hands",
        source: "Jumpsuit, Twenty One Pilots"
    }, {
        text: "Insanity laughs under pressure.",
        source: "Under Pressure, Queen"
    }, {
        text: "‘If he be Mr. Hyde,’ he had thought, ‘I shall be Mr. Seek.’",
        source: "Robert Louis Stevenson, Strange Case of Dr Jekyll and Mr Hyde"
    }, {
        text: "…with every guarantee of an honourable and distinguished future.",
        source: "Robert Louis Stevenson, Henry Jekyll’s Full Statement of the Case"
    }, {
        text: "Yes, I was bursting with a longing to be immortal.",
        source: "Albert Camus, The Fall"
    }
];


const RandomQuote: React.FC<{ visible?: boolean; sliced?: boolean }> = ({ visible, sliced }) => {
    const [index, showNextQuote] = useQuoteBag(quotes.length);

    return (
        <>
            <center className="w-full print:hidden relative mb-2 h-48" style={{ overflow: "visible" }}>
                <QuoteShader
                    text={quotes[index].text}
                    source={quotes[index].source}
                    illustrated={!!visible}
                    active={!!sliced}
                    className="absolute inset-0"
                />
                <p className="sr-only">
                    {quotes[index].text} — {quotes[index].source}
                </p>
            </center>
            <div className="w-full flex items-center justify-center mb-6">
                <p
                    onClick={showNextQuote}
                    className="group link mt-4 cursor-pointer font-semibold justify-center"
                >
                    <DiceFiveIcon className="group-hover:rotate-[35deg] transition-transform duration-300 text-xl group-active:scale-125" />
                    <span className="">
                        Get another quote
                    </span>
                </p>
            </div>
        </>
    );
};

export default RandomQuote;