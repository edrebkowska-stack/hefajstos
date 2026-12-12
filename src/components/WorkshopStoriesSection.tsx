import { useState } from 'react';
import { CheckSquare, ShieldCheck, Square, Wrench } from 'lucide-react';
import { FESTIVE_SPECS, GATE_CHECK_ITEMS } from '../data/greetings';

export function WorkshopStoriesSection() {
  const [checkedIds, setCheckedIds] = useState<string[]>(['fundament']);
  const [santaImgError, setSantaImgError] = useState(false);
  const [workshopImgError, setWorkshopImgError] = useState(false);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const readinessScore = GATE_CHECK_ITEMS.reduce(
    (sum, item) => (checkedIds.includes(item.id) ? sum + item.bonusPoint : sum),
    0
  );
  const isAllReady = checkedIds.length === GATE_CHECK_ITEMS.length;

  return (
    <>
      {/* Section 2: Festive Specs & Editorial Craft Proof */}
      <section
        id="audyt"
        className="mx-auto max-w-[1200px] px-6 py-20 lg:py-24 border-t border-white/10"
      >
        <div className="mb-12 flex flex-col gap-3 max-w-2xl">
          <p className="text-xs font-medium text-[#A3A8B2]">
            01. Świąteczny audyt techniczny
          </p>
          <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight text-[#F2F2F2] text-balance">
            Co łączy solidną bramę ze świętym spokojem przy wigilijnym stole
          </h2>
        </div>

        {/* Quantified Specs Strip (4 columns, tabular-nums) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {FESTIVE_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="bg-[#1A1C21] border border-white/10 rounded-xl p-5 flex flex-col justify-between gap-3"
            >
              <span className="text-xs text-[#A3A8B2] leading-snug">
                {spec.label}
              </span>
              <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#F2F2F2] tabular-nums">
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        {/* Asymmetric 2-Column Editorial Stories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <article className="lg:col-span-7 bg-[#1A1C21] border border-white/10 rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[4/3] w-full bg-[#121316] relative overflow-hidden">
              {santaImgError ? (
                <div className="h-full w-full flex flex-col items-center justify-center gap-2 p-6 text-center bg-gradient-to-br from-[#1A1C21] to-[#121316]">
                  <ShieldCheck className="h-8 w-8 text-[#E3000F]" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#F2F2F2]">
                    Sanie Świętego Mikołaja przed bramą Hefajstos
                  </p>
                </div>
              ) : (
                <img
                  src="/src/assets/images/santa_gate_automation_1797070675241.jpg"
                  alt="Sanie Świętego Mikołaja zaparkowane przed nowoczesną antracytową bramą i ogrodzeniem z pilotem na słupku"
                  referrerPolicy="no-referrer"
                  onError={() => setSantaImgError(true)}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <p className="text-xs text-[#A3A8B2]">
                  Automatyka i solidne bramy · Grudzień
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#F2F2F2] text-balance">
                  Mikołaj przesiadł się na pilota, bo kominy robią się za wąskie
                </h3>
                <p className="text-sm sm:text-base text-[#B6BAC4] leading-relaxed">
                  Po zeszłorocznym incydencie z reniferem zaplątanym w furtkę bez samozamykacza,
                  Biegun Północny zamówił u nas kompletny zestaw: solidna brama przesuwna na
                  mocnym fundamencie oraz napęd odporny na mróz. Teraz prezenty wjeżdżają na
                  posesję jednym kliknięciem.
                </p>
              </div>
            </div>
          </article>

          <article className="lg:col-span-5 bg-[#1A1C21] border border-white/10 rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[4/3] w-full bg-[#121316] relative overflow-hidden">
              {workshopImgError ? (
                <div className="h-full w-full flex flex-col items-center justify-center gap-2 p-6 text-center bg-gradient-to-br from-[#1A1C21] to-[#121316]">
                  <Wrench className="h-8 w-8 text-[#E3000F]" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#F2F2F2]">
                    Warsztat ślusarski Hefajstos w okresie świątecznym
                  </p>
                </div>
              ) : (
                <img
                  src="/src/assets/images/welder_gingerbread_workshop_1797070677352.jpg"
                  alt="Przyłbica spawalnicza na stalowym stole warsztatowym obok wykutych stalowych płatków śniegu i kubka gorącej herbaty"
                  referrerPolicy="no-referrer"
                  onError={() => setWorkshopImgError(true)}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <p className="text-xs text-[#A3A8B2]">
                  Spawanie i kuta stal · Warsztat
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#F2F2F2] text-balance">
                  Płatki śniegu wycinane z blachy 4 mm nie topią się do lipca
                </h3>
                <p className="text-sm sm:text-base text-[#B6BAC4] leading-relaxed">
                  Kiedy inni pieką pierniki z lukrem, nasi ślusarze sprawdzają spawy i kują
                  ozdoby ze stali nierdzewnej. Może ciężej je zawiesić na małej gałązce, ale za to
                  przetrwają każdy przeciąg i zachwyt sąsiadów.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Section 3: Interactive Pre-Christmas Gate Checklist */}
      <section
        id="tester"
        className="mx-auto max-w-[1200px] px-6 py-20 lg:py-24 border-t border-white/10 no-print"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium text-[#A3A8B2]">
              02. Kontrola przed pierwszą gwiazdką
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#F2F2F2] text-balance">
              Odbiór techniczny Świąt według ślusarzy Hefajstos
            </h2>
            <p className="text-sm sm:text-base text-[#A3A8B2] leading-relaxed">
              Zanim zasiądziesz do barszczu, odhacz trzy punkty kontrolne naszej brygady. Jeśli
              zaliczycie komplet, brama wpuści wyłącznie dobre humory i prezenty bez rachunków.
            </p>

            <div className="pt-4">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-xs text-[#A3A8B2]">Gotowość posesji na Święta</span>
                <span className="font-mono text-2xl font-semibold text-[#F2F2F2] tabular-nums">
                  {readinessScore}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#1A1C21] border border-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#E3000F] transition-all duration-200 ease-out"
                  style={{ width: `${readinessScore}%` }}
                />
              </div>
              <p className="mt-3 text-xs text-[#D4D7DD]">
                {isAllReady
                  ? 'Protokół podpisany. Brama chodzi cicho, fundament siedzi, można nakładać uszka.'
                  : 'Zaznacz wszystkie trzy punkty, aby zamknąć świąteczny protokół odbioru.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {GATE_CHECK_ITEMS.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-pressed={checked}
                  className={`w-full text-left rounded-xl border p-5 sm:p-6 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3000F] ${
                    checked
                      ? 'bg-[#1A1C21] border-[#E3000F]/60'
                      : 'bg-[#1A1C21]/50 border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 shrink-0 text-[#E3000F]" aria-hidden="true">
                      {checked ? (
                        <CheckSquare className="h-5 w-5" />
                      ) : (
                        <Square className="h-5 w-5 text-[#6D7380]" />
                      )}
                    </span>
                    <div className="space-y-1.5">
                      <p className="text-base font-medium text-[#F2F2F2]">
                        {item.label}
                      </p>
                      <p className="text-sm text-[#A3A8B2] leading-relaxed">
                        {item.funnyDetail}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
