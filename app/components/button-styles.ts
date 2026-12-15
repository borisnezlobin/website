export const baseButtonClass = "rounded-lg font-semibold px-8 py-2 transition-transform duration-300 transform focus:ring-2 shadow-lg dark:shadow-primary/10 transition hover:-translate-y-0.5 active:translate-y-0.5";

export const secondaryButtonClass = `${baseButtonClass} bg-transparent text-light dark:shadow-none dark:text-dark ring-1 ring-inset ring-muted dark:ring-muted-dark focus-visible:ring-2 focus-visible:ring-primary`;

// A plain filled control, for surfaces where a shadow would muddy the page (the type pages' film and downloads).
export const filledButtonClass = "bg-light-raised dark:bg-dark-raised text-light dark:text-dark inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 transition-[scale,color] duration-150 ease-out hover:text-primary dark:hover:text-primary-dark active:scale-[0.96] motion-reduce:active:scale-100 outline-none focus-visible:ring-2 focus-visible:ring-primary";
