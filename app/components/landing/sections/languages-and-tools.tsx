import { Abbreviation } from "@/app/components/abbreviation";
import { listToString } from "@/app/utils/list-to-string";

const LANGUAGES = ["Python", "Java", "C", "TypeScript/JavaScript", "C#", "SQL"];

const TOOLS = ["Git", "Linux", "Docker", "MongoDB", "Supabase", "PostgreSQL", "Firebase", "Google Analytics", "Figma", "OpenCV", "NumPy"];

const SMALL_NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

const countInWords = (count: number) => SMALL_NUMBER_WORDS[count] ?? String(count);

export function LanguagesAndTools() {
    return (
        <p className="w-full max-w-6xl mx-auto px-8 pt-6 md:pt-8 pb-24 md:pb-32 text-lg md:text-xl print:hidden">
            I write code in{" "}
            <Abbreviation label={listToString(LANGUAGES)}>{countInWords(LANGUAGES.length)} languages</Abbreviation> and{" "}
            <Abbreviation label={listToString(TOOLS)}>{countInWords(TOOLS.length)} tools</Abbreviation>.
        </p>
    );
}
