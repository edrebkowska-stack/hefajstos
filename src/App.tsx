import { useState } from 'react';
import { ArrowLeftRight, Check, Copy, Snowflake } from 'lucide-react';
import { HefajstosLogo } from './components/HefajstosLogo';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { WorkshopStoriesSection } from './components/WorkshopStoriesSection';
import { GoogleFormsSection } from './components/GoogleFormsSection';
import { GREETING_VARIANTS } from './data/greetings';

export default function App() {
  const [gateOpen, setGateOpen] = useState(true);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [heroImgError, setHeroImgError] = useState(false);
  const [copied, setCopied] = useState(false);

  const mainWishes = GREETING_VARIANTS[0];

  const handleCopyWishes = async () => {
    const text = [
      mainWishes.headline,
      '',
      ...mainWishes.body,
      '',
      `— ${mainWishes.signature}`,
      'https://www.hefajstos.eu/produkty.html',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#121316] text-[#F2F2F2]">
      <SnowfallOverlay enabled={snowEnabled} />

      {/* Top Bar Contract: Zone 1 Brand — Zone 2 4 single-line links — Zone 3 1 Primary CTA */}
      <header className="sticky top-0 z-40 bg-[#121316]/90 backdrop-blur-md border-b border-white/10 no-print">
        <div className="mx-auto max-w-[1200px] px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3000F] rounded"
            aria-label="Hefajstos — strona główna życzeń"
          >
            <HefajstosLogo className="h-8 sm:h-9 w-auto" />
          </a>

          <nav
            aria-label="Nawigacja sekcji"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#A3A8B2]"
          >
            <a
              href="#zyczenia"
              className="hover:text-[#F2F2F2] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Życzenia
            </a>
            <a
              href="#audyt"
              className="hover:text-[#F2F2F2] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Audyt Mikołaja
            </a>
            <a
              href="#tester"
              className="hover:text-[#F2F2F2] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Odbiór Świąt
            </a>
            <a
              href="#formularz"
              className="hover:text-[#F2F2F2] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Formularz
            </a>
            <a
              href="https://www.hefajstos.eu/produkty.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F2F2F2] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Produkty
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://www.hefajstos.eu/produkty.html"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-semibold text-white bg-[#E3000F] hover:bg-[#C4000D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Zobacz produkty
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section with Direct Holiday Wishes */}
        <section
          id="zyczenia"
          className="mx-auto max-w-[1200px] px-6 pt-12 pb-20 lg:pt-16 lg:pb-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
              <div className="space-y-5">
                <p className="text-xs font-medium text-[#A3A8B2]">
                  Zespół ślusarski Hefajstos · Bramy i ogrodzenia · Boże Narodzenie
                </p>

                <h1 className="text-[clamp(2.1rem,3.6vw,3.15rem)] font-semibold tracking-tight leading-[1.1] text-[#F2F2F2] text-balance">
                  {mainWishes.headline}
                </h1>

                <div className="space-y-3.5 text-[15px] sm:text-base text-[#D4D7DD] leading-relaxed max-w-xl">
                  {mainWishes.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <p className="text-sm font-semibold text-[#F2F2F2] pt-1">
                  — {mainWishes.signature}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyWishes}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E3000F] hover:bg-[#C4000D] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Skopiowano życzenia</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Kopiuj treść życzeń</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setSnowEnabled((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1A1C21] hover:bg-[#22252C] border border-white/12 px-4 py-3 text-sm font-medium text-[#F2F2F2] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3000F]"
                >
                  <Snowflake className="h-4 w-4 text-[#A3A8B2] shrink-0" aria-hidden="true" />
                  <span>{snowEnabled ? 'Wstrzymaj śnieg' : 'Włącz śnieg'}</span>
                </button>
              </div>
            </div>

            {/* Right Interactive Sliding Steel Gate Visual */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[320px] lg:min-h-[460px] rounded-xl overflow-hidden border border-white/12 bg-[#1A1C21]">
                {heroImgError ? (
                  <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#1A1C21] to-[#121316]">
                    <HefajstosLogo className="h-10 w-auto mb-4" />
                    <p className="text-sm text-[#A3A8B2]">
                      Zimowa brama i kuźnia Hefajstos
                    </p>
                  </div>
                ) : (
                  <img
                    src="/src/assets/images/hero_forge_christmas_1797070674888.jpg"
                    alt="Ośnieżona antracytowa brama przesuwna i ogrodzenie ze świątecznym wieńcem na tle rozgrzanej kuźni Hefajstos"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="h-full w-full object-cover"
                  />
                )}

                {/* Scrim for guaranteed legibility */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none"
                />

                {/* Animated Sliding Steel Gate Overlay when closed */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-[#14161A]/95 border-r-2 border-[#E3000F] flex flex-col items-center justify-center p-8 text-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    gateOpen ? '-translate-x-full' : 'translate-x-0'
                  }`}
                >
                  <div className="max-w-xs space-y-3">
                    <p className="font-mono text-xs text-[#E3000F]">
                      BRAMA ZAMKNIĘTA · KUTA STAL
                    </p>
                    <p className="text-lg font-semibold text-[#F2F2F2]">
                      Solidna brama trzyma ciepło w warsztacie i pilnuje pierogów.
                    </p>
                    <p className="text-xs text-[#A3A8B2]">
                      Kliknij przycisk poniżej, żeby rozsunąć skrzydło na Święta.
                    </p>
                  </div>
                </div>

                {/* Bottom Bar Control inside Hero Frame */}
                <div className="absolute bottom-0 inset-x-0 p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[#D4D7DD] truncate">
                      {gateOpen
                        ? 'Brama otwarta — wjeżdżają życzenia i karp'
                        : 'Brama zamknięta — tryb mrozoodporny'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setGateOpen((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#121316]/90 hover:bg-[#22252C] border border-white/20 px-3.5 py-2 text-xs font-medium text-[#F2F2F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3000F]"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5 text-[#E3000F] shrink-0" aria-hidden="true" />
                    <span>{gateOpen ? 'Zamknij bramę' : 'Otwórz bramę'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <WorkshopStoriesSection />
        <GoogleFormsSection />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#0F1013] no-print">
        <div className="mx-auto max-w-[1200px] px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <HefajstosLogo className="h-7 w-auto" />
            <p className="text-xs text-[#A3A8B2]">
              Wesołych Świąt i szczęśliwego Nowego Roku życzy zespół ślusarski Hefajstos
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#A3A8B2]">
            <a
              href="https://www.hefajstos.eu/produkty.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F2F2F2] transition-colors underline underline-offset-4 decoration-white/20 whitespace-nowrap shrink-0"
            >
              Wszystkie produkty na hefajstos.eu
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/hefajstos-logo.svg"
              download="hefajstos-logo.svg"
              className="hover:text-[#F2F2F2] transition-colors underline underline-offset-4 decoration-white/20 whitespace-nowrap shrink-0"
            >
              Pobierz logo SVG
            </a>
            <span aria-hidden="true">·</span>
            <span>Bramy dla domu</span>
            <span aria-hidden="true">·</span>
            <span>Ogrodzenia</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
