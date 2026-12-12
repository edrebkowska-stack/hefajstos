export interface GreetingVariant {
  id: 'glowne' | 'firmy' | 'sasiad' | 'kuznia';
  channelLabel: string;
  remoteHint: string;
  headline: string;
  body: string[];
  signature: string;
  specTag: string;
}

export const GREETING_VARIANTS: GreetingVariant[] = [
  {
    id: 'glowne',
    channelLabel: 'Kanał 1 · Główne życzenia',
    remoteHint: 'Wersja główna od zespołu Hefajstos',
    headline: 'Stabilnych fundamentów, otwartych okazji i zero zacięć w Nowym Roku!',
    body: [
      'Życzymy Państwu, aby ten czas był stabilny jak nasza stal, bezpieczny jak solidne ogrodzenie i otwarty na dobre okazje – jak dobrze wyregulowana brama.',
      'Niech w świątecznym okresie żadne „niedomknięte tematy” nie zakłócają spokoju, konkurencja trzyma bezpieczny dystans, a wszystkie nowe projekty otwierają się bez zacięć.',
      'Życzymy również płynnej automatyki w codziennych procesach (tak żeby wszystko działało samo, gdy Wy odpoczywacie) oraz hartu ducha i stali przy negocjacjach – i nieco więcej miękkości przy świątecznym serniku!',
    ],
    signature: 'Wesołych Świąt życzy zespół ślusarski Hefajstos',
    specTag: 'Stabilna stal · Solidne ogrodzenie · Płynna automatyka',
  },
  {
    id: 'firmy',
    channelLabel: 'Kanał 2 · Dla firm współpracujących',
    remoteHint: 'Dla naszych partnerów, dostawców i ekip z branży',
    headline: 'Współpraca zespawana na stałe, zero reklamacji w Nowym Roku!',
    body: [
      'Drodzy Partnerzy i Firmy Współpracujące! Z okazji Świąt życzymy Wam, aby nasza wspólna kooperacja w Nowym Roku opierała się na równie mocnych fundamentach co wjazd pod bramę przemysłową — żadnego osiadania gruntu i zero opóźnień w dostawach.',
      'Niech wszystkie faktury spływają szybciej niż otwiera się solidna brama na siłowniku, a nerwy przy końcoworocznych terminach będą twardsze niż kuta stal z naszej kuźni.',
      'Spokojnego odpoczynku bez dzwoniącego telefonu z budowy i tyle zamówień po Nowym Roku, żeby spawanie szło gładko jak karp po wigilijnej kolacji!',
    ],
    signature: 'Zespół ślusarski i dział realizacji Hefajstos',
    specTag: 'Terminowość 100% · Kuta stal · Solidne partnerstwo',
  },
  {
    id: 'sasiad',
    channelLabel: 'Kanał 3 · Dla Sąsiada',
    remoteHint: 'Żeby wiedział, skąd jest płot, ale nie zaglądał do garnka',
    headline: 'Ogrodzenie z klasą, kolędnicy z respektem',
    body: [
      'Życzymy Ci Świąt spokojnych jak niedziela za solidnym ogrodzeniem z kutej stali — tak stylowym, że nawet Święty Mikołaj parkuje sanie równo wzdłuż krawężnika i grzecznie dzwoni wideodomofonem.',
      'Niech spawy Twojej sąsiedzkiej życzliwości będą gładkie po szlifowaniu, a fundamenty wzajemnego szacunku głębsze niż wykop pod bramę dwuskrzydłową.',
      'A jeśli po Sylwestrze zgubisz kluczyk od furtki — spokojnie, solidna brama Hefajstos wybacza nawet noworoczne powroty.',
    ],
    signature: 'Ślusarze od płotów, co trzymają pion — Hefajstos',
    specTag: 'Pion budowlany · Kuta stal · Zamek bez zacięć',
  },
  {
    id: 'kuznia',
    channelLabel: 'Kanał 4 · Tryb Kuźni VIP',
    remoteHint: 'Trzy pokolenia kowalstwa na pełnym ogniu',
    headline: 'Żar w sercu jak w kuźni, nerwy ze stali hartowanej',
    body: [
      'Od trzech pokoleń wiemy, że jak dobrze nie nagrzejesz i nie przekujesz, to potem wiatr hula. Dlatego życzymy Wam Świąt rozgrzanych jak nasze palenisko w mroźny grudzień — pełnych iskier radości, ale bez przypalonego makowca.',
      'Niech szczęście będzie wykute z prawdziwej kutej stali, radość oparta na mocnych fundamentach, a zgrzyty mijają Was z daleka, bo nasze solidne bramy nie wpuszczają marudzenia na posesję.',
      'Spawajcie przyjaźnie na stałe i łapcie w Nowym Roku same zlecenia bez krzywych kątów!',
    ],
    signature: 'Kowale i ślusarze Hefajstos · Tradycja z ojca na syna',
    specTag: '3 pokolenia · Kuźnia · Hartowana cierpliwość',
  },
];

export interface GateCheckItem {
  id: string;
  label: string;
  funnyDetail: string;
  bonusPoint: number;
}

export const GATE_CHECK_ITEMS: GateCheckItem[] = [
  {
    id: 'fundament',
    label: 'Sprawdź fundament pod choinkę i stół wigilijny',
    funnyDetail: 'Beton B25 + zbrojenie fi 12. Wytrzyma wujka opierającego się łokciem przy trzeciej kolędzie.',
    bonusPoint: 34,
  },
  {
    id: 'spaw',
    label: 'Skontroluj spawy rodzinnej atmosfery',
    funnyDetail: 'Spoina ciągła, bez podtopień i uwag o tym, kiedy wreszcie wyjdziesz za mąż / zmienisz auto.',
    bonusPoint: 33,
  },
  {
    id: 'pilot',
    label: 'Zostaw zapasowy pilot Mikołajowi na słupku',
    funnyDetail: 'Solidna brama przesuwna nie puści przez komin, jeśli sanie stoją w poprzek podjazdu.',
    bonusPoint: 33,
  },
];

export const FESTIVE_SPECS = [
  { label: 'Odporność życzeń na mróz', value: '-35 °C' },
  { label: 'Głębokość fundamentu pod choinkę', value: '120 cm' },
  { label: 'Czas otwarcia bramy na pierwszą gwiazdkę', value: '12,4 s' },
  { label: 'Wytrzymałość spawu przy stole', value: '100 %' },
];
