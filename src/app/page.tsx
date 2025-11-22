"use client";

import { useMemo, useState } from "react";
import {
  BookOpenText,
  Globe2,
  Languages,
  MapPin,
  Search,
  Sparkles,
} from "lucide-react";

type Greeting = {
  language: string;
  nativeName: string;
  greeting: string;
  phonetic: string;
  script: string;
  regions: string[];
  meaning: string;
  tip: string;
};

const greetings: Greeting[] = [
  {
    language: "English",
    nativeName: "English",
    greeting: "Hello",
    phonetic: "hə-ˈlō",
    script: "Latin",
    regions: ["Global", "Europe", "North America"],
    meaning: "Simple everyday greeting suitable for most situations.",
    tip: "Friendly tone is more important than volume; keep it upbeat.",
  },
  {
    language: "Spanish",
    nativeName: "Español",
    greeting: "Hola",
    phonetic: "OH-lah",
    script: "Latin",
    regions: ["Europe", "South America", "North America"],
    meaning: "Used any time of day, formal or informal.",
    tip: "Let the 'h' stay silent and keep the rhythm short and bright.",
  },
  {
    language: "French",
    nativeName: "Français",
    greeting: "Bonjour",
    phonetic: "bohn-ZHOOR",
    script: "Latin",
    regions: ["Europe", "Africa", "Canada"],
    meaning: "Literally 'good day'; works until early evening.",
    tip: "Soften the 'n' and exaggerate the 'zh' sound for warmth.",
  },
  {
    language: "Japanese",
    nativeName: "日本語",
    greeting: "こんにちは",
    phonetic: "kon-nee-chee-wah",
    script: "Hiragana",
    regions: ["Asia"],
    meaning: "Polite daytime greeting meaning 'this day is'.",
    tip: "Slightly bow while greeting to show respect.",
  },
  {
    language: "Mandarin Chinese",
    nativeName: "普通话",
    greeting: "你好",
    phonetic: "neeˇ howˇ",
    script: "Han",
    regions: ["Asia", "Global"],
    meaning: "Literal translation is 'you good'.",
    tip: "Keep both syllables short; tone marks (ˇ) indicate rising tone.",
  },
  {
    language: "Arabic",
    nativeName: "العربية",
    greeting: "مرحبا",
    phonetic: "mar-ha-ba",
    script: "Arabic",
    regions: ["Middle East", "Africa"],
    meaning: "Universal greeting, often followed by 'ahlan'.",
    tip: "Roll the 'r' lightly and emphasize the second syllable.",
  },
  {
    language: "Swahili",
    nativeName: "Kiswahili",
    greeting: "Habari",
    phonetic: "hah-BAH-ree",
    script: "Latin",
    regions: ["Africa"],
    meaning: "Asks 'How are things?'; reply with 'nzuri'.",
    tip: "Smile while greeting—it's part of East African warmth.",
  },
  {
    language: "Hindi",
    nativeName: "हिन्दी",
    greeting: "नमस्ते",
    phonetic: "nah-muh-stay",
    script: "Devanagari",
    regions: ["Asia"],
    meaning: "Means 'I bow to you', both greeting and farewell.",
    tip: "Join hands at chest level for a culturally respectful touch.",
  },
  {
    language: "German",
    nativeName: "Deutsch",
    greeting: "Hallo",
    phonetic: "HAH-loh",
    script: "Latin",
    regions: ["Europe"],
    meaning: "Informal greeting used throughout the day.",
    tip: "Keep vowels sharp and concise for a natural sound.",
  },
  {
    language: "Russian",
    nativeName: "Русский",
    greeting: "Здравствуйте",
    phonetic: "ZDRA-stvooy-tye",
    script: "Cyrillic",
    regions: ["Europe", "Asia"],
    meaning: "Formal greeting meaning 'be healthy'.",
    tip: "Drop the 'v' slightly to avoid overpronouncing the cluster.",
  },
  {
    language: "Portuguese",
    nativeName: "Português",
    greeting: "Olá",
    phonetic: "oh-LAH",
    script: "Latin",
    regions: ["Europe", "South America", "Africa"],
    meaning: "Friendly greeting used anytime, anywhere.",
    tip: "Brazilian Portuguese gives the 'L' a soft 'w' touch.",
  },
  {
    language: "Zulu",
    nativeName: "isiZulu",
    greeting: "Sawubona",
    phonetic: "sah-woo-BOH-nah",
    script: "Latin",
    regions: ["Africa"],
    meaning: "Means 'I see you'; acknowledges the other person fully.",
    tip: "Respond with 'Yebo, sawubona' to return the acknowledgement.",
  },
  {
    language: "Icelandic",
    nativeName: "Íslenska",
    greeting: "Halló",
    phonetic: "ha-LOH",
    script: "Latin",
    regions: ["Europe"],
    meaning: "Polite greeting for locals and visitors alike.",
    tip: "Keep the accent on the second syllable for an authentic feel.",
  },
  {
    language: "Turkish",
    nativeName: "Türkçe",
    greeting: "Merhaba",
    phonetic: "mehr-hah-BAH",
    script: "Latin",
    regions: ["Europe", "Asia"],
    meaning: "Friendly and neutral greeting; works day and evening.",
    tip: "Blend the 'r' softly and brighten the final syllable.",
  },
  {
    language: "Korean",
    nativeName: "한국어",
    greeting: "안녕하세요",
    phonetic: "ahn-nyong-ha-se-yo",
    script: "Hangul",
    regions: ["Asia"],
    meaning: "Means 'are you at peace?'; polite and versatile.",
    tip: "Add a small head nod for extra respect in formal settings.",
  },
  {
    language: "Greek",
    nativeName: "Ελληνικά",
    greeting: "Γεια σας",
    phonetic: "yah sahs",
    script: "Greek",
    regions: ["Europe"],
    meaning: "Formal 'hello' meaning 'be well'.",
    tip: "Use 'γεια σου (yah soo)' with friends and family.",
  },
  {
    language: "Finnish",
    nativeName: "Suomi",
    greeting: "Hei",
    phonetic: "hay",
    script: "Latin",
    regions: ["Europe"],
    meaning: "Short, friendly greeting usable everywhere.",
    tip: "Keep it crisp—Finnish speech favors clean vowels.",
  },
  {
    language: "Maori",
    nativeName: "Te Reo Māori",
    greeting: "Kia ora",
    phonetic: "kee-ah OR-ah",
    script: "Latin",
    regions: ["Oceania"],
    meaning: "Means 'be well'; expresses gratitude and respect.",
    tip: "Hold the 'kia' smoothly and voice the 'r' gently.",
  },
  {
    language: "Indonesian",
    nativeName: "Bahasa Indonesia",
    greeting: "Halo",
    phonetic: "HAH-lo",
    script: "Latin",
    regions: ["Asia"],
    meaning: "Simple greeting adopted from global usage.",
    tip: "Smile broadly—Indonesian greetings are warm and welcoming.",
  },
  {
    language: "Yoruba",
    nativeName: "Èdè Yorùbá",
    greeting: "Bawo ni",
    phonetic: "bah-woh nee",
    script: "Latin",
    regions: ["Africa"],
    meaning: "Literally 'How is it?'; standard hello in Yoruba-speaking areas.",
    tip: "Reply with 'Mo wa pa', meaning 'I am fine'.",
  },
];

const regionFilters = [
  "All regions",
  "Africa",
  "Asia",
  "Europe",
  "North America",
  "South America",
  "Oceania",
  "Middle East",
  "Global",
];

const sanitizeSearch = (value: string) =>
  value.trim().replace(/\s+/g, " ").toLowerCase();

const escapeRegExp = (input: string) =>
  input.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");

const highlightTerm = (text: string, term: string) => {
  if (!term) {
    return text;
  }

  const regex = new RegExp(`(${escapeRegExp(term)})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <mark
        key={`${part}-${index}`}
        className="rounded bg-amber-200 px-1 py-0.5 text-amber-900"
      >
        {part}
      </mark>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  );
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeRegion, setActiveRegion] = useState(regionFilters[0]);
  const highlightedQuery = sanitizeSearch(query);

  const stats = useMemo(() => {
    const uniqueScripts = new Set(greetings.map((greeting) => greeting.script));
    const uniqueRegions = new Set(
      greetings.flatMap((greeting) => greeting.regions),
    );
    const todaysGreeting =
      greetings[new Date().getUTCDate() % greetings.length];

    return {
      totalLanguages: greetings.length,
      scriptCount: uniqueScripts.size,
      regionCount: uniqueRegions.size,
      feature: todaysGreeting,
    };
  }, []);

  const normalizedQuery = sanitizeSearch(query);
  const filteredGreetings = greetings.filter((greeting) => {
    const matchesRegion =
      activeRegion === regionFilters[0] ||
      greeting.regions.includes(activeRegion);

    if (!normalizedQuery) {
      return matchesRegion;
    }

    const aggregatedFields = [
      greeting.language,
      greeting.nativeName,
      greeting.greeting,
      greeting.phonetic,
      greeting.script,
      greeting.regions.join(" "),
    ]
      .join(" ")
      .toLowerCase();

    return matchesRegion && aggregatedFields.includes(normalizedQuery);
  });

  return (
    <main className="relative flex min-h-screen flex-col gap-8 bg-gradient-to-br from-sky-50 via-emerald-50 to-indigo-100 px-6 py-16 text-zinc-900">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-sky-200/60 via-emerald-200/40 to-transparent blur-3xl" />
      <section className="mx-auto flex w-full max-w-screen-xl flex-col gap-8 rounded-3xl bg-white/80 p-8 shadow-xl ring-1 ring-white/40 backdrop-blur">
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700 ring-1 ring-sky-600/20">
              <Sparkles className="mr-2 size-4" aria-hidden />
              Multilingual greeter
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
              Hello Finder
            </h1>
            <p className="max-w-2xl text-lg text-slate-600">
              Explore warm greetings from around the globe, including
              pronunciation tips, cultural notes, and when to use each phrase.
              Perfect for travelers, language learners, and curious conversationalists.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 rounded-2xl border border-dashed border-emerald-200/70 bg-emerald-50/80 p-4 md:w-80">
            <div className="flex items-center gap-3 text-emerald-700">
              <Sparkles className="size-5" aria-hidden />
              <span className="font-semibold uppercase tracking-wide text-xs">
                Greeting spotlight
              </span>
            </div>
            <div className="text-sm text-emerald-700">
              <p className="font-semibold">
                {stats.feature.language} · {stats.feature.nativeName}
              </p>
              <p className="text-lg font-semibold">{stats.feature.greeting}</p>
              <p className="text-emerald-600">/{stats.feature.phonetic}/</p>
              <p className="mt-2 text-emerald-700/80">{stats.feature.tip}</p>
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="flex items-center gap-4 rounded-2xl bg-white/90 p-6 shadow-sm ring-1 ring-sky-100">
            <Languages className="size-12 rounded-full bg-sky-100 p-3 text-sky-600" aria-hidden />
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Languages covered
              </p>
              <p className="text-3xl font-semibold text-slate-900">
                {stats.totalLanguages}
              </p>
            </div>
          </article>
          <article className="flex items-center gap-4 rounded-2xl bg-white/90 p-6 shadow-sm ring-1 ring-emerald-100">
            <BookOpenText className="size-12 rounded-full bg-emerald-100 p-3 text-emerald-600" aria-hidden />
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Writing systems
              </p>
              <p className="text-3xl font-semibold text-slate-900">
                {stats.scriptCount}
              </p>
            </div>
          </article>
          <article className="flex items-center gap-4 rounded-2xl bg-white/90 p-6 shadow-sm ring-1 ring-indigo-100">
            <Globe2 className="size-12 rounded-full bg-indigo-100 p-3 text-indigo-600" aria-hidden />
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Regions represented
              </p>
              <p className="text-3xl font-semibold text-slate-900">
                {stats.regionCount}
              </p>
            </div>
          </article>
        </section>

        <section className="flex flex-col gap-4 rounded-3xl bg-slate-900 p-6 text-slate-100 shadow-lg">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <h2 className="text-2xl font-semibold">Find your greeting</h2>
            <p className="max-w-xl text-sm text-slate-300">
              Search by language, script, pronunciation, or region. Filter
              within a single region to prepare for your next conversation.
            </p>
          </div>
          <div className="relative flex flex-col gap-3 md:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Search greetings</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search for 'bonjour', 'Cyrillic', or 'Africa'..."
                className="w-full rounded-2xl border border-slate-700/40 bg-slate-800 pl-12 pr-4 py-3 text-base text-slate-100 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-400/20"
              />
            </label>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:justify-end">
              {regionFilters.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setActiveRegion(region)}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    activeRegion === region
                      ? "border-emerald-400 bg-emerald-400 text-slate-900 shadow-lg shadow-emerald-500/30"
                      : "border-slate-700 bg-slate-800 text-slate-200 hover:border-emerald-400/50 hover:text-white"
                  }`}
                >
                  {region === "All regions" ? (
                    <Globe2 className="size-4" aria-hidden />
                  ) : (
                    <MapPin className="size-4" aria-hidden />
                  )}
                  {region}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          {filteredGreetings.map((greeting) => (
            <article
              key={greeting.language}
              className="group flex flex-col gap-4 rounded-3xl bg-white/90 p-6 shadow-md ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {highlightTerm(
                      `${greeting.language} • ${greeting.nativeName}`,
                      highlightedQuery,
                    )}
                  </h3>
                  <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
                    {greeting.script} script
                  </p>
                </div>
                <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                  {greeting.regions[0]}
                </div>
              </div>
              <div className="space-y-3 rounded-2xl bg-gradient-to-br from-slate-100 via-white to-slate-50 p-4 shadow-inner">
                <p className="text-4xl font-semibold text-slate-900">
                  {highlightTerm(greeting.greeting, highlightedQuery)}
                </p>
                <p className="text-sm text-slate-500">
                  Pronounce it like{" "}
                  <span className="font-semibold text-slate-800">
                    /{highlightTerm(greeting.phonetic, highlightedQuery)}/
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {greeting.regions.map((region) => (
                  <span
                    key={`${greeting.language}-${region}`}
                    className="rounded-full bg-slate-100 px-3 py-1 text-slate-600 ring-1 ring-slate-200"
                  >
                    {highlightTerm(region, highlightedQuery)}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-600">{greeting.meaning}</p>
              <p className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-700">
                <span className="font-semibold text-slate-900">Tip:</span>{" "}
                {greeting.tip}
              </p>
            </article>
          ))}
        </section>

        {filteredGreetings.length === 0 && (
          <section className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-10 text-center text-slate-500">
            <p className="text-lg font-semibold text-slate-600">
              No greetings found.
            </p>
            <p className="mt-2">
              Try searching for a different language, script, or region—or clear
              your filters to explore the full collection.
            </p>
          </section>
        )}
      </section>
    </main>
  );
}
