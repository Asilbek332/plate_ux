import React, { useState, useEffect, useMemo, useRef, useId } from 'react';
import {
  Search, Heart, ShoppingBag, User, Sparkles, ShieldCheck,
  LogOut, X, Plus, Minus, Check, ChevronRight, ArrowRight,
  SlidersHorizontal, Trash2, Edit3, BarChart3, Package,
  Users, DollarSign, Send, Star, Clock, Wind, Sun,
  Menu, AlertCircle, CheckCircle2, Eye, Sparkle,
  Moon,
} from 'lucide-react';
import { SHOP } from './shop.js';

// ============================================================
// 1. GOOGLE FONTS LOADER (Bodoni Moda, Manrope, Geist Mono)
// ============================================================
function useLuxuryFonts() {
  useEffect(() => {
    const id = 'plate-luxury-fonts';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400&family=Geist+Mono:wght@400;500;600&family=Manrope:wght@300;400;500;600;700&display=swap';
    document.head.appendChild(link);
  }, []);
}

// Bosh sahifadagi 3D sahna: sichqoncha yoki barmoq bilan buriladi
function HeroStage() {
  const src = '/products/lv-imagination-cut.webp';
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 34}deg`);
    e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 14}deg`);
  };
  const reset = (e) => { e.currentTarget.style.removeProperty('--ry'); e.currentTarget.style.removeProperty('--rx'); };
  return (
    <div className="stage" role="img" aria-label="Louis Vuitton Imagination" onPointerMove={tilt} onPointerLeave={reset}>
      <div className="stage-scene">
        <div className="stage-halo" />
        <div className="stage-ring" />
        <div className="stage-step stage-step-low" />
        <div className="stage-step stage-step-top" />
        <div className="stage-shadow" />
        <img className="stage-reflect" src={src} alt="" />
        <div className="stage-float">
          <img src={src} alt="" />
          <div className="stage-sheen" style={{ maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")` }} />
        </div>
      </div>
    </div>
  );
}

// Real photo first; the drawing is only a fallback when no photo exists.
const EXTRA_PHOTOS = { 'Fleur Narcotique': '/products/ex-nihilo-fleur-narcotique.webp' };

function PerfumeBottle(props) {
  const { config, className = 'w-48 h-64' } = props;
  const [failed, setFailed] = useState(null);
  const match = INITIAL_PERFUMES.find((p) => p.brand === config?.brand && p.name === config?.name);
  const src = match?.image || EXTRA_PHOTOS[config?.name];
  if (!src || failed === src) return (
    <div className={`${className} no-photo`} role="img" aria-label={`${config?.brand} ${config?.name}`}>
      {String(config?.name || '').slice(0, 1)}
    </div>
  );
  return (
    <img
      src={src}
      alt={`${config.brand} ${config.name}`}
      onError={() => setFailed(src)}
      className={`${className} object-contain product-photo`}
    />
  );
}

// ============================================================
// 3. COMPLETE 30 UNIQUE LUXURY PERFUMES DATABASE (100% UZBEK)
// ============================================================
const INITIAL_PERFUMES = [
  {
    id: 'lv-imagination',
    image: '/products/lv-imagination.webp',
    brand: 'Louis Vuitton',
    name: 'Imagination',
    price100: 320,
    category: 'Uniseks',
    family: 'Sitrus',
    badge: 'Eksklyuziv',
    longevity: '8–10 soat',
    projection: 'O‘rtacha-kuchli',
    season: 'Bahor / Yoz',
    occasions: 'Kundalik, Ofis, Sayohat',
    stock: 24,
    popularity: 100,
    isNew: false,
    description:
      "Imagination — Kalabriya sitroni, bergamot va Sitsiliya apelsinining tiniq va yorqin portlashi bilan ochiladi. Yurak qismida Nigeriya zanjabili va Tunislik neroli quyoshli nafislik beradi. Yakunda Xitoy qora choyi va ambroksan uzoq saqlanadigan, toza va aristokratik iz qoldiradi.",
    topNotes: ['Kalabriya sitroni', 'Bergamot', 'Sitsiliya apelsini'],
    heartNotes: ['Nigeriya zanjabili', 'Tunis nerolisi', 'Seylon dolchini'],
    baseNotes: ['Xitoy qora choyi', 'Ambroksan', 'G‘oyak yog‘ochi'],
    ingredients: 'Alcohol, Parfum (Fragrance), Aqua, Limonene, Linalool, Citral, Geraniol',
    bottle: { shape: 'apothecary', liquid: '#A9D6DE', liquidDark: '#5D98A4', glass: '#F2F9FA', cap: '#121212', capAccent: '#C0C0C0', isDarkBottle: false },
  },
  {
    id: 'dior-sauvage-elixir',
    image: '/products/dior-sauvage-elixir.webp',
    brand: 'Dior',
    name: 'Sauvage Elixir',
    price100: 255,
    category: 'Erkaklar uchun',
    family: 'Sharqona',
    badge: 'Eng mashhur',
    longevity: '12+ soat',
    projection: 'Juda kuchli',
    season: 'Kuz / Qish',
    occasions: 'Kechki tadbir, Muhim uchrashuv',
    stock: 19,
    popularity: 98,
    isNew: false,
    description:
      "Sovuq dolchin, muskat yong‘og‘i va kardamonning o‘tkir ziravorli kirishi darhol diqqatni tortadi. Markazida boy fransuz lavandasi chuqur erkakona jiddiylik beradi. Asosiy notalarda qizilmiya, sandal yog‘ochi va amber kun bo‘yi so‘nmaydigan kuchli shleyf yaratadi.",
    topNotes: ['Dolchin', 'Muskat yong‘og‘i', 'Kardamon', 'Greypfrut'],
    heartNotes: ['Lavanda'],
    baseNotes: ['Qizilmiya', 'Sandal yog‘ochi', 'Amber', 'Vetiver'],
    ingredients: 'Alcohol, Parfum, Aqua, Coumarin, Limonene, Linalool, Eugenol',
    bottle: { shape: 'elixir', liquid: '#1A2438', liquidDark: '#090D16', glass: '#26344E', cap: '#101010', capAccent: '#C9C9C9', labelBg: '#121826', labelText: '#F5F5F5', isDarkBottle: true },
  },
  {
    id: 'creed-aventus',
    image: '/products/creed-aventus.webp',
    brand: 'Creed',
    name: 'Aventus',
    price100: 445,
    category: 'Erkaklar uchun',
    family: 'Yangi',
    badge: 'Premium tanlov',
    longevity: '8–10 soat',
    projection: 'Kuchli',
    season: 'Barcha fasllar',
    occasions: 'Biznes, Tantana, Kundalik',
    stock: 14,
    popularity: 99,
    isNew: false,
    description:
      "Pishgan ananas, bergamot va qora smorodinaning tetiklantiruvchi mevasi tutunli qayin yog‘ochi bilan uyg‘unlashib, g‘alaba va ishonch hissini uyg‘otadi. Yakunda eman moxi, ambergris va yengil vanil qirollik shleyfini hosil qiladi.",
    topNotes: ['Ananas', 'Bergamot', 'Qora smorodina', 'Olma'],
    heartNotes: ['Qayin yog‘ochi', 'Pachuli', 'Yasmin', 'Atirgul'],
    baseNotes: ['Mushk', 'Eman moxi', 'Ambergris', 'Vanil'],
    ingredients: 'Alcohol, Parfum, Aqua, Limonene, Linalool, Citronellol',
    bottle: { shape: 'royal', liquid: '#E8E6DF', liquidDark: '#8F8B80', glass: '#F5F5F2', cap: '#151515', capAccent: '#B89B5E', labelBg: '#FFFFFF', labelText: '#111111', isDarkBottle: false },
  },
  {
    id: 'mfk-br540',
    image: 'https://scentira.in/cdn/shop/files/3_1218ca38-85d2-401a-9f87-5f4eb8dbf04b.png?v=1763119326&width=1470',
    brand: 'Maison Francis Kurkdjian',
    name: 'Baccarat Rouge 540',
    price100: 425,
    category: 'Uniseks',
    family: 'Sharqona',
    badge: 'Eksklyuziv',
    longevity: '12+ soat',
    projection: 'Juda kuchli',
    season: 'Kuz / Qish',
    occasions: 'Tantana, Kechki uchrashuv',
    stock: 11,
    popularity: 97,
    isNew: false,
    description:
      "Qimmatbaho za‘faron va Misr yasminining havodor, shaffof shirinligi teriga tushganda kristallangan qahrabo va qarag‘ay qatroni bilan birlashadi. Bu atir iliq karamel, sof mineral havo va hashamatli oq kedr uyg‘unligidir.",
    topNotes: ['Za‘faron', 'Yasmin'],
    heartNotes: ['Amberwood', 'Ambergris'],
    baseNotes: ['Qarag‘ay qatroni', 'Kedr yog‘ochi'],
    ingredients: 'Alcohol, Parfum, Aqua, Limonene, Benzyl Benzoate',
    bottle: { shape: 'faceted', liquid: '#F2E5D5', liquidDark: '#B89B5E', glass: '#FCF9F5', cap: '#B89B5E', capAccent: '#9A1F24', labelBg: '#FFFFFF', labelText: '#9A1F24', isDarkBottle: false },
  },
  {
    id: 'tf-oud-wood',
    image: '/products/tf-oud-wood.webp',
    brand: 'Tom Ford',
    name: 'Oud Wood',
    price100: 360,
    category: 'Uniseks',
    family: 'Yog‘ochli',
    badge: 'Premium tanlov',
    longevity: '7–9 soat',
    projection: 'O‘rtacha',
    season: 'Kuz / Qish',
    occasions: 'Ofis, Kechki ovqat, Biznes',
    stock: 16,
    popularity: 95,
    isNew: false,
    description:
      "Noyob ud yog‘ochi, braziliya atirgul yog‘ochi va Sichuan qalampirining iliq tutunli ochilishi o‘ziga xos xotirjamlik bag‘ishlaydi. Yurak qismida kardamon va sandal yog‘ochi yumshoq baxmal tuyg‘usini beradi. Tonka loviyasi va vetiver bilan mukammal tugaydi.",
    topNotes: ['Atirgul yog‘ochi', 'Kardamon', 'Xitoy qalampiri'],
    heartNotes: ['Ud yog‘ochi', 'Sandal yog‘ochi', 'Vetiver'],
    baseNotes: ['Tonka loviyasi', 'Vanil', 'Amber'],
    ingredients: 'Alcohol Denat., Fragrance, Water, Linalool, Coumarin',
    bottle: { shape: 'square', liquid: '#2C221E', liquidDark: '#120E0C', glass: '#3A2E29', cap: '#1A1614', capAccent: '#B89B5E', labelBg: '#241C18', labelText: '#E8D6B5', isDarkBottle: true },
  },
  {
    id: 'le-labo-santal-33',
    image: '/products/le-labo-santal-33.webp',
    brand: 'Le Labo',
    name: 'Santal 33',
    price100: 310,
    category: 'Uniseks',
    family: 'Yog‘ochli',
    badge: 'Eng mashhur',
    longevity: '9–11 soat',
    projection: 'Kuchli',
    season: 'Kuz / Bahor',
    occasions: 'Kundalik, Studiya, Sayr',
    stock: 20,
    popularity: 94,
    isNew: false,
    description:
      "Yangi kesilgan Avstraliya sandal yog‘ochi, binafsha bargi va papirusning quruq, terili va biroz tutunli hidi. Unda zamonaviy Nyu-York minimalizmi, iliq kedr va yumshoq kardamon uyg‘unligi seziladi.",
    topNotes: ['Binafsha bargi', 'Kardamon'],
    heartNotes: ['Iris', 'Papirus'],
    baseNotes: ['Sandal yog‘ochi', 'Kedr', 'Teri', 'Amber'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Farnesol, Limonene',
    bottle: { shape: 'apothecary', liquid: '#DFD2BC', liquidDark: '#A6957A', glass: '#F7F4EE', cap: '#222222', capAccent: '#888888', labelBg: '#F4F1EA', labelText: '#1A1A1A', isDarkBottle: false },
  },
  {
    id: 'byredo-gypsy-water',
    image: '/products/byredo-gypsy-water.webp',
    brand: 'Byredo',
    name: 'Gypsy Water',
    price100: 270,
    category: 'Uniseks',
    family: 'Yog‘ochli',
    badge: 'Yangi kolleksiya',
    longevity: '6–7 soat',
    projection: 'Yengil-o‘rtacha',
    season: 'Bahor / Kuz',
    occasions: 'Kundalik, Ofis, Uchrashuv',
    stock: 18,
    popularity: 89,
    isNew: true,
    description:
      "Qarag‘ay ignalari, archa rezavorlari va bergamotning o‘rmon havosidek tiniq hidi yumshoq vanil va sandal yog‘ochi bilan qo‘shiladi. Go‘yo salqin oqshomda gulxan atrofida o‘tirgandek iliq va erkin kayfiyat beradi.",
    topNotes: ['Bergamot', 'Limon', 'Qalampir', 'Archa'],
    heartNotes: ['Tutunli ladan', 'Qarag‘ay ignasi', 'Iris ildizi'],
    baseNotes: ['Amber', 'Vanil', 'Sandal yog‘ochi'],
    ingredients: 'Alcohol, Parfum, Aqua, Limonene, Linalool',
    bottle: { shape: 'apothecary', liquid: '#EFEBE2', liquidDark: '#C2BAA8', glass: '#FFFFFF', cap: '#111111', capAccent: '#111111', isDarkBottle: false },
  },
  {
    id: 'chanel-bleu',
    image: '/products/chanel-bleu.webp',
    brand: 'Chanel',
    name: 'Bleu de Chanel',
    price100: 195,
    category: 'Erkaklar uchun',
    family: 'Sitrus',
    badge: 'Eng mashhur',
    longevity: '8–9 soat',
    projection: 'O‘rtacha',
    season: 'Barcha fasllar',
    occasions: 'Ofis, Biznes, Kundalik',
    stock: 30,
    popularity: 96,
    isNew: false,
    description:
      "Greypfrut, yalpiz va limonning sovuq sitrusli starti zanjabil va ladanning chuqur iliqligi bilan muvozanatlashadi. Yangi Kaledoniya sandal yog‘ochi va kedr unga abadiy klassik nafislik baxsh etadi.",
    topNotes: ['Greypfrut', 'Limon', 'Yalpiz', 'Pushti qalampir'],
    heartNotes: ['Zanjabil', 'Muskat yong‘og‘i', 'Yasmin'],
    baseNotes: ['Ladan', 'Vetiver', 'Kedr', 'Sandal yog‘ochi'],
    ingredients: 'Alcohol, Aqua, Parfum, Limonene, Linalool, Citronellol',
    bottle: { shape: 'square', liquid: '#172235', liquidDark: '#0B111D', glass: '#213049', cap: '#0F131C', capAccent: '#D1D5DB', labelBg: 'transparent', labelText: '#FFFFFF', isDarkBottle: true },
  },
  {
    id: 'guerlain-shalimar',
    image: '/products/guerlain-shalimar.webp',
    brand: 'Guerlain',
    name: 'Shalimar',
    price100: 165,
    category: 'Ayollar uchun',
    family: 'Sharqona',
    badge: 'Eksklyuziv',
    longevity: '9–11 soat',
    projection: 'Kuchli',
    season: 'Kuz / Qish',
    occasions: 'Kechki tadbir, Tantana',
    stock: 15,
    popularity: 85,
    isNew: false,
    description:
      "Afsonaviy fransuz sharqona atiri: bergamotning yorqin ochilishi iris, atirgul va yasminning kukunli yuragiga o‘tadi. Qimmatbaho vanil, teri va tutunli amber unga sirli va ehtirosli xarakter beradi.",
    topNotes: ['Bergamot', 'Sitrus', 'Kedr'],
    heartNotes: ['Iris', 'Yasmin', 'Atirgul', 'Pachuli'],
    baseNotes: ['Vanil', 'Amber', 'Teri', 'Sandal yog‘ochi'],
    ingredients: 'Alcohol, Aqua, Parfum, Coumarin, Limonene, Linalool',
    bottle: { shape: 'royal', liquid: '#E6B86A', liquidDark: '#9B6B24', glass: '#FFF8EA', cap: '#1D3557', capAccent: '#C5A059', labelBg: '#FDF6E7', labelText: '#1A1A1A', isDarkBottle: false },
  },
  {
    id: 'diptyque-philosykos',
    image: '/products/diptyque-philosykos.webp',
    brand: 'Diptyque',
    name: 'Philosykos',
    price100: 215,
    category: 'Uniseks',
    family: 'Yangi',
    badge: 'Yangi kolleksiya',
    longevity: '6–8 soat',
    projection: 'Yengil-o‘rtacha',
    season: 'Bahor / Yoz',
    occasions: 'Kundalik, Tabiat, Dam olish',
    stock: 22,
    popularity: 87,
    isNew: true,
    description:
      "Quyoshda isigan Yunoniston anjir daraxtining butun mohiyati: yashil barglar, sutli meva sharbati va iliq qobiq. Juda tabiiy, tinch va toza yashil kompozitsiya.",
    topNotes: ['Anjir bargi', 'Anjir mevasi'],
    heartNotes: ['Yashil notalar', 'Kokos suti'],
    baseNotes: ['Anjir yog‘ochi', 'Oq kedr'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Coumarin, Linalool',
    bottle: { shape: 'apothecary', liquid: '#DCE3CF', liquidDark: '#8E9B77', glass: '#F7F9F4', cap: '#161616', capAccent: '#161616', labelBg: '#FFFFFF', labelText: '#111111', isDarkBottle: false },
  },
  {
    id: 'xerjoff-naxos',
    image: '/products/xerjoff-naxos.webp',
    brand: 'Xerjoff',
    name: 'XJ 1861 Naxos',
    price100: 295,
    category: 'Uniseks',
    family: 'Shirin',
    badge: 'Premium tanlov',
    longevity: '12+ soat',
    projection: 'Juda kuchli',
    season: 'Kuz / Qish',
    occasions: 'Kechki uchrashuv, Tantana',
    stock: 13,
    popularity: 93,
    isNew: false,
    description:
      "Sitsiliya asali, lavanda va olijanob tamaki barglarining oltinrang uyg‘unligi. Dolchin va bergamot jonli energiya berib, yakunda vanil va tonka loviyasi issiq, shohona shirinlik qoldiradi.",
    topNotes: ['Lavanda', 'Bergamot', 'Limon'],
    heartNotes: ['Asal', 'Dolchin', 'Kasmir yog‘ochi', 'Yasmin'],
    baseNotes: ['Tamaki bargi', 'Tonka loviyasi', 'Vanil'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Coumarin, Limonene',
    bottle: { shape: 'faceted', liquid: '#E8C56E', liquidDark: '#A67A1E', glass: '#FFF9EC', cap: '#C5A059', capAccent: '#111111', labelBg: '#181818', labelText: '#E8C56E', isDarkBottle: false },
  },
  {
    id: 'pdm-layton',
    image: '/products/pdm-layton.webp',
    brand: 'Parfums de Marly',
    name: 'Layton',
    price100: 335,
    category: 'Erkaklar uchun',
    family: 'Shirin',
    badge: 'Eng mashhur',
    longevity: '10–12 soat',
    projection: 'Kuchli',
    season: 'Kuz / Qish',
    occasions: 'Uchrashuv, Kechki tadbir',
    stock: 17,
    popularity: 92,
    isNew: false,
    description:
      "Qarsildoq yashil olma, lavanda va bergamotning yoqimli kirishi asta-sekin issiq vanil, kardamon va qimmatbaho yog‘ochli bazaga aylanadi. Har qanday davrada maqtovga sazovor bo‘ladigan zamonaviy klassika.",
    topNotes: ['Olma', 'Lavanda', 'Bergamot', 'Mandarin'],
    heartNotes: ['Geranium', 'Binafsha', 'Yasmin'],
    baseNotes: ['Vanil', 'Kardamon', 'Sandal yog‘ochi', 'G‘oyak'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Linalool, Limonene',
    bottle: { shape: 'royal', liquid: '#253144', liquidDark: '#0F1622', glass: '#33425A', cap: '#A3A8B0', capAccent: '#D8DCE2', labelBg: '#1E2838', labelText: '#FFFFFF', isDarkBottle: true },
  },
  {
    id: 'initio-ofg',
    image: 'https://static.thcdn.com/productimg/original/14919999-2975265775888185.jpg',
    brand: 'Initio Parfums',
    name: 'Oud for Greatness',
    price100: 380,
    category: 'Uniseks',
    family: 'Yog‘ochli',
    badge: 'Eksklyuziv',
    longevity: '12+ soat',
    projection: 'Juda kuchli',
    season: 'Qish / Kuz',
    occasions: 'Rasmiy kecha, Tantana',
    stock: 9,
    popularity: 91,
    isNew: false,
    description:
      "Tabiiy ud yog‘ochi, za‘faron va muskat yong‘og‘ining kuchli, hashamatli va sehrli kompozitsiyasi. Lavanda unga sovuq tiniqlik bersa, pachuli va mushk chuqur sirli iz qoldiradi.",
    topNotes: ['Za‘faron', 'Muskat yong‘og‘i', 'Lavanda'],
    heartNotes: ['Tabiiy ud yog‘ochi'],
    baseNotes: ['Pachuli', 'Mushk'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Linalool, Eugenol',
    bottle: { shape: 'faceted', liquid: '#1A1A1A', liquidDark: '#000000', glass: '#242424', cap: '#111111', capAccent: '#B89B5E', labelBg: '#111111', labelText: '#B89B5E', isDarkBottle: true },
  },
  {
    id: 'clive-no1',
    image: 'https://cdn.shopify.com/s/files/1/2806/3100/files/53367-0-0-0.avif?v=1778918486',
    brand: 'Clive Christian',
    name: 'No. 1 Imperial',
    price100: 750,
    category: 'Uniseks',
    family: 'Sharqona',
    badge: 'Eksklyuziv',
    longevity: '12+ soat',
    projection: 'Kuchli',
    season: 'Barcha fasllar',
    occasions: 'Eng muhim tantanalar',
    stock: 5,
    popularity: 88,
    isNew: false,
    description:
      "Dunyodagi eng noyob va qimmatbaho ingredientlardan yaratilgan imperatorlik atiri: oq shaftoli, bergamot va kardamon ylang-ylang hamda Tahiti vanili bilan birlashib, o‘ziga xos qirollik aura yaratadi.",
    topNotes: ['Oq shaftoli', 'Bergamot', 'Ananas', 'Kardamon'],
    heartNotes: ['Ylang-ylang', 'Atirgul', 'Yasmin', 'Iris'],
    baseNotes: ['Tahiti vanili', 'Sandal yog‘ochi', 'Amber', 'Tonka'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Coumarin, Benzyl Alcohol',
    bottle: { shape: 'royal', liquid: '#D4AF37', liquidDark: '#8E6D17', glass: '#E5C65B', cap: '#B89B5E', capAccent: '#FFFFFF', labelBg: '#1F1B12', labelText: '#F0D57A', isDarkBottle: true },
  },
  {
    id: 'nishane-hacivat',
    image: '/products/nishane-hacivat.webp',
    brand: 'Nishane',
    name: 'Hacivat',
    price100: 280,
    category: 'Uniseks',
    family: 'Sitrus',
    badge: 'Premium tanlov',
    longevity: '12+ soat',
    projection: 'Juda kuchli',
    season: 'Bahor / Yoz / Kuz',
    occasions: 'Biznes, Kundalik, Tadbir',
    stock: 21,
    popularity: 92,
    isNew: false,
    description:
      "Ananas, greypfrut va bergamotning o‘ta yorqin va uzoq saqlanadigan portlashi eman moxi hamda toza kedr yog‘ochi bilan qo‘shiladi. Zamonaviy, tetiklantiruvchi va ishonchli xarakterga ega.",
    topNotes: ['Ananas', 'Greypfrut', 'Bergamot'],
    heartNotes: ['Kedr', 'Pachuli', 'Yasmin'],
    baseNotes: ['Eman moxi', 'Quruq yog‘ochlar'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Limonene, Linalool',
    bottle: { shape: 'square', liquid: '#F2F0E6', liquidDark: '#C8C2AA', glass: '#FFFFFF', cap: '#B89B5E', capAccent: '#B89B5E', labelBg: '#FFFFFF', labelText: '#111111', isDarkBottle: false },
  },
  {
    id: 'jo-malone-wood-sage',
    image: '/products/jo-malone-wood-sage.webp',
    brand: 'Jo Malone London',
    name: 'Wood Sage & Sea Salt',
    price100: 165,
    category: 'Uniseks',
    family: 'Yangi',
    badge: 'Yangi kolleksiya',
    longevity: '5–6 soat',
    projection: 'Yengil',
    season: 'Bahor / Yoz',
    occasions: 'Kundalik, Ofis, Dengiz bo‘yi',
    stock: 26,
    popularity: 86,
    isNew: true,
    description:
      "Dengiz shamoli, mineral tuz va yovvoyi shalfeyning ozod va tabiiy hidi. Greypfrut va ambretta urug‘lari unga beg‘ubor yengillik va salqin sohil havosi hissini beradi.",
    topNotes: ['Ambretta urug‘i', 'Dengiz tuzi'],
    heartNotes: ['Mineral notalar', 'Greypfrut'],
    baseNotes: ['Yovvoyi shalfey', 'Qizil suvo‘tlar'],
    ingredients: 'Alcohol Denat., Water, Fragrance, Limonene, Alpha-Isomethyl Ionone',
    bottle: { shape: 'square', liquid: '#F5F4F0', liquidDark: '#DCD9D0', glass: '#FFFFFF', cap: '#C9C9C9', capAccent: '#111111', labelBg: '#FAF8F4', labelText: '#111111', isDarkBottle: false },
  },
  {
    id: 'ysl-tuxedo',
    image: 'https://www.yslb.jp/dw/image/v2/BCKQ_PRD/on/demandware.static/-/Sites-ysl-jp-ng-Library/ja_JP/dwb37e65d3/lp-assets/le-vestiaire-des-parfums/img_tuxedo_sp.jpg?q=85&sh=720&sm=cut&sw=540',
    brand: 'Yves Saint Laurent',
    name: 'Tuxedo',
    price100: 295,
    category: 'Uniseks',
    family: 'Sharqona',
    badge: 'Eksklyuziv',
    longevity: '9–10 soat',
    projection: 'O‘rtacha-kuchli',
    season: 'Kuz / Qish',
    occasions: 'Kechki tadbir, Smoking, Uchrashuv',
    stock: 12,
    popularity: 91,
    isNew: false,
    description:
      "Binafsha bargi, qora qalampir va kashnichning o‘tkir, elegant kirishi silliq pachuli va issiq ambergris bilan birlashadi. Xuddi mukammal tikilgan qora kostyumdek o‘ta zamonaviy va shahvoniy atir.",
    topNotes: ['Binafsha bargi', 'Koriandr', 'Bergamot'],
    heartNotes: ['Qora qalampir', 'Atirgul', 'Liliya'],
    baseNotes: ['Ambergris', 'Pachuli', 'Burbon vanili'],
    ingredients: 'Alcohol, Parfum, Aqua, Limonene, Linalool, Coumarin',
    bottle: { shape: 'square', liquid: '#E8D1B5', liquidDark: '#A88966', glass: '#FBF7F1', cap: '#111111', capAccent: '#111111', labelBg: '#FFFFFF', labelText: '#111111', isDarkBottle: false },
  },
  {
    id: 'amouage-reflection',
    image: 'https://us.marcgebauer.com/cdn/shop/files/Reflection-MAN.jpg?v=1720601636',
    brand: 'Amouage',
    name: 'Reflection Man',
    price100: 365,
    category: 'Erkaklar uchun',
    family: 'Gulli',
    badge: 'Premium tanlov',
    longevity: '9–11 soat',
    projection: 'Kuchli',
    season: 'Bahor / Kuz',
    occasions: 'To‘y, Ofis, Rasmiy tadbir',
    stock: 15,
    popularity: 90,
    isNew: false,
    description:
      "Oq gullar (neroli, yasmin, ilang-ilang) va rozmarinning toza, sovunli-aristokratik ochilishi sandal yog‘ochi hamda vetiver bilan mustahkamlanadi. Haqiqiy jentlmenlar uchun beqiyos sof nafislik.",
    topNotes: ['Rozmarin', 'Qizil qalampir', 'Petitgreyn'],
    heartNotes: ['Yasmin', 'Neroli', 'Iris ildizi', 'Ilang-ilang'],
    baseNotes: ['Sandal yog‘ochi', 'Vetiver', 'Kedr', 'Pachuli'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Limonene, Linalool',
    bottle: { shape: 'royal', liquid: '#EAECEF', liquidDark: '#B8C0C8', glass: '#F8F9FA', cap: '#C0C5CE', capAccent: '#B89B5E', labelBg: 'transparent', labelText: '#111111', isDarkBottle: false },
  },
  {
    id: 'penhaligons-halfeti',
    image: '/products/penhaligons-halfeti.webp',
    brand: "Penhaligon's",
    name: 'Halfeti',
    price100: 290,
    category: 'Uniseks',
    family: 'Yog‘ochli',
    badge: 'Yangi kolleksiya',
    longevity: '10–12 soat',
    projection: 'Kuchli',
    season: 'Kuz / Qish',
    occasions: 'Kechki uchrashuv, Tantana',
    stock: 10,
    popularity: 88,
    isNew: true,
    description:
      "Turkiyaning Halfeti shahridagi noyob qora atirgullardan ilhomlangan: ziravorli kardamon, za‘faron va bergamot qora atirgul, ud yog‘ochi hamda teri notalari bilan chuqur sirli kompozitsiya yaratadi.",
    topNotes: ['Kiparis', 'Za‘faron', 'Kardamon', 'Bergamot'],
    heartNotes: ['Bolgar atirguli', 'Muskat yong‘og‘i', 'Yasmin'],
    baseNotes: ['Ud', 'Teri', 'Sandal yog‘ochi', 'Amber'],
    ingredients: 'Alcohol Denat., Aqua, Parfum, Limonene, Eugenol',
    bottle: { shape: 'apothecary', liquid: '#C99B63', liquidDark: '#6B4922', glass: '#F9F3EC', cap: '#161616', capAccent: '#B89B5E', labelBg: '#FFFFFF', labelText: '#111111', isDarkBottle: false },
  },
  {
    id: 'bdk-gris-charnel',
    brand: 'BDK Parfums',
    name: 'Gris Charnel',
    price100: 240,
    category: 'Uniseks',
    family: 'Yog‘ochli',
    badge: 'Yangi kolleksiya',
    longevity: '8–10 soat',
    projection: 'O‘rtacha',
    season: 'Kuz / Qish / Bahor',
    occasions: 'Kundalik, Uchrashuv, Kafe',
    stock: 19,
    popularity: 90,
    isNew: true,
    description:
      "Yomg‘irli Parij oqshomining hidi: iliq qora choy, pishgan anjir va kardamonning kashmirdek yumshoq kirishi kremdek sandal yog‘ochi hamda burbon vetiveri bilan yakunlanadi.",
    topNotes: ['Anjir', 'Qora choy', 'Kardamon'],
    heartNotes: ['Iris', 'Burbon vetiveri'],
    baseNotes: ['Sandal yog‘ochi', 'Tonka loviyasi'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Coumarin, Linalool',
    bottle: { shape: 'square', liquid: '#D8CFC6', liquidDark: '#8E8276', glass: '#F6F4F2', cap: '#222222', capAccent: '#B89B5E', labelBg: '#FFFFFF', labelText: '#111111', isDarkBottle: false },
  },
  {
    id: 'kilian-angels-share',
    image: 'https://www.perfumenz.co.nz/cdn/shop/products/kilian-angels-share_1200x1200.png?v=1666139142',
    brand: 'Kilian Paris',
    name: "Angels' Share",
    price100: 260,
    category: 'Uniseks',
    family: 'Shirin',
    badge: 'Eng mashhur',
    longevity: '10–12 soat',
    projection: 'Kuchli',
    season: 'Qish / Kuz',
    occasions: 'Bayram, Kechki tadbir, Uchrashuv',
    stock: 16,
    popularity: 95,
    isNew: false,
    description:
      "Fransuz konyagi va eman bochkasida saqlangan dolchin, praline hamda vanilning mast qiluvchi iliq uyg‘unligi. Shirin olma pirogi va qimmatbaho alkogol notalarini eslatuvchi nihoyatda jozibali atir.",
    topNotes: ['Konyak'],
    heartNotes: ['Dolchin', 'Tonka loviyasi', 'Eman yog‘ochi'],
    baseNotes: ['Praline', 'Vanil', 'Sandal yog‘ochi'],
    ingredients: 'Alcohol Denat., Fragrance, Water, Coumarin, Cinnamal',
    bottle: { shape: 'faceted', liquid: '#C98A42', liquidDark: '#7C4B1A', glass: '#FCF4E8', cap: '#8B5A2B', capAccent: '#B89B5E', labelBg: '#FFF8EE', labelText: '#3A2310', isDarkBottle: false },
  },
  {
    id: 'fm-portrait-lady',
    image: '/products/fm-portrait-lady.webp',
    brand: 'Frederic Malle',
    name: 'Portrait of a Lady',
    price100: 390,
    category: 'Ayollar uchun',
    family: 'Gulli',
    badge: 'Eksklyuziv',
    longevity: '12+ soat',
    projection: 'Juda kuchli',
    season: 'Kuz / Qish',
    occasions: 'Teatr, Gala kecha, Tantana',
    stock: 8,
    popularity: 89,
    isNew: false,
    description:
      "Har bir flakonida 400 ta Turk atirguli mujassam. Qora smorodina, chinnigul va malina bilan boshlanib, chuqur ladan, pachuli va sandal yog‘ochi bilan unutilmas opera ariyasiday yangraydi.",
    topNotes: ['Atirgul', 'Chinnigul', 'Malina', 'Qora smorodina'],
    heartNotes: ['Pachuli', 'Ladan', 'Sandal yog‘ochi'],
    baseNotes: ['Mushk', 'Benzoin', 'Amber'],
    ingredients: 'Alcohol Denat., Fragrance, Water, Citronellol, Geraniol',
    bottle: { shape: 'apothecary', liquid: '#EAD5D1', liquidDark: '#9A635A', glass: '#FAF4F3', cap: '#111111', capAccent: '#B3261E', labelBg: '#FFFFFF', labelText: '#111111', isDarkBottle: false },
  },
  {
    id: 'adp-colonia',
    image: 'https://www.acquadiparma.com/dw/image/v2/BDPB_PRD/on/demandware.static/-/Sites-adp-master-catalog/default/dw10b9a185/images/hi-res-1/ADPADP082806-100ML.master.1.H1.jpg?q=85&sw=1560',
    brand: 'Acqua di Parma',
    name: 'Colonia',
    price100: 185,
    category: 'Uniseks',
    family: 'Sitrus',
    badge: 'Yangi kolleksiya',
    longevity: '5–7 soat',
    projection: 'O‘rtacha',
    season: 'Yoz / Bahor',
    occasions: 'Kundalik, Ofis, Issiq kunlar',
    stock: 25,
    popularity: 84,
    isNew: true,
    description:
      "1916-yildan beri o‘zgarmas italyan klassikasi: quyoshli Sitsiliya sitruslari, rozmarin va lavandaning benuqson tozaligi vetiver hamda oq mushk bilan yengil, tetiklantiruvchi taassurot beradi.",
    topNotes: ['Sitsiliya sitruslari', 'Limon', 'Apelsin'],
    heartNotes: ['Lavanda', 'Rozmarin', 'Verbena', 'Atirgul'],
    baseNotes: ['Vetiver', 'Sandal yog‘ochi', 'Pachuli'],
    ingredients: 'Alcohol Denat., Aqua, Parfum, Limonene, Linalool',
    bottle: { shape: 'elixir', liquid: '#F2DC79', liquidDark: '#C4A529', glass: '#FFFDF0', cap: '#161616', capAccent: '#C4A529', labelBg: '#F4DF7E', labelText: '#111111', isDarkBottle: false },
  },
  {
    id: 'prada-lhomme',
    image: 'https://buyperfumeinbangladesh.com/wp-content/uploads/2017/10/Prada-LHomme-EDT-for-Men-100ml-Bottle.jpg',
    brand: 'Prada',
    name: "L'Homme",
    price100: 145,
    category: 'Erkaklar uchun',
    family: 'Gulli',
    badge: 'Eng mashhur',
    longevity: '7–8 soat',
    projection: 'O‘rtacha',
    season: 'Bahor / Yoz / Kuz',
    occasions: 'Ofis, Biznes, Kundalik',
    stock: 28,
    popularity: 88,
    isNew: false,
    description:
      "Yangi dazmollangan oq ko‘ylakdek tozalik timsoli: iris, neroli va binafsha bargi yumshoq amber hamda kedr bilan qo‘shilib, tartibli va professional muhit yaratadi.",
    topNotes: ['Neroli', 'Qora qalampir', 'Kardamon'],
    heartNotes: ['Iris', 'Binafsha', 'Geranium'],
    baseNotes: ['Amber', 'Kedr', 'Pachuli', 'Sandal yog‘ochi'],
    ingredients: 'Alcohol Denat., Aqua, Parfum, Limonene, Linalool',
    bottle: { shape: 'square', liquid: '#E8EDF2', liquidDark: '#B3C0CD', glass: '#F8FAFC', cap: '#111111', capAccent: '#C0C5CE', labelBg: '#111111', labelText: '#FFFFFF', isDarkBottle: false },
  },
  {
    id: 'armani-vetiver',
    image: 'https://www.edgars.co.za/cdn/shop/files/49372a62212fbfc7c361b326fa4a2401b87859e8_3605520289538.jpg?v=1716380151&width=1080',
    brand: 'Armani Privé',
    name: "Vétiver d'Hiver",
    price100: 235,
    category: 'Uniseks',
    family: 'Yangi',
    badge: 'Yangi kolleksiya',
    longevity: '7–8 soat',
    projection: 'Yengil-o‘rtacha',
    season: 'Bahor / Yoz',
    occasions: 'Kundalik, Ofis, Sport',
    stock: 14,
    popularity: 83,
    isNew: true,
    description:
      "Sankt-Peterburg Qishki saroyi bog‘laridan ilhomlangan: muzdek bergamot, limon va mandarin iliq kashnich hamda toza vetiver ildizlari bilan yashil va musaffo uyg‘unlik hosil qiladi.",
    topNotes: ['Bergamot', 'Mandarin', 'Limon'],
    heartNotes: ['Kardamon', 'Pushti qalampir', 'Koriandr'],
    baseNotes: ['Vetiver', 'Pachuli'],
    ingredients: 'Alcohol, Parfum, Aqua, Limonene, Linalool, Citral',
    bottle: { shape: 'square', liquid: '#DCE8D5', liquidDark: '#8AA47E', glass: '#F4F9F2', cap: '#1A1A1A', capAccent: '#B89B5E', labelBg: '#B89B5E', labelText: '#111111', isDarkBottle: false },
  },
  {
    id: 'celine-parade',
    image: 'https://cdn.myikas.com/images/4c2d2fe3-236a-40b8-b765-ef4004215b65/d76bc2d5-d0a8-49f2-b9ca-db0b7720fc52/1080/139d0c-parade-celine-1200.jpg',
    brand: 'Celine',
    name: 'Parade',
    price100: 290,
    category: 'Uniseks',
    family: 'Sitrus',
    badge: 'Eksklyuziv',
    longevity: '7–9 soat',
    projection: 'O‘rtacha',
    season: 'Bahor / Yoz',
    occasions: 'Kundalik, San‘at galereyasi, Ofis',
    stock: 11,
    popularity: 85,
    isNew: true,
    description:
      "Parijcha nafis minimalizm: quyoshli bergamot va neroli mayin vetiver, eman moxi va yumshoq mushk bilan birlashib, terida tabiiy va qimmatbaho tozalik hissini qoldiradi.",
    topNotes: ['Bergamot', 'Neroli'],
    heartNotes: ['Vetiver', 'Mushk'],
    baseNotes: ['Eman moxi'],
    ingredients: 'Alcohol, Aqua, Parfum, Limonene, Linalool',
    bottle: { shape: 'faceted', liquid: '#F2E8C9', liquidDark: '#C4B17F', glass: '#FCF9F0', cap: '#111111', capAccent: '#B89B5E', labelBg: '#FFFFFF', labelText: '#111111', isDarkBottle: false },
  },
];

// Volume pricing helper
const VOLUMES = [
  { ml: 5, factor: 0.11 },
  { ml: 10, factor: 0.18 },
  { ml: 30, factor: 0.42 },
  { ml: 50, factor: 0.65 },
  { ml: 100, factor: 1 },
];

const getPriceForVolume = (price100, ml) => {
  const v = VOLUMES.find((item) => item.ml === ml) || VOLUMES[VOLUMES.length - 1];
  return Math.round(price100 * v.factor);
};

// Ma'lumotni brauzerda saqlash (sahifa yangilanganda yo'qolmaydi)
function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return initial;
      const saved = JSON.parse(raw);
      // Keep saved stock/admin edits, but refresh images from this project version.
      if (key === 'plate-perfumes' && Array.isArray(saved) && Array.isArray(initial)) {
        const defaultsById = new Map(initial.map((item) => [item.id, item]));
        return saved.map((item) => {
          const fresh = defaultsById.get(item.id);
          return fresh?.image ? { ...item, image: fresh.image } : item;
        });
      }
      return saved;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* localStorage mavjud emas */
    }
  }, [key, value]);
  return [value, setValue];
}

// So'z boshidan qidirish: "qish" ichidagi "ish" mos kelmasligi uchun
const hasWord = (text, ...stems) => {
  const words = text.split(/[^\p{L}‘’']+/u);
  return stems.some((stem) => words.some((w) => w.startsWith(stem)));
};

function PerfumeCard({ p, isFav, onOpen, onToggleFavorite, onAdd, onToggleCompare, isCompared }) {
  const cardRef = useRef(null);
  useEffect(() => {
    const el = cardRef.current;
    if (!el || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.style.opacity = '0';
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.style.opacity = '';
      el.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.22,.7,.25,1)' });
      io.disconnect();
    });
    io.observe(el);
    return () => { io.disconnect(); el.style.opacity = ''; };
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={() => onOpen(p)}
      className="group relative bg-white border border-[#EBEBEB] hover:border-[#111111] transition-all duration-500 p-6 flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] tracking-[0.18em] uppercase text-[#8A7342] font-medium">
          {p.badge}
        </span>
        <div className="flex items-center gap-1">
          <button onClick={(e) => { e.stopPropagation(); onToggleCompare?.(p.id); }} className={`p-1.5 transition-colors ${isCompared ? 'text-[#B89B5E]' : 'text-[#999] hover:text-black'}`} aria-label="Solishtirish"><SlidersHorizontal className="w-4 h-4" /></button>
          <button
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(p.id); }}
            className="p-1.5 text-[#111111]/40 hover:text-[#111111] transition-colors"
            aria-label="Sevimlilarga qo‘shish"
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-[#111111] text-[#111111]' : ''}`} />
          </button>
        </div>
      </div>

      <div className="h-52 flex items-center justify-center my-2 overflow-hidden">
        <PerfumeBottle config={{ ...p.bottle, brand: p.brand, name: p.name }} className="w-full h-full transition-transform duration-700 group-hover:scale-105" />
      </div>

      <div className="mt-4 pt-4 border-t border-[#F2F2F2] flex-1 flex flex-col">
        <p className="text-[11px] uppercase tracking-[0.16em] text-[#777777]">{p.brand}</p>
        <h3 className="text-xl text-[#111111] mt-1" style={{ fontFamily: "'Bodoni Moda', serif" }}>
          {p.name}
        </h3>
        <p className="text-xs text-[#666666] mt-2 line-clamp-2 leading-relaxed">
          {p.description}
        </p>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <div>
            <span className="text-sm font-medium text-[#111111]" style={{ fontFamily: "'Geist Mono', monospace" }}>
              ${p.price100}
            </span>
            <span className="text-[11px] text-[#888888] ml-1.5">100 ml</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAdd(p, 100);
            }}
            className="text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            Savatga
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================
export default function App() {
  useLuxuryFonts();

  // Navigation & UI state
  const [page, setPage] = useState('home'); // 'home' | 'catalog' | 'ai' | 'profile' | 'admin'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Catalog & Admin managed state
  const [perfumes, setPerfumes] = useStored('plate-perfumes', INITIAL_PERFUMES);
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const [selectedPerfume, setSelectedPerfume] = useState(null);
  const [detailVolume, setDetailVolume] = useState(100);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterFamily, setFilterFamily] = useState('Barchasi');
  const [filterCategory, setFilterCategory] = useState('Barchasi');
  const [maxPrice, setMaxPrice] = useState(800);
  const [sortBy, setSortBy] = useState('popular');

  // Cart & Favorites state
  const [cart, setCart] = useStored('plate-cart', []);
  const [cartOpen, setCartOpen] = useState(false);
  const [favorites, setFavorites] = useStored('plate-favorites', ['lv-imagination', 'mfk-br540']);
  const [compareIds, setCompareIds] = useStored('plate-compare', []);
  const [recentIds, setRecentIds] = useStored('plate-recent', []);
  const [reviews, setReviews] = useStored('plate-reviews', []);
  const [promoCodes, setPromoCodes] = useStored('plate-promos', [{ code: 'PLATE10', type: 'percent', value: 10, active: true, min: 0 }]);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [reviewForm, setReviewForm] = useState({ rating: 5, text: '' });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterList, setNewsletterList] = useStored('plate-newsletter', []);
  const [giftWrap, setGiftWrap] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cash');

  // Auth & User state
  const [user, setUser] = useStored('plate-user', null); // null | { name, email, role: 'user' | 'admin' }
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register' | 'verify'
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', confirmPassword: '', remember: true });
  const [verifyCode, setVerifyCode] = useState('');
  const [expectedCode, setExpectedCode] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  // Orders state
  const [orders, setOrders] = useStored('plate-orders', [
    {
      id: 'PLT-2026-1042',
      customerName: 'Azizbek Karimov',
      customerEmail: 'azizbek@example.com',
      phone: '+998 90 123 45 67',
      address: 'Toshkent sh., Mirzo Ulug‘bek tumani, 14-uy',
      items: [{ id: 'lv-imagination', name: 'Imagination', brand: 'Louis Vuitton', ml: 100, qty: 1, price: 320 }],
      total: 320,
      status: 'Yetkazildi',
      date: '2026-12-20',
    },
    {
      id: 'PLT-2026-1088',
      customerName: 'Madina Tursunova',
      customerEmail: 'madina@example.com',
      phone: '+998 97 555 22 11',
      address: 'Samarqand sh., Registon ko‘chasi, 8-uy',
      items: [{ id: 'mfk-br540', name: 'Baccarat Rouge 540', brand: 'Maison Francis Kurkdjian', ml: 50, qty: 1, price: 276 }],
      total: 276,
      status: 'Jarayonda',
      date: '2026-12-23',
    },
  ]);

  // Checkout state
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState({ name: '', phone: '', address: '' });

  // AI Consultant state
  const [aiCount, setAiCount] = useState(48);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'assistant',
      text: "Assalomu alaykum! Men **PLATE AI** — shaxsiy parfyumeriya maslahatchingizman. Qanday hidlar sizga yoqishini yozing (masalan: *«Menga sitrus, dengiz va yangi hidlar yoqadi»* yoki *«Qishki kechki uchrashuv uchun atir tavsiya qiling»*), men esa bazamizdagi eng mos hashamatli atirlarni topib beraman.",
      recommendedIds: ['lv-imagination', 'creed-aventus'],
    },
  ]);
  const aiEndRef = useRef(null);

  // Admin state
  const [adminTab, setAdminTab] = useState('dashboard'); // frontend-only management sections
  const [editingPerfume, setEditingPerfume] = useState(null);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [productForm, setProductForm] = useState({
    brand: '',
    name: '',
    price100: 250,
    category: 'Uniseks',
    family: 'Sitrus',
    badge: 'Yangi kolleksiya',
    longevity: '8–10 soat',
    projection: 'O‘rtacha',
    season: 'Barcha fasllar',
    occasions: 'Kundalik, Ofis',
    stock: 15,
    description: '',
    topNotes: 'Bergamot, Limon',
    heartNotes: 'Neroli, Yasmin',
    baseNotes: 'Mushk, Kedr',
  });

  // Yorug‘ / tungi rejim
  const [theme, setTheme] = useStored('plate-theme', window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  useEffect(() => { document.documentElement.classList.toggle('dark', theme === 'dark'); }, [theme]);

  // Sahifa almashganda tepaga qaytish
  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  // Skroll paytida chuqurlik effekti
  useEffect(() => {
    const onScroll = () => document.documentElement.style.setProperty('--sy', Math.min(window.scrollY, 700));
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Admin panel faqat kompyuteringizda (npm run dev) ochiladi
  const isAdmin = import.meta.env.DEV && user?.role === 'admin';
  const [unsent, setUnsent] = useState(null);

  // Helper: Toast notification
  const toastTimer = useRef(null);
  const showToast = (message, type = 'success') => {
    clearTimeout(toastTimer.current);
    setToast({ message, type });
    toastTimer.current = setTimeout(() => setToast(null), 3500);
  };

  // Resend cooldown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  // Cart helpers
  const addToCart = (perfume, ml = 100) => {
    const inCart = cart.filter((i) => i.id === perfume.id).reduce((n, i) => n + i.qty, 0);
    if (inCart >= Number(perfume.stock || 0)) { showToast('Bu mahsulotdan omborda yetarli miqdor yo‘q', 'error'); return; }
    const unitPrice = getPriceForVolume(perfume.price100, ml);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === perfume.id && i.ml === ml);
      if (existing) {
        return prev.map((i) =>
          i.id === perfume.id && i.ml === ml ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { id: perfume.id, name: perfume.name, brand: perfume.brand, ml, qty: 1, price: unitPrice, bottle: perfume.bottle }];
    });
    showToast(`${perfume.name} (${ml} ml) savatga qo‘shildi`);
  };

  const updateCartQty = (id, ml, delta) => {
    const product = perfumes.find((p) => p.id === id);
    const currentQty = cart.filter((i) => i.id === id).reduce((n, i) => n + i.qty, 0);
    if (delta > 0 && product && currentQty >= product.stock) { showToast('Ombordagi mavjud miqdorga yetdingiz', 'error'); return; }
    setCart((prev) =>
      prev
        .map((i) => (i.id === id && i.ml === ml ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (id, ml) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.ml === ml)));
  };

  const toggleFavorite = (id) => {
    const exists = favorites.includes(id);
    setFavorites((prev) => (exists ? prev.filter((x) => x !== id) : [...prev, id]));
    showToast(exists ? "Sevimlilardan olib tashlandi" : "Sevimlilarga qo‘shildi");
  };

  const cartCount = cart.reduce((acc, i) => acc + i.qty, 0);
  const cartSubtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const promoDiscount = appliedPromo ? (appliedPromo.type === 'percent' ? Math.round(cartSubtotal * appliedPromo.value / 100) : Math.min(appliedPromo.value, cartSubtotal)) : 0;
  const cartTotal = Math.max(0, cartSubtotal - promoDiscount) + (giftWrap ? 5 : 0);

  // Filtered & sorted catalog
  const filteredPerfumes = useMemo(() => {
    let list = perfumes.filter((p) => {
      const q = searchQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.family.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      const matchFam = filterFamily === 'Barchasi' || p.family === filterFamily;
      const matchCat = filterCategory === 'Barchasi' || p.category === filterCategory;
      const matchPrice = p.price100 <= maxPrice;
      return matchQ && matchFam && matchCat && matchPrice;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price100 - b.price100);
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price100 - a.price100);
    else if (sortBy === 'newest') list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    else list = [...list].sort((a, b) => b.popularity - a.popularity);

    return list;
  }, [perfumes, searchQuery, filterFamily, filterCategory, maxPrice, sortBy]);

  // Open product detail modal
  const openProduct = (perfume) => {
    setRecentIds((prev) => [perfume.id, ...prev.filter((id) => id !== perfume.id)].slice(0, 8));
    setSelectedPerfume(perfume);
    setDetailVolume(100);
  };

  // Authentication Handlers
  const handleLogin = (e) => {
    e.preventDefault();
    const email = authForm.email.trim().toLowerCase();
    if (!email || !authForm.password) {
      showToast('Gmail va parolni kiriting', 'error');
      return;
    }
    if (import.meta.env.DEV && email === 'asilbekabdiyev80@gmail.com' && authForm.password === '12345') {
      setUser({ name: 'Asilbek Abdiyev', email, role: 'admin' });
      setAuthModalOpen(false);
      showToast('Administrator sifatida tizimga kirdingiz');
      return;
    }
    const derivedName = email.split('@')[0].replace(/[._]/g, ' ');
    setUser({
      name: derivedName.charAt(0).toUpperCase() + derivedName.slice(1),
      email,
      role: 'user',
    });
    setAuthModalOpen(false);
    showToast('Tizimga muvaffaqiyatli kirdingiz');
  };

  const handleRegisterStart = (e) => {
    e.preventDefault();
    if (!authForm.name || !authForm.email || !authForm.password) {
      showToast('Barcha maydonlarni to‘ldiring', 'error');
      return;
    }
    if (authForm.password !== authForm.confirmPassword) {
      showToast('Parollar mos kelmadi', 'error');
      return;
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setExpectedCode(code);
    setAuthMode('verify');
    setResendCooldown(30);
    showToast(`Tasdiqlash kodi (demo): ${code}`);
  };

  const handleVerifyCode = (e) => {
    e.preventDefault();
    if (verifyCode.trim() === expectedCode) {
      setUser({ name: authForm.name, email: authForm.email, role: 'user' });
      setAuthModalOpen(false);
      setVerifyCode('');
      showToast('Hisobingiz muvaffaqiyatli yaratildi!');
    } else {
      showToast('Kod noto‘g‘ri. Qaytadan urinib ko‘ring', 'error');
    }
  };

  // Checkout Handler
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!checkoutForm.name || !checkoutForm.phone || !checkoutForm.address) {
      showToast('Yetkazib berish ma’lumotlarini to‘ldiring', 'error');
      return;
    }
    const unavailable = cart.find((item) => {
      const product = perfumes.find((p) => p.id === item.id);
      return !product || product.stock < item.qty;
    });
    if (unavailable) { showToast(`${unavailable.name}: omborda yetarli mahsulot yo‘q`, 'error'); return; }
    const newOrder = {
      id: `PLT-${new Date().getFullYear()}-${Date.now().toString().slice(-7)}`,
      customerName: checkoutForm.name,
      customerEmail: user?.email || 'mehmon@plate.uz',
      phone: checkoutForm.phone,
      address: checkoutForm.address,
      items: [...cart],
      subtotal: cartSubtotal, discount: promoDiscount, giftWrap, paymentMethod, total: cartTotal,
      status: 'Kutilmoqda',
      date: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setPerfumes((prev) => prev.map((p) => ({ ...p, stock: Math.max(0, p.stock - cart.filter((i) => i.id === p.id).reduce((n, i) => n + i.qty, 0)) })));
    setCart([]);
    setAppliedPromo(null); setPromoInput(''); setGiftWrap(false);
    setCheckoutMode(false);
    setCartOpen(false);
    const text = [
      `Yangi buyurtma ${newOrder.id}`,
      `${newOrder.customerName}, ${newOrder.phone}`,
      newOrder.address,
      ...newOrder.items.map((i) => `${i.brand} ${i.name}, ${i.ml} ml × ${i.qty} = $${i.price * i.qty}`),
      newOrder.giftWrap ? 'Sovg‘a qadoqlash' : '',
      `Jami: $${newOrder.total} (naqd)`,
    ].filter(Boolean).join('\n');
    fetch('/api/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) })
      .then(async (r) => { if (!r.ok || !(await r.json()).ok) throw new Error(); showToast(`Buyurtma #${newOrder.id} yuborildi!`); })
      .catch(() => setUnsent(text));
  };

  // PLATE AI (Gemini API with smart database-grounded fallback)
  const sendAiMessage = async (promptText) => {
    const query = (promptText ?? aiInput).trim();
    if (!query || aiLoading) return;
    setAiInput('');
    setAiMessages((prev) => [...prev, { role: 'user', text: query }]);
    setAiLoading(true);
    setAiCount((c) => c + 1);

    // Smart local matcher for instant fallback and grounding
    const qLower = query.toLowerCase();
    const matched = perfumes
      .map((p) => {
        let score = 0;
        const hay = `${p.name} ${p.brand} ${p.family} ${p.category} ${p.season} ${p.occasions} ${p.description} ${p.topNotes.join(' ')} ${p.heartNotes.join(' ')} ${p.baseNotes.join(' ')}`.toLowerCase();
        if (hasWord(qLower, 'sitrus', 'dengiz', 'yangi', 'yoz')) {
          if (p.family === 'Sitrus' || p.family === 'Yangi') score += 5;
          if (p.season.toLowerCase().includes('yoz')) score += 3;
        }
        if (hasWord(qLower, 'qish', 'kuz', 'kechki', 'uchrashuv')) {
          if (p.family === 'Sharqona' || p.family === 'Shirin' || p.family === 'Yog‘ochli') score += 5;
          if (p.season.toLowerCase().includes('qish')) score += 3;
        }
        if (hasWord(qLower, 'ofis', 'ish', 'biznes')) {
          if (p.occasions.toLowerCase().includes('ofis') || p.occasions.toLowerCase().includes('biznes')) score += 5;
        }
        if (qLower.includes('ayol')) {
          if (p.category === 'Ayollar uchun' || p.category === 'Uniseks') score += 4;
        }
        if (qLower.includes('erkak')) {
          if (p.category === 'Erkaklar uchun' || p.category === 'Uniseks') score += 4;
        }
        if (qLower.includes('shirin') || qLower.includes('vanil')) {
          if (p.family === 'Shirin' || hay.includes('vanil')) score += 6;
        }
        if (/(^|\s)ud($|\s|[.,!?])/.test(qLower) || hasWord(qLower, 'yog‘och', 'yogoch')) {
          if (p.family === 'Yog‘ochli' || hasWord(hay, 'ud')) score += 6;
        }
        qLower.split(/\s+/).forEach((word) => {
          if (word.length > 3 && hay.includes(word)) score += 2;
        });
        return { p, score };
      })
      .sort((a, b) => b.score - a.score || b.p.popularity - a.p.popularity)
      .slice(0, 3)
      .map((x) => x.p);

    const recommendedIds = matched.map((m) => m.id);

    try {
      // Kalit .env faylidan olinadi; bo'lmasa lokal tavsiya ishlaydi
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      if (!apiKey) throw new Error('No API key');
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
      const catalogSummary = matched
        .map((m) => `${m.brand} ${m.name} ($${m.price100}, ${m.family}, ${m.season}): ${m.description}`)
        .join('\n');

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: "Siz PLATE — THE ART OF SCENT hashamatli parfyumeriya uyining o‘zbek tilidagi AI maslahatchisisiz. Foydalanuvchiga faqat berilgan bazadagi atirlarni nafis, qisqa va professional o‘zbek tilida tavsiya qiling.",
              },
            ],
          },
          contents: [
            {
              parts: [
                {
                  text: `Foydalanuvchi so‘rovi: "${query}"\n\nTavsiya etish uchun mos atirlar:\n${catalogSummary}\n\nNega aynan shu atirlar mos kelishini 2-3 jumlada chiroyli tushuntiring.`,
                },
              ],
            },
          ],
        }),
      });

      const result = await response.json();
      const aiText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (aiText) {
        setAiMessages((prev) => [...prev, { role: 'assistant', text: aiText, recommendedIds }]);
      } else {
        throw new Error('Fallback to local reasoning');
      }
    } catch {
      const names = matched.map((m) => `**${m.brand} ${m.name}**`).join(', ');
      setAiMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Sizning didingizga ko‘ra kolleksiyamizdagi eng mos tanlovlar: ${names}. Ushbu atirlar o‘zining notalar uyg‘unligi, uzoq saqlanishi va betakror xarakteri bilan aynan siz izlagan taassurotni yaratadi. Quyidagi kartochkalardan batafsil tanishishingiz mumkin.`,
          recommendedIds,
        },
      ]);
    } finally {
      setAiLoading(false);
      setTimeout(() => aiEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  };

  const toggleCompare = (id) => {
    setCompareIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 3 ? (showToast('Bir vaqtning o‘zida ko‘pi bilan 3 ta atir solishtiriladi', 'error'), prev) : [...prev, id]);
  };
  const applyPromo = () => {
    const found = promoCodes.find((p) => p.code.toLowerCase() === promoInput.trim().toLowerCase() && p.active && cartSubtotal >= (p.min || 0));
    if (!found) { showToast('Promokod noto‘g‘ri yoki shartlari bajarilmagan', 'error'); setAppliedPromo(null); return; }
    setAppliedPromo(found); showToast('Promokod qo‘llandi');
  };
  const submitReview = (e) => {
    e.preventDefault();
    if (!selectedPerfume || !reviewForm.text.trim()) return;
    setReviews((prev) => [{ id: `review-${Date.now()}`, productId: selectedPerfume.id, name: user?.name || 'Mehmon', rating: Number(reviewForm.rating), text: reviewForm.text.trim(), date: new Date().toISOString().slice(0,10), verified: myOrders.some((o) => o.items?.some((i) => i.id === selectedPerfume.id)) }, ...prev]);
    setReviewForm({ rating: 5, text: '' }); showToast('Fikringiz saqlandi');
  };
  const subscribeNewsletter = (e) => { e.preventDefault(); const email = newsletterEmail.trim().toLowerCase(); if (!email || newsletterList.includes(email)) { showToast('Email noto‘g‘ri yoki avval obuna bo‘lgansiz', 'error'); return; } setNewsletterList((prev) => [...prev, email]); setNewsletterEmail(''); showToast('Yangiliklarga obuna bo‘ldingiz'); };

  // Admin CRUD helpers
  const openAddProduct = () => {
    setEditingPerfume(null);
    setProductForm({
      brand: '',
      name: '',
      price100: 250,
      category: 'Uniseks',
      family: 'Sitrus',
      badge: 'Yangi kolleksiya',
      longevity: '8–10 soat',
      projection: 'O‘rtacha',
      season: 'Barcha fasllar',
      occasions: 'Kundalik, Ofis',
      stock: 15,
      description: '',
      topNotes: 'Bergamot, Limon',
      heartNotes: 'Neroli, Yasmin',
      baseNotes: 'Mushk, Kedr',
    });
    setProductModalOpen(true);
  };

  const openEditProduct = (p) => {
    setEditingPerfume(p);
    setProductForm({
      brand: p.brand,
      name: p.name,
      price100: p.price100,
      category: p.category,
      family: p.family,
      badge: p.badge,
      longevity: p.longevity,
      projection: p.projection,
      season: p.season,
      occasions: p.occasions,
      stock: p.stock,
      description: p.description,
      topNotes: p.topNotes.join(', '),
      heartNotes: p.heartNotes.join(', '),
      baseNotes: p.baseNotes.join(', '),
    });
    setProductModalOpen(true);
  };

  const saveProduct = (e) => {
    e.preventDefault();
    const formatted = {
      brand: productForm.brand.trim(),
      name: productForm.name.trim(),
      price100: Number(productForm.price100) || 200,
      category: productForm.category,
      family: productForm.family,
      badge: productForm.badge,
      longevity: productForm.longevity,
      projection: productForm.projection,
      season: productForm.season,
      occasions: productForm.occasions,
      stock: Number(productForm.stock) || 0,
      description: productForm.description || 'Noyob notalar uyg‘unligiga ega hashamatli fransuz atiri.',
      topNotes: productForm.topNotes.split(',').map((s) => s.trim()).filter(Boolean),
      heartNotes: productForm.heartNotes.split(',').map((s) => s.trim()).filter(Boolean),
      baseNotes: productForm.baseNotes.split(',').map((s) => s.trim()).filter(Boolean),
    };

    if (editingPerfume) {
      setPerfumes((prev) => prev.map((p) => (p.id === editingPerfume.id ? { ...p, ...formatted } : p)));
      showToast(`${formatted.name} yangilandi`);
    } else {
      const newItem = {
        id: `custom-${Date.now()}`,
        ...formatted,
        popularity: 85,
        isNew: true,
        ingredients: 'Alcohol Denat., Parfum, Aqua, Limonene, Linalool',
        bottle: { shape: 'apothecary', liquid: '#D8C7A8', liquidDark: '#8F7A56', glass: '#FAF7F0', cap: '#111111', capAccent: '#B89B5E', isDarkBottle: false },
      };
      setPerfumes((prev) => [newItem, ...prev]);
      showToast(`${formatted.name} katalogga qo‘shildi`);
    }
    setProductModalOpen(false);
  };

  const deleteProduct = (id) => {
    setPerfumes((prev) => prev.filter((p) => p.id !== id));
    setFavorites((prev) => prev.filter((x) => x !== id));
    setCart((prev) => prev.filter((i) => i.id !== id));
    setShowcaseIndex(0);
    showToast("Atir katalogdan o‘chirildi");
  };

  const updateOrderStatus = (id, status) => {
    const order = orders.find((o) => o.id === id);
    if (order && status === 'Bekor qilindi' && order.status !== 'Bekor qilindi') {
      setPerfumes((prev) => prev.map((p) => ({ ...p, stock: p.stock + (order.items || []).filter(i => i.id === p.id).reduce((n,i)=>n+i.qty,0) })));
    }
    if (order && order.status === 'Bekor qilindi' && status !== 'Bekor qilindi') {
      setPerfumes((prev) => prev.map((p) => ({ ...p, stock: Math.max(0, p.stock - (order.items || []).filter(i => i.id === p.id).reduce((n,i)=>n+i.qty,0)) })));
    }
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status, statusUpdatedAt: new Date().toISOString() } : o)));
    showToast(`Buyurtma #${id} holati: ${status}`);
  };

  const myOrders = orders.filter((o) => o.customerEmail === (user?.email || 'mehmon@plate.uz'));
  const cardProps = (p) => ({
    isFav: favorites.includes(p.id),
    onOpen: openProduct,
    onToggleFavorite: toggleFavorite,
    onToggleCompare: toggleCompare,
    isCompared: compareIds.includes(p.id),
    onAdd: addToCart,
  });

  // Curated Homepage Collections
  const showcaseList = perfumes.filter((p) => p.image && !p.image.startsWith('http')).slice(0, 6);
  const currentShowcase = showcaseList[showcaseIndex] || perfumes[0];

  // Tanlangan atirlar har 4 soniyada almashadi (sichqoncha ustida turganda to‘xtaydi)
  useEffect(() => {
    if (page !== 'home' || showcaseList.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      if (document.querySelector('[data-showcase]:hover')) return;
      setShowcaseIndex((i) => (i + 1) % showcaseList.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [page, showcaseIndex, showcaseList.length]);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] selection:bg-[#111111] selection:text-white" style={{ fontFamily: "'Manrope', sans-serif" }}>
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-3.5 bg-[#111111] text-white text-xs tracking-wide shadow-2xl border border-[#333333]">
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4 text-[#E07A5F]" /> : <CheckCircle2 className="w-4 h-4 text-[#B89B5E]" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* HEADER NAVIGATION */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => setPage('home')} className="text-left group">
            <span className="block text-2xl sm:text-3xl tracking-[0.22em] font-medium leading-none" style={{ fontFamily: "'Bodoni Moda', serif" }}>
              PLATE
            </span>
            <span className="block text-[9px] tracking-[0.32em] text-[#777777] uppercase mt-1">
              THE ART OF SCENT
            </span>
          </button>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[12px] uppercase tracking-[0.16em]">
            <button onClick={() => setPage('home')} className={`transition-colors ${page === 'home' ? 'text-[#111111] font-semibold' : 'text-[#777777] hover:text-[#111111]'}`}>
              Bosh sahifa
            </button>
            <button onClick={() => setPage('catalog')} className={`transition-colors ${page === 'catalog' ? 'text-[#111111] font-semibold' : 'text-[#777777] hover:text-[#111111]'}`}>
              Duxilar
            </button>
            <button onClick={() => setPage('ai')} className={`flex items-center gap-1.5 transition-colors ${page === 'ai' ? 'text-[#111111] font-semibold' : 'text-[#777777] hover:text-[#111111]'}`}>
              <Sparkles className="w-3.5 h-3.5 text-[#B89B5E]" /> PLATE AI
            </button>
            <button onClick={() => setPage('info')} className="uppercase text-[#777777] hover:text-[#111111]">Aloqa</button>
            <button onClick={() => setPage('about')} className="text-[#777777] hover:text-[#111111]">ABOUT</button>
            {isAdmin && (
              <button onClick={() => setPage('admin')} className={`flex items-center gap-1.5 transition-colors ${page === 'admin' ? 'text-[#B89B5E] font-semibold' : 'text-[#777777] hover:text-[#111111]'}`}>
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin panel
              </button>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 hover:text-[#B89B5E] transition-colors"
              aria-label={theme === 'dark' ? 'Yorug‘ rejim' : 'Tungi rejim'}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" strokeWidth={1.5} /> : <Moon className="w-5 h-5" strokeWidth={1.5} />}
            </button>

            <button
              onClick={() => setPage('profile')}
              className="relative p-2 text-[#111111] hover:text-[#B89B5E] transition-colors"
              title="Sevimlilar"
            >
              <Heart className="w-5 h-5" strokeWidth={1.5} />
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#111111] text-white text-[9px] flex items-center justify-center" style={{ fontFamily: "'Geist Mono', monospace" }}>
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              onClick={() => { setCheckoutMode(false); setCartOpen(true); }}
              className="relative p-2 text-[#111111] hover:text-[#B89B5E] transition-colors"
              title="Savat"
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span key={cartCount} className="badge-pop absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#B89B5E] text-white text-[9px] flex items-center justify-center" style={{ fontFamily: "'Geist Mono', monospace" }}>
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-[#EAEAEA]">
                <button onClick={() => setPage('profile')} className="text-[11px] uppercase tracking-[0.14em] hover:text-[#B89B5E] transition-colors flex items-center gap-1.5">
                  <User className="w-4 h-4" strokeWidth={1.5} />
                  <span>Profil</span>
                </button>
                <button
                  onClick={() => { setUser(null); setPage('home'); showToast('Tizimdan chiqdingiz'); }}
                  className="text-[11px] uppercase tracking-[0.14em] text-[#777777] hover:text-[#111111]"
                  title="Chiqish"
                >
                  <LogOut className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setAuthMode('login'); setAuthModalOpen(true); }}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border border-[#111111] text-[11px] uppercase tracking-[0.16em] hover:bg-[#111111] hover:text-white transition-colors"
              >
                Kirish
              </button>
            )}

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#EAEAEA] px-6 py-5 space-y-4 text-xs uppercase tracking-[0.18em]">
            <button onClick={() => { setPage('home'); setMobileMenuOpen(false); }} className="block w-full text-left py-1">Bosh sahifa</button>
            <button onClick={() => { setPage('catalog'); setMobileMenuOpen(false); }} className="block w-full text-left py-1">Duxilar</button>
            <button onClick={() => { setPage('ai'); setMobileMenuOpen(false); }} className="block w-full text-left py-1">PLATE AI</button>
            <button onClick={() => { setPage('info'); setMobileMenuOpen(false); }} className="block w-full text-left py-1">Yetkazib berish va aloqa</button>
            <button onClick={() => { setPage('about'); setMobileMenuOpen(false); }} className="block w-full text-left py-1">About PLATE</button>
            {isAdmin && (
              <button onClick={() => { setPage('admin'); setMobileMenuOpen(false); }} className="block w-full text-left py-1 text-[#B89B5E]">Admin panel</button>
            )}
            <button onClick={() => { setPage('profile'); setMobileMenuOpen(false); }} className="block w-full text-left py-1">Profil</button>
            {user ? (
              <button onClick={() => { setUser(null); setMobileMenuOpen(false); setPage('home'); }} className="block w-full text-left py-1 text-[#777777]">Chiqish</button>
            ) : (
              <button onClick={() => { setAuthMode('login'); setAuthModalOpen(true); setMobileMenuOpen(false); }} className="block w-full text-left py-1 font-semibold">Kirish / Ro‘yxatdan o‘tish</button>
            )}
          </div>
        )}
      </header>

      {/* ============================================================
          PAGE 1: BOSH SAHIFA (HOMEPAGE)
      ============================================================ */}
      {page === 'home' && (
        <main>
          {/* Editorial Hero Section */}
          <section className="relative overflow-hidden border-b border-[#EFEFEF]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#8A7342]">
                  Parij Parfyumeriya San’ati — 2026 Kolleksiyasi
                </p>
                <h1 className="text-5xl sm:text-7xl lg:text-[82px] leading-[0.98] font-normal tracking-tight" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                  Hid — bu ko‘rinmas <span className="italic">hashamat</span>.
                </h1>
                <p className="text-sm sm:text-base text-[#555555] max-w-xl leading-relaxed">
                  Dunyodagi eng nufuzli 26 ta eksklyuziv atir kolleksiyasi. Har bir flakon — o‘ziga xos xarakter, noyob notalar va unutilmas taassurot.
                </p>
                <div className="pt-4 flex flex-wrap gap-4">
                  <button
                    onClick={() => setPage('catalog')}
                    className="px-8 py-4 bg-[#111111] text-white text-xs uppercase tracking-[0.2em] hover:bg-[#2A2A2A] transition-colors flex items-center gap-2"
                  >
                    Kolleksiyani ko‘rish <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setPage('ai')}
                    className="px-8 py-4 border border-[#111111] text-[#111111] text-xs uppercase tracking-[0.2em] hover:bg-[#111111] hover:text-white transition-colors flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-[#B89B5E]" /> PLATE AI maslahati
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
                <HeroStage />
                <div className="text-center mt-4">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#777777]">Louis Vuitton</p>
                  <p className="text-xl" style={{ fontFamily: "'Bodoni Moda', serif" }}>Imagination</p>
                </div>
              </div>
            </div>
          </section>

          {/* 3-ZONE LUXURY PRODUCT PRESENTATION */}
          <section className="border-b border-[#EFEFEF] bg-[#FCFCFB]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <div className="mb-12 flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#8A7342]">Eksklyuziv taqdimot</p>
                  <h2 className="text-3xl sm:text-5xl mt-2" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                    Tanlangan asarlar
                  </h2>
                </div>
                <span className="text-xs text-[#777777] hidden sm:inline" style={{ fontFamily: "'Geist Mono', monospace" }}>
                  0{showcaseIndex + 1} / 0{showcaseList.length}
                </span>
              </div>

              <div data-showcase className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* LEFT ZONE: Details */}
                <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#777777]">{currentShowcase.brand}</p>
                    <h3 className="text-4xl mt-1" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                      {currentShowcase.name}
                    </h3>
                    <p className="text-2xl mt-3 font-medium" style={{ fontFamily: "'Geist Mono', monospace" }}>
                      ${currentShowcase.price100} <span className="text-xs font-normal text-[#777777]">/ 100 ml</span>
                    </p>
                  </div>
                  <p className="text-sm text-[#555555] leading-relaxed">{currentShowcase.description}</p>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E8E8E8] text-xs">
                    <div>
                      <span className="text-[#888888] block uppercase tracking-wider text-[10px]">Saqlanishi</span>
                      <span className="font-medium mt-1 block">{currentShowcase.longevity}</span>
                    </div>
                    <div>
                      <span className="text-[#888888] block uppercase tracking-wider text-[10px]">Eng yaxshi fasl</span>
                      <span className="font-medium mt-1 block">{currentShowcase.season}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[#888888] block uppercase tracking-wider text-[10px]">Asosiy notalar</span>
                      <span className="font-medium mt-1 block">
                        {[...currentShowcase.topNotes.slice(0, 2), ...currentShowcase.baseNotes.slice(0, 2)].join(' • ')}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => addToCart(currentShowcase, 100)}
                      className="flex-1 py-3.5 bg-[#111111] text-white text-xs uppercase tracking-[0.18em] hover:bg-[#2B2B2B] transition-colors"
                    >
                      Savatga qo‘shish
                    </button>
                    <button
                      onClick={() => openProduct(currentShowcase)}
                      className="px-5 py-3.5 border border-[#111111] text-xs uppercase tracking-[0.18em] hover:bg-[#111111] hover:text-white transition-colors"
                    >
                      Batafsil
                    </button>
                  </div>
                </div>

                {/* CENTER ZONE: Enormous Floating Bottle */}
                <div className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2 py-6">
                  <div key={currentShowcase.id} className="spin3d">
                    <div className="spin3d-inner">
                      <div className="spin3d-face"><PerfumeBottle
                      config={{ ...currentShowcase.bottle, brand: currentShowcase.brand, name: currentShowcase.name }}
                      className="w-72 h-96 sm:w-80 sm:h-[420px]"
                      floating
                    /></div>
                      <div className="spin3d-face spin3d-back" aria-hidden="true"><PerfumeBottle
                      config={{ ...currentShowcase.bottle, brand: currentShowcase.brand, name: currentShowcase.name }}
                      className="w-72 h-96 sm:w-80 sm:h-[420px]"
                      floating
                    /></div>
                    </div>
                  </div>
                </div>

                {/* RIGHT ZONE: Vertical Switcher */}
                <div className="lg:col-span-3 space-y-2 order-3">
                  {showcaseList.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => setShowcaseIndex(idx)}
                      className={`w-full flex items-center gap-3 p-3 border text-left transition-all duration-300 ${
                        idx === showcaseIndex
                          ? 'border-[#111111] bg-white shadow-sm'
                          : 'border-transparent hover:border-[#E5E5E5] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <PerfumeBottle config={{ ...item.bottle, brand: item.brand, name: item.name }} className="w-10 h-14 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-wider text-[#777777] truncate">{item.brand}</p>
                        <p className="text-sm font-medium truncate" style={{ fontFamily: "'Bodoni Moda', serif" }}>{item.name}</p>
                        <p className="text-xs text-[#555555]" style={{ fontFamily: "'Geist Mono', monospace" }}>${item.price100}</p>
                      </div>
                      <ChevronRight className={`w-4 h-4 shrink-0 ${idx === showcaseIndex ? 'text-[#111111]' : 'text-[#CCCCCC]'}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CURATED SECTIONS */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
            {[
              { title: 'Eng mashhur hidlar', subtitle: 'Mijozlarimizning eng sevimli tanlovlari', items: perfumes.filter((p) => p.badge === 'Eng mashhur').slice(0, 4) },
              { title: 'Yangi kolleksiya', subtitle: 'So‘nggi parfyumeriya durdonalari', items: perfumes.filter((p) => p.isNew).slice(0, 4) },
              { title: 'Premium tanlov', subtitle: 'Noyob va hashamatli kompozitsiyalar', items: perfumes.filter((p) => p.badge === 'Premium tanlov').slice(0, 4) },
              { title: 'Erkaklar uchun', subtitle: 'Kuch, jiddiylik va ishonch timsoli', items: perfumes.filter((p) => p.category === 'Erkaklar uchun').slice(0, 4) },
              { title: 'Ayollar uchun', subtitle: 'Nafislik va jozibador gullar uyg‘unligi', items: perfumes.filter((p) => p.category === 'Ayollar uchun').slice(0, 4) },
            ].map((sec) => (
              <div key={sec.title}>
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[#8A7342]">{sec.subtitle}</p>
                    <h2 className="text-3xl sm:text-4xl mt-1" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                      {sec.title}
                    </h2>
                  </div>
                  <button
                    onClick={() => setPage('catalog')}
                    className="text-xs uppercase tracking-[0.16em] text-[#111111] border-b border-[#111111] pb-1 hover:text-[#B89B5E] hover:border-[#B89B5E] transition-colors"
                  >
                    Barchasi
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {sec.items.map((p) => (
                    <PerfumeCard key={p.id} p={p} {...cardProps(p)} />
                  ))}
                </div>
              </div>
            ))}
          </section>
        </main>
      )}

      {/* ============================================================
          PAGE 2: DUXILAR (FULL CATALOG)
      ============================================================ */}
      {page === 'catalog' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="mb-10">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#8A7342]">To‘liq kolleksiya</p>
            <h1 className="text-4xl sm:text-6xl mt-2" style={{ fontFamily: "'Bodoni Moda', serif" }}>
              Duxilar ({filteredPerfumes.length})
            </h1>
          </div>

          {/* Search & Filters Bar */}
          <div className="bg-[#FAFAFA] border border-[#EAEAEA] p-5 mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div className="lg:col-span-2">
              <label className="block text-[10px] uppercase tracking-wider text-[#777777] mb-1.5">Qidiruv</label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Atir nomi yoki brend..."
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#E0E0E0] text-sm focus:outline-none focus:border-[#111111]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#777777] mb-1.5">Hid oilasi</label>
              <select
                value={filterFamily}
                onChange={(e) => setFilterFamily(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E0E0E0] text-sm focus:outline-none focus:border-[#111111]"
              >
                {['Barchasi', 'Sitrus', 'Yog‘ochli', 'Sharqona', 'Yangi', 'Gulli', 'Shirin'].map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#777777] mb-1.5">Turkum</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E0E0E0] text-sm focus:outline-none focus:border-[#111111]"
              >
                {['Barchasi', 'Erkaklar uchun', 'Ayollar uchun', 'Uniseks'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#777777] mb-1.5">Saralash</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E0E0E0] text-sm focus:outline-none focus:border-[#111111]"
              >
                <option value="popular">Mashhurlik bo‘yicha</option>
                <option value="price-asc">Arzondan qimmatga</option>
                <option value="price-desc">Qimmatdan arzonga</option>
                <option value="newest">Yangilari</option>
              </select>
            </div>
          </div>

          {/* Price Range Bar */}
          <div className="mb-8 flex items-center gap-4 text-xs text-[#666666]">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Maksimal narx:</span>
            <input type="range" min="150" max="800" step="25" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-48 accent-[#111111]" />
            <span className="font-medium text-[#111111]" style={{ fontFamily: "'Geist Mono', monospace" }}>${maxPrice}</span>
          </div>

          {/* Catalog Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPerfumes.map((p) => (
              <PerfumeCard key={p.id} p={p} {...cardProps(p)} />
            ))}
          </div>
          {filteredPerfumes.length === 0 && (
            <div className="text-center py-20 border border-dashed border-[#E0E0E0]">
              <p className="text-sm text-[#777777]">Qidiruv bo‘yicha atir topilmadi.</p>
            </div>
          )}
        </main>
      )}

      {/* ============================================================
          PAGE 3: PLATE AI — SCENT INTELLIGENCE
      ============================================================ */}
      {page === 'ai' && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#E5DEC9] bg-[#FAF8F2] text-[10px] uppercase tracking-[0.22em] text-[#8A7342] mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Gemini AI Parfyumeriya Intellekti
            </div>
            <h1 className="text-4xl sm:text-6xl" style={{ fontFamily: "'Bodoni Moda', serif" }}>
              PLATE AI
            </h1>
            <p className="text-sm text-[#666666] mt-3 max-w-xl mx-auto">
              Sevimli notalaringiz, fasl yoki vaziyatni tasvirlab bering — AI sizga kolleksiyamizdagi eng mos atirlarni tanlab beradi.
            </p>
          </div>

          {/* Quick Prompts */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {[
              'Menga sitrus, dengiz va yangi hidlar yoqadi',
              'Yoz uchun eng zo‘r atir qaysi?',
              'Kechki uchrashuv uchun nima tavsiya qilasiz?',
              'Ofis va biznes uchun jiddiy atir kerak',
            ].map((q) => (
              <button
                key={q}
                onClick={() => sendAiMessage(q)}
                className="px-4 py-2 text-xs border border-[#E5E5E5] hover:border-[#111111] bg-white transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Chat Container */}
          <div className="border border-[#E5E5E5] bg-white flex flex-col h-[560px]">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {aiMessages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[85%] whitespace-pre-line px-5 py-3.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#111111] text-white'
                        : 'bg-[#F8F8F6] border border-[#EAEAEA] text-[#111111]'
                    }`}
                  >
                    {msg.text.replace(/^[ \t]*[*-][ \t]+/gm, '• ').split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part.replace(/\*/g, '')))}
                  </div>
                  {msg.recommendedIds && msg.recommendedIds.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 w-full">
                      {msg.recommendedIds
                        .map((id) => perfumes.find((p) => p.id === id))
                        .filter(Boolean)
                        .map((p) => (
                          <div key={p.id} className="border border-[#EAEAEA] p-4 bg-white flex items-center gap-3 hover:border-[#111111] transition-colors">
                            <PerfumeBottle config={{ ...p.bottle, brand: p.brand, name: p.name }} className="w-14 h-20 shrink-0" />
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] uppercase tracking-wider text-[#777777] truncate">{p.brand}</p>
                              <p className="text-base truncate" style={{ fontFamily: "'Bodoni Moda', serif" }}>{p.name}</p>
                              <p className="text-xs font-medium mt-0.5" style={{ fontFamily: "'Geist Mono', monospace" }}>${p.price100}</p>
                              <button
                                onClick={() => openProduct(p)}
                                className="mt-2 text-[10px] uppercase tracking-wider underline underline-offset-4 hover:text-[#B89B5E]"
                              >
                                Mahsulotni ko‘rish
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              ))}
              {aiLoading && (
                <div className="flex items-center gap-2 text-xs text-[#777777]">
                  <Sparkle className="w-4 h-4 animate-spin text-[#B89B5E]" />
                  Sizga mos hidlarni tahlil qilyapman...
                </div>
              )}
              <div ref={aiEndRef} />
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); sendAiMessage(); }}
              className="border-t border-[#EAEAEA] p-4 flex gap-3 bg-[#FAFAFA]"
            >
              <input
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Qanday hid izlayapsiz? Masalan: vanil, ud yoki sitrus..."
                className="flex-1 px-4 py-3 bg-white border border-[#E0E0E0] text-sm focus:outline-none focus:border-[#111111]"
              />
              <button
                type="submit"
                disabled={aiLoading}
                className="px-6 py-3 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#2B2B2B] transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Yuborish
              </button>
            </form>
          </div>
        </main>
      )}

      {/* ============================================================
          PAGE 4: PROFIL
      ============================================================ */}
      {page === 'profile' && (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10 pb-6 border-b border-[#EAEAEA]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#8A7342]">Shaxsiy kabinet</p>
              <h1 className="text-4xl mt-1" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                {user ? user.name : 'Mehmon profili'}
              </h1>
              <p className="text-sm text-[#777777] mt-1">{user ? user.email : 'To‘liq imkoniyatlar uchun tizimga kiring'}</p>
            </div>
            {!user ? (
              <button
                onClick={() => { setAuthMode('login'); setAuthModalOpen(true); }}
                className="px-6 py-3 bg-[#111111] text-white text-xs uppercase tracking-[0.18em]"
              >
                Kirish / Ro‘yxatdan o‘tish
              </button>
            ) : (
              <button
                onClick={() => { setUser(null); showToast('Tizimdan chiqdingiz'); }}
                className="px-5 py-2.5 border border-[#111111] text-xs uppercase tracking-[0.16em] hover:bg-[#111111] hover:text-white transition-colors"
              >
                Chiqish
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Favorites */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl mb-6" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                Sevimli atirlar ({favorites.length})
              </h2>
              {favorites.length === 0 ? (
                <p className="text-sm text-[#777777] py-10 border border-dashed border-[#E0E0E0] text-center">Sevimlilar ro‘yxati bo‘sh.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {favorites.map((id) => perfumes.find((p) => p.id === id)).filter(Boolean).map((p) => (
                    <PerfumeCard key={p.id} p={p} {...cardProps(p)} />
                  ))}
                </div>
              )}
            </div>

            {/* Recently viewed */}
            <div className="lg:col-span-2 mt-10">
              <h2 className="text-2xl mb-5" style={{ fontFamily: "'Bodoni Moda', serif" }}>Yaqinda ko‘rilgan</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">{recentIds.map(id=>perfumes.find(p=>p.id===id)).filter(Boolean).map(p=><button key={p.id} onClick={()=>openProduct(p)} className="border p-3 text-left hover:border-black"><PerfumeBottle config={{...p.bottle,brand:p.brand,name:p.name}} className="w-20 h-24 mx-auto"/><p className="text-xs mt-2">{p.brand}</p><p className="text-sm">{p.name}</p></button>)}</div>
            </div>
            {/* Order History */}
            <div>
              <h2 className="text-2xl mb-6" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                Buyurtmalar tarixi
              </h2>
              <div className="space-y-4">
                {myOrders.length === 0 && <p className="text-sm text-[#777777]">Hozircha buyurtmalar yo‘q.</p>}
                {myOrders.map((o) => (
                  <div key={o.id} className="border border-[#EAEAEA] p-4 bg-white">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-medium" style={{ fontFamily: "'Geist Mono', monospace" }}>{o.id}</span>
                      <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-[#F5F3EE] text-[#8A7342]">
                        {o.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#666666]">{o.date}</p>
                    <p className="text-sm font-medium mt-2" style={{ fontFamily: "'Geist Mono', monospace" }}>
                      ${o.total}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      )}

      {page === 'compare' && <main className="max-w-7xl mx-auto px-4 py-14"><p className="text-xs tracking-widest text-[#8A7342]">PLATE / COMPARE</p><h1 className="text-4xl my-4" style={{fontFamily:"'Bodoni Moda',serif"}}>Aromatlarni solishtirish</h1><div className="grid md:grid-cols-3 gap-4">{compareIds.map(id=>{const p=perfumes.find(x=>x.id===id);return p?<div key={id} className="border p-5"><PerfumeBottle config={{...p.bottle,brand:p.brand,name:p.name}} className="w-36 h-44 mx-auto"/><h2 className="text-xl mt-3">{p.name}</h2><p className="text-xs text-[#777]">{p.brand}</p><p className="mt-3 text-sm">${p.price100} · 100 ml</p><p className="text-sm mt-2">Oila: {p.family}</p><p className="text-sm">Fasl: {p.season}</p><p className="text-sm">Saqlanishi: {p.longevity}</p><p className="text-sm">Shleyf: {p.projection}</p><button onClick={()=>openProduct(p)} className="mt-4 border px-3 py-2 text-xs">Batafsil</button></div>:null})}</div></main>}
      {page === 'info' && (
        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-14 min-h-[60vh]">
          <h1 className="text-4xl sm:text-5xl mb-10" style={{ fontFamily: "'Bodoni Moda', serif" }}>Yetkazib berish va aloqa</h1>
          {[
            ['Buyurtma', 'Atir va hajmni tanlang, savatda ism, telefon va manzilingizni yozing.'],
            ['Yetkazib berish', SHOP.delivery || 'Muddat va narx buyurtma tasdiqlanayotganda aytiladi.'],
            ['To‘lov', 'Qabul qilganda naqd pul bilan.'],
            ['Qaytarish', SHOP.returns || 'Shartlarni buyurtma berishdan oldin so‘rang.'],
            ['Sinab ko‘rish', 'To‘liq flakondan oldin 5 yoki 10 ml probnik olishingiz mumkin.'],
          ].map(([title, body]) => (
            <section key={title} className="py-6 border-t border-[#EAEAEA] grid sm:grid-cols-3 gap-2">
              <h2 className="text-xl" style={{ fontFamily: "'Bodoni Moda', serif" }}>{title}</h2>
              <p className="sm:col-span-2 text-sm text-[#555555] leading-relaxed">{body}</p>
            </section>
          ))}
          <div className="flex flex-wrap gap-4 pt-6 border-t border-[#EAEAEA] text-sm">
            {SHOP.telegram && <a className="underline" href={`https://t.me/${SHOP.telegram}`} target="_blank" rel="noreferrer">Telegram: @{SHOP.telegram}</a>}
            {SHOP.phone && <a className="underline" href={`tel:${SHOP.phone.replace(/\s/g, '')}`}>{SHOP.phone}</a>}
          </div>
        </main>
      )}

      {unsent && (
        <div role="alertdialog" className="fixed z-[90] left-4 right-4 bottom-4 sm:left-auto sm:w-96 bg-white border border-[#111111] p-5 shadow-2xl text-sm space-y-3">
          <p>Buyurtma saqlandi, lekin do‘konga hali yuborilmadi. Uni Telegram orqali yuboring.</p>
          <div className="flex gap-3">
            <a className="flex-1 text-center py-3 bg-[#111111] text-white" target="_blank" rel="noreferrer"
              href={SHOP.telegram ? `https://t.me/${SHOP.telegram}?text=${encodeURIComponent(unsent)}` : `https://t.me/share/url?url=PLATE&text=${encodeURIComponent(unsent)}`}>
              Telegram’da yuborish
            </a>
            <button className="px-4 border border-[#111111]" onClick={() => setUnsent(null)}>Yopish</button>
          </div>
        </div>
      )}

      {page === 'about' && (
        <main className="bg-white min-h-screen">
          <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-16">
            <p className="text-[10px] tracking-[.34em] text-[#9A8050]">BIZ HAQIMIZDA / OUR PHILOSOPHY</p>
            <div className="grid lg:grid-cols-12 gap-10 mt-8 items-end"><div className="lg:col-span-7"><h1 className="text-6xl sm:text-8xl leading-[.9]" style={{fontFamily:"'Bodoni Moda',serif"}}>PLATE<span className="text-[#B89B5E]">.</span></h1><p className="text-2xl sm:text-3xl mt-7 leading-snug max-w-2xl" style={{fontFamily:"'Bodoni Moda',serif"}}>Hid — bu shunchaki taassurot emas. Bu sizning hikoyangiz.</p></div><p className="lg:col-span-5 text-sm leading-7 text-[#666] pb-1">PLATE — o‘ziga xos xarakterga ega aromatlarni kashf etish uchun yaratilgan parfyumeriya makoni. Biz hid tanlashni shaxsiy va zavqli tajribaga aylantirishni istaymiz: har bir kompozitsiya, har bir nota va har bir tomchi o‘z kayfiyatini ifodalaydi.</p></div>
          </section>
          <section className="bg-[#F8F7F4] py-14"><div className="max-w-7xl mx-auto px-5 sm:px-8"><div className="grid md:grid-cols-3 gap-8">{[{n:'01',t:'Tanlangan kolleksiya',d:'Klassikadan zamonaviy niche kompozitsiyalargacha — o‘z xarakteriga ega aromatlar.'},{n:'02',t:'Ongli tanlov',d:'Nota, fasl, davomiylik va kayfiyat haqida tushunarli ma’lumotlar bilan tanlash osonroq.'},{n:'03',t:'Shaxsiy tajriba',d:'Sevimli aromatingizni topish, solishtirish va o‘z kolleksiyangizni yaratish uchun qulay makon.'}].map(x=><div key={x.n} className="border-t border-[#DCD6CA] pt-5"><span className="text-[10px] tracking-[.2em] text-[#9A8050]">{x.n} / PLATE VALUES</span><h2 className="text-2xl mt-5 mb-3" style={{fontFamily:"'Bodoni Moda',serif"}}>{x.t}</h2><p className="text-sm leading-6 text-[#666]">{x.d}</p></div>)}</div></div></section>
          <section className="max-w-3xl mx-auto px-5 py-16 text-center"><p className="text-[10px] tracking-[.3em] text-[#9A8050]">PLATE LETTER</p><h2 className="text-4xl mt-3 mb-4" style={{fontFamily:"'Bodoni Moda',serif"}}>Yangiliklardan xabardor bo‘ling.</h2><p className="text-sm leading-6 text-[#666]">Yangi kolleksiyalar, parfyumeriya hikoyalari va maxsus yangiliklar.</p><form onSubmit={subscribeNewsletter} className="max-w-md mx-auto flex gap-2 mt-8"><input type="email" required value={newsletterEmail} onChange={e=>setNewsletterEmail(e.target.value)} placeholder="Email manzilingiz" className="border border-[#DDD8CE] bg-white p-3 flex-1 text-sm"/><button className="bg-[#171717] text-white px-5 text-[10px] tracking-widest">OBUNA</button></form></section>
        </main>
      )}

      {/* ============================================================
          PAGE 5: ADMIN PANEL (Only visible to authenticated admin)
      ============================================================ */}
      {page === 'admin' && isAdmin && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#8A7342]">Boshqaruv markazi</p>
              <h1 className="text-4xl mt-1" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                Admin panel
              </h1>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {[
                { id: 'dashboard', label: 'Statistika', icon: BarChart3 },
                { id: 'products', label: 'Atirlar', icon: Package },
                { id: 'orders', label: 'Buyurtmalar', icon: ShoppingBag },
                { id: 'customers', label: 'Mijozlar', icon: Users },
                { id: 'inventory', label: 'Ombor', icon: Package },
                { id: 'reviews', label: 'Sharhlar', icon: Star },
                { id: 'promos', label: 'Promokodlar', icon: Sparkles },
                { id: 'marketing', label: 'Obunachilar', icon: Send },
                { id: 'settings', label: 'Sozlamalar', icon: ShieldCheck },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setAdminTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-wider border transition-colors ${
                    adminTab === tab.id ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white border-[#E0E0E0] hover:border-[#111111]'
                  }`}
                >
                  <tab.icon className="w-3.5 h-3.5" /> {tab.label}
                </button>
              ))}
            </div>
          </div>

          {adminTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { label: 'Jami foydalanuvchilar', val: '1,248', icon: Users },
                  { label: 'Jami atirlar', val: String(perfumes.length), icon: Package },
                  { label: 'Jami buyurtmalar', val: String(orders.length), icon: ShoppingBag },
                  { label: 'Umumiy daromad', val: `$${orders.reduce((s, o) => s + o.total, 0)}`, icon: DollarSign },
                  { label: 'AI so‘rovlar soni', val: String(aiCount), icon: Sparkles },
                ].map((kpi) => (
                  <div key={kpi.label} className="border border-[#EAEAEA] p-5 bg-white">
                    <kpi.icon className="w-4 h-4 text-[#B89B5E] mb-3" />
                    <p className="text-[11px] uppercase tracking-wider text-[#777777]">{kpi.label}</p>
                    <p className="text-2xl mt-1 font-medium" style={{ fontFamily: "'Geist Mono', monospace" }}>{kpi.val}</p>
                  </div>
                ))}
              </div>

              {/* Category Breakdown Bar Chart */}
              <div className="border border-[#EAEAEA] p-6 bg-white">
                <h3 className="text-xl mb-6" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                  Hid oilalari bo‘yicha taqsimot
                </h3>
                <div className="space-y-4">
                  {['Sitrus', 'Yog‘ochli', 'Sharqona', 'Yangi', 'Gulli', 'Shirin'].map((fam) => {
                    const count = perfumes.filter((p) => p.family === fam).length;
                    const pct = Math.round((count / Math.max(perfumes.length, 1)) * 100);
                    return (
                      <div key={fam} className="flex items-center gap-4 text-xs">
                        <span className="w-24 text-[#555555]">{fam}</span>
                        <div className="flex-1 h-2.5 bg-[#F2F2F2] overflow-hidden">
                          <div className="h-full bg-[#111111] transition-all duration-500" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="w-12 text-right" style={{ fontFamily: "'Geist Mono', monospace" }}>{count} ta</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {adminTab === 'products' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  onClick={openAddProduct}
                  className="px-5 py-2.5 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Yangi atir qo‘shish
                </button>
              </div>
              <div className="overflow-x-auto border border-[#EAEAEA]">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#FAFAFA] text-[10px] uppercase tracking-wider text-[#666666] border-b border-[#EAEAEA]">
                    <tr>
                      <th className="px-4 py-3">Atir</th>
                      <th className="px-4 py-3">Turkum</th>
                      <th className="px-4 py-3">Oila</th>
                      <th className="px-4 py-3">Narx (100 ml)</th>
                      <th className="px-4 py-3">Zaxira</th>
                      <th className="px-4 py-3 text-right">Amallar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0F0F0]">
                    {perfumes.map((p) => (
                      <tr key={p.id} className="hover:bg-[#FCFCFB]">
                        <td className="px-4 py-3">
                          <p className="font-medium">{p.name}</p>
                          <p className="text-xs text-[#777777]">{p.brand}</p>
                        </td>
                        <td className="px-4 py-3 text-xs">{p.category}</td>
                        <td className="px-4 py-3 text-xs">{p.family}</td>
                        <td className="px-4 py-3" style={{ fontFamily: "'Geist Mono', monospace" }}>${p.price100}</td>
                        <td className="px-4 py-3 text-xs">{p.stock} dona</td>
                        <td className="px-4 py-3 text-right space-x-2">
                          <button onClick={() => openEditProduct(p)} className="p-1.5 text-[#555555] hover:text-[#111111]"><Edit3 className="w-4 h-4" /></button>
                          <button onClick={() => deleteProduct(p.id)} className="p-1.5 text-[#999999] hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {adminTab === 'orders' && (
            <div className="overflow-x-auto border border-[#EAEAEA]">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#FAFAFA] text-[10px] uppercase tracking-wider text-[#666666] border-b border-[#EAEAEA]">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Mijoz</th>
                    <th className="px-4 py-3">Sana</th>
                    <th className="px-4 py-3">Jami</th>
                    <th className="px-4 py-3">Holat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F0F0]">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="px-4 py-3 font-medium" style={{ fontFamily: "'Geist Mono', monospace" }}>{o.id}</td>
                      <td className="px-4 py-3">
                        <p>{o.customerName}</p>
                        <p className="text-xs text-[#777777]">{o.phone}</p>
                      </td>
                      <td className="px-4 py-3 text-xs">{o.date}</td>
                      <td className="px-4 py-3" style={{ fontFamily: "'Geist Mono', monospace" }}>${o.total}</td>
                      <td className="px-4 py-3">
                        <select
                          value={o.status}
                          onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                          className="text-xs border border-[#E0E0E0] px-2.5 py-1.5 bg-white"
                        >
                          {['Kutilmoqda', 'Tasdiqlandi', 'Yig‘ilmoqda', 'Jo‘natildi', 'Yetkazildi', 'Bekor qilindi'].map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {adminTab === 'customers' && (
            <div className="border border-[#EAEAEA] overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#FAFAFA] text-xs"><tr><th className="p-3 text-left">Mijoz</th><th className="p-3 text-left">Email</th><th className="p-3">Buyurtmalar</th><th className="p-3">Xarid summasi</th></tr></thead><tbody>{[...new Map(orders.map(o => [o.customerEmail, o])).values()].map(c => { const os=orders.filter(o=>o.customerEmail===c.customerEmail); return <tr key={c.customerEmail} className="border-t"><td className="p-3">{c.customerName}</td><td className="p-3">{c.customerEmail}</td><td className="p-3 text-center">{os.length}</td><td className="p-3 text-center">${os.reduce((n,o)=>n+o.total,0)}</td></tr>; })}</tbody></table></div>
          )}
          {adminTab === 'inventory' && (
            <div className="border border-[#EAEAEA] overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#FAFAFA] text-xs"><tr><th className="p-3 text-left">Mahsulot</th><th className="p-3">Ombor</th><th className="p-3">Holat</th><th className="p-3">Amal</th></tr></thead><tbody>{perfumes.map(p=><tr key={p.id} className="border-t"><td className="p-3">{p.brand} {p.name}</td><td className="p-3 text-center">{p.stock}</td><td className="p-3 text-center">{p.stock===0?'Tugagan':p.stock<=5?'Kam qolgan':'Mavjud'}</td><td className="p-3 text-center"><button onClick={()=>setPerfumes(prev=>prev.map(x=>x.id===p.id?{...x,stock:x.stock+5}:x))} className="border px-3 py-1">+5</button></td></tr>)}</tbody></table></div>
          )}
          {adminTab === 'reviews' && (
            <div className="space-y-3">{reviews.length===0?<p className="text-sm text-[#777]">Hozircha sharhlar yo‘q.</p>:reviews.map(r=><div key={r.id} className="border p-4 flex justify-between gap-3"><div><b>{perfumes.find(p=>p.id===r.productId)?.name || 'Mahsulot'}</b><p className="text-xs text-[#777]">{r.name} · {'★'.repeat(r.rating)} · {r.date}</p><p className="text-sm mt-2">{r.text}</p></div><button onClick={()=>setReviews(prev=>prev.filter(x=>x.id!==r.id))} className="text-red-600 text-xs">O‘chirish</button></div>)}</div>
          )}
          {adminTab === 'promos' && (
            <div className="space-y-4"><p className="text-sm text-[#666]">Promokodlar ushbu brauzerda saqlanadi.</p><div className="flex flex-wrap gap-2"><input id="new-promo" placeholder="PLATE15" className="border p-2 text-sm"/><input id="new-promo-value" type="number" min="1" max="90" defaultValue="15" className="border p-2 w-24 text-sm"/><button onClick={()=>{const code=document.getElementById('new-promo').value.trim().toUpperCase();const value=Number(document.getElementById('new-promo-value').value);if(!code||!value)return;setPromoCodes(prev=>[...prev,{code,type:'percent',value,active:true,min:0}]);showToast('Promokod yaratildi');}} className="bg-black text-white px-4 py-2 text-xs">Yaratish</button></div>{promoCodes.map(p=><div key={p.code} className="border p-3 flex justify-between"><span><b>{p.code}</b> · {p.type==='percent'?`${p.value}%`:`$${p.value}`}</span><button onClick={()=>setPromoCodes(prev=>prev.filter(x=>x.code!==p.code))} className="text-red-600 text-xs">O‘chirish</button></div>)}</div>
          )}
          {adminTab === 'marketing' && (<div className="border p-5"><p className="text-sm mb-3">Yangiliklarga obuna bo‘lganlar: <b>{newsletterList.length}</b></p>{newsletterList.map(email=><p key={email} className="py-2 border-t text-sm">{email}</p>)}</div>)}
          {adminTab === 'settings' && (<div className="border p-5 space-y-3 text-sm"><p><b>Do‘kon:</b> PLATE — The Art of Scent</p><p><b>Valyuta:</b> USD (demo)</p><p><b>Saqlash:</b> LocalStorage — faqat shu brauzer</p><p><b>To‘lovlar:</b> real integratsiya ulanmagan</p><p><b>Yetkazib berish:</b> manzil checkout vaqtida olinadi</p></div>)}
        </main>
      )}

      {compareIds.length > 0 && <div className="fixed bottom-4 left-4 right-4 z-40 bg-white border border-[#D8D0BE] shadow-xl p-3 flex flex-wrap items-center gap-3"><b className="text-xs uppercase tracking-wider">Solishtirish ({compareIds.length}/3)</b>{compareIds.map(id=>{const p=perfumes.find(x=>x.id===id);return p?<span key={id} className="text-xs">{p.brand} {p.name}<button onClick={()=>toggleCompare(id)} className="ml-1 text-red-600">×</button></span>:null})}<button onClick={()=>setPage('compare')} className="ml-auto bg-black text-white px-4 py-2 text-xs">Taqqoslash</button><button onClick={()=>setCompareIds([])} className="text-xs underline">Tozalash</button></div>}

      {/* ============================================================
          PRODUCT DETAIL MODAL
      ============================================================ */}
      {selectedPerfume && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedPerfume(null)}>
          <div className="bg-white max-w-5xl w-full max-h-[92vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 relative shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedPerfume(null)} className="absolute top-4 right-4 p-2 z-10 hover:bg-[#F5F5F5]">
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-5 bg-white flex flex-col items-center justify-center p-6 sm:p-10 border-r border-[#EFEFEF]">
              {selectedPerfume.image ? (
                <PerfumeBottle config={{ ...selectedPerfume.bottle, brand: selectedPerfume.brand, name: selectedPerfume.name }} className="w-full h-80" />
              ) : (
                <div className="text-xs tracking-widest uppercase text-[#999]">Photo coming soon</div>
              )}
              <p className="text-[10px] tracking-widest uppercase text-[#888] mt-3">Product photo</p>
            </div>

            <div className="md:col-span-7 p-8 sm:p-10 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#8A7342]">{selectedPerfume.badge} • {selectedPerfume.family}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#777777] mt-2">{selectedPerfume.brand}</p>
                <h2 className="text-3xl sm:text-4xl mt-1" style={{ fontFamily: "'Bodoni Moda', serif" }}>{selectedPerfume.name}</h2>
                <p className="text-2xl mt-3 font-medium" style={{ fontFamily: "'Geist Mono', monospace" }}>
                  ${getPriceForVolume(selectedPerfume.price100, detailVolume)}
                </p>
                <p className={`text-xs mt-2 ${selectedPerfume.stock > 5 ? 'text-green-700' : selectedPerfume.stock > 0 ? 'text-amber-700' : 'text-red-600'}`}>{selectedPerfume.stock > 0 ? `Omborda ${selectedPerfume.stock} dona mavjud` : 'Hozircha mavjud emas'}</p>
              </div>

              {/* Volume Selector */}
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#777777] mb-2">Hajmni tanlang</p>
                <div className="flex gap-3">
                  {VOLUMES.map((v) => (
                    <button
                      key={v.ml}
                      onClick={() => setDetailVolume(v.ml)}
                      className={`px-5 py-2.5 text-xs border transition-colors ${
                        detailVolume === v.ml ? 'bg-[#111111] text-white border-[#111111]' : 'border-[#E0E0E0] hover:border-[#111111]'
                      }`}
                      style={{ fontFamily: "'Geist Mono', monospace" }}
                    >
                      {v.ml} ml
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-sm text-[#444444] leading-relaxed">{selectedPerfume.description}</p>

              {/* Notes Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#EFEFEF] text-xs">
                <div>
                  <span className="uppercase tracking-wider text-[10px] text-[#888888] block mb-1">Bosh notalar</span>
                  <span className="font-medium">{selectedPerfume.topNotes.join(', ')}</span>
                </div>
                <div>
                  <span className="uppercase tracking-wider text-[10px] text-[#888888] block mb-1">Yurak notalar</span>
                  <span className="font-medium">{selectedPerfume.heartNotes.join(', ')}</span>
                </div>
                <div>
                  <span className="uppercase tracking-wider text-[10px] text-[#888888] block mb-1">Asosiy notalar</span>
                  <span className="font-medium">{selectedPerfume.baseNotes.join(', ')}</span>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#EFEFEF] text-xs">
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#B89B5E] shrink-0" />
                  <div><span className="text-[#888888] block text-[10px]">Saqlanishi</span>{selectedPerfume.longevity}</div>
                </div>
                <div className="flex items-start gap-2">
                  <Wind className="w-4 h-4 text-[#B89B5E] shrink-0" />
                  <div><span className="text-[#888888] block text-[10px]">Shleyf</span>{selectedPerfume.projection}</div>
                </div>
                <div className="flex items-start gap-2">
                  <Sun className="w-4 h-4 text-[#B89B5E] shrink-0" />
                  <div><span className="text-[#888888] block text-[10px]">Fasl</span>{selectedPerfume.season}</div>
                </div>
                <div className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-[#B89B5E] shrink-0" />
                  <div><span className="text-[#888888] block text-[10px]">Vaziyat</span>{selectedPerfume.occasions}</div>
                </div>
              </div>

              <div className="border-t pt-5 space-y-3">
                <div className="flex items-center justify-between"><h3 className="text-lg" style={{fontFamily:"'Bodoni Moda',serif"}}>Mijozlar fikri</h3><span className="text-xs text-[#777]">{reviews.filter(r=>r.productId===selectedPerfume.id).length} ta sharh</span></div>
                {reviews.filter(r=>r.productId===selectedPerfume.id).map(r=><div key={r.id} className="bg-[#FAFAFA] p-3"><div className="text-[#B89B5E]">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div><p className="text-xs text-[#777]">{r.name} · {r.date}{r.verified?' · Xarid tasdiqlangan':''}</p><p className="text-sm mt-1">{r.text}</p></div>)}
                <form onSubmit={submitReview} className="space-y-2"><select value={reviewForm.rating} onChange={e=>setReviewForm({...reviewForm,rating:e.target.value})} className="border p-2 text-xs"><option value="5">5 yulduz</option><option value="4">4 yulduz</option><option value="3">3 yulduz</option><option value="2">2 yulduz</option><option value="1">1 yulduz</option></select><textarea value={reviewForm.text} onChange={e=>setReviewForm({...reviewForm,text:e.target.value})} className="w-full border p-2 text-sm" rows="2" placeholder="Atir haqidagi fikringiz..."/><button className="border border-black px-4 py-2 text-xs">Sharh yuborish</button></form>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => addToCart(selectedPerfume, detailVolume)}
                  disabled={selectedPerfume.stock <= 0}
                  className="flex-1 py-4 bg-[#111111] text-white text-xs uppercase tracking-[0.18em] hover:bg-[#2B2B2B] transition-colors disabled:opacity-40"
                >
                  Savatga qo‘shish — ${getPriceForVolume(selectedPerfume.price100, detailVolume)}
                </button>
                <button onClick={() => toggleCompare(selectedPerfume.id)} className={`px-4 py-4 border ${compareIds.includes(selectedPerfume.id)?'bg-[#B89B5E] text-white':'border-[#111]'}`} title="Solishtirish"><SlidersHorizontal className="w-5 h-5"/></button>
                <button
                  onClick={() => toggleFavorite(selectedPerfume.id)}
                  className="px-5 py-4 border border-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                >
                  <Heart className={`w-5 h-5 ${favorites.includes(selectedPerfume.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          SLIDE-OVER SHOPPING CART & CHECKOUT DRAWER
      ============================================================ */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end" onClick={() => setCartOpen(false)}>
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-[#EAEAEA] flex items-center justify-between">
              <h3 className="text-2xl" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                {checkoutMode ? 'Buyurtmani rasmiylashtirish' : `Savat (${cartCount})`}
              </h3>
              <button onClick={() => setCartOpen(false)} className="p-1.5 hover:bg-[#F5F5F5]"><X className="w-5 h-5" /></button>
            </div>

            {!checkoutMode ? (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                  {cart.length === 0 ? (
                    <div className="text-center py-20 text-sm text-[#777777]">Savatingiz hozircha bo‘sh.</div>
                  ) : (
                    cart.map((item) => (
                      <div key={`${item.id}-${item.ml}`} className="flex gap-4 pb-5 border-b border-[#F0F0F0]">
                        <PerfumeBottle config={{ ...item.bottle, brand: item.brand, name: item.name }} className="w-16 h-20 shrink-0" />
                        <div className="flex-1">
                          <p className="text-[10px] uppercase tracking-wider text-[#777777]">{item.brand}</p>
                          <p className="text-base" style={{ fontFamily: "'Bodoni Moda', serif" }}>{item.name}</p>
                          <p className="text-xs text-[#666666]">{item.ml} ml</p>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-[#E0E0E0]">
                              <button onClick={() => updateCartQty(item.id, item.ml, -1)} className="px-2 py-1"><Minus className="w-3 h-3" /></button>
                              <span className="px-3 text-xs">{item.qty}</span>
                              <button onClick={() => updateCartQty(item.id, item.ml, 1)} className="px-2 py-1"><Plus className="w-3 h-3" /></button>
                            </div>
                            <span className="text-sm font-medium" style={{ fontFamily: "'Geist Mono', monospace" }}>
                              ${item.price * item.qty}
                            </span>
                            <button onClick={() => removeFromCart(item.id, item.ml)} className="text-[#999999] hover:text-red-600">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="p-6 border-t border-[#EAEAEA] space-y-4 bg-[#FAFAFA]">
                    <div className="flex items-center justify-between text-base">
                      <span>Jami summa:</span>
                      <span className="font-semibold" style={{ fontFamily: "'Geist Mono', monospace" }}>${cartTotal}</span>
                    </div>
                    <button
                      onClick={() => setCheckoutMode(true)}
                      className="w-full py-4 bg-[#111111] text-white text-xs uppercase tracking-[0.18em] hover:bg-[#2B2B2B]"
                    >
                      Rasmiylashtirishga o‘tish
                    </button>
                  </div>
                )}
              </>
            ) : (
              <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col justify-between p-6 overflow-y-auto">
                <div className="space-y-4">
                  <div className="p-3 bg-[#FAF8F2] border border-[#E5DEC9] text-xs text-[#6B5A32]">
                    Eslatma: To‘lov tizimi kalitlari sozlanmaganligi sababli real onlayn to‘lov o‘chirilgan. Buyurtmangiz tizimda saqlanadi.
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#666666] mb-1">Ism va familiya</label>
                    <input
                      required
                      value={checkoutForm.name}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-[#E0E0E0] text-sm"
                      placeholder="Ismingiz"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#666666] mb-1">Telefon raqami</label>
                    <input
                      required
                      value={checkoutForm.phone}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-[#E0E0E0] text-sm"
                      placeholder="+998 90 123 45 67"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#666666] mb-1">Promokod</label>
                    <div className="flex gap-2"><input value={promoInput} onChange={e=>setPromoInput(e.target.value)} className="flex-1 px-3.5 py-2.5 border border-[#E0E0E0] text-sm" placeholder="PLATE10"/><button type="button" onClick={applyPromo} className="px-4 bg-[#111] text-white text-xs">Qo‘llash</button></div>
                    {appliedPromo && <p className="text-xs text-green-700 mt-1">{appliedPromo.code} qo‘llandi: -${promoDiscount}</p>}
                  </div>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={giftWrap} onChange={e=>setGiftWrap(e.target.checked)}/> Sovg‘a qadoqlash (+$5)</label>
                  <div><label className="block text-[10px] uppercase tracking-wider text-[#666666] mb-1">To‘lov usuli</label><select value={paymentMethod} onChange={e=>setPaymentMethod(e.target.value)} className="w-full border p-2.5 text-sm"><option value="cash">Qabul qilganda naqd</option><option value="payme" disabled>Payme (tez orada)</option><option value="click" disabled>Click (tez orada)</option></select></div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#666666] mb-1">Yetkazib berish manzili</label>
                    <textarea
                      required
                      rows={3}
                      value={checkoutForm.address}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-[#E0E0E0] text-sm"
                      placeholder="Shahar, tuman, ko‘cha..."
                    />
                  </div>
                </div>
                <div className="pt-6 space-y-3">
                  <div className="text-xs space-y-1 border-t pt-3"><div className="flex justify-between"><span>Mahsulotlar</span><span>${cartSubtotal}</span></div><div className="flex justify-between"><span>Chegirma</span><span>-${promoDiscount}</span></div><div className="flex justify-between font-semibold"><span>Jami</span><span>${cartTotal}</span></div></div>
                  <button type="submit" className="w-full py-4 bg-[#111111] text-white text-xs uppercase tracking-[0.18em]">
                    Buyurtmani tasdiqlash — ${cartTotal}
                  </button>
                  <button type="button" onClick={() => setCheckoutMode(false)} className="w-full py-3 border border-[#E0E0E0] text-xs uppercase tracking-wider">
                    Savatga qaytish
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ============================================================
          AUTH MODAL (LOGIN / REGISTER / 6-DIGIT VERIFICATION)
      ============================================================ */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setAuthModalOpen(false)}>
          <div className="bg-white max-w-md w-full p-8 sm:p-10 relative shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setAuthModalOpen(false)} className="absolute top-4 right-4 p-1.5"><X className="w-5 h-5" /></button>

            <div className="text-center mb-8">
              <p className="text-2xl tracking-[0.22em]" style={{ fontFamily: "'Bodoni Moda', serif" }}>PLATE</p>
              <p className="text-xs text-[#777777] mt-1">
                {authMode === 'login' && 'Shaxsiy kabinetga kirish'}
                {authMode === 'register' && 'Yangi hisob yaratish'}
                {authMode === 'verify' && '6 xonali tasdiqlash kodi'}
              </p>
            </div>

            {authMode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="email"
                  required
                  placeholder="Gmail"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E0E0E0] text-sm"
                />
                <input
                  type="password"
                  required
                  placeholder="Parol"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E0E0E0] text-sm"
                />
                <button type="submit" className="w-full py-3.5 bg-[#111111] text-white text-xs uppercase tracking-[0.18em]">
                  Kirish
                </button>
                <p className="text-[11px] text-[#777777] bg-[#FAFAFA] p-3 border border-[#EFEFEF]">
                  Demo admin ko‘rinishi uchun: <span className="font-mono">asilbekabdiyev80@gmail.com</span> / <span className="font-mono">12345</span>
                </p>
                <button type="button" onClick={() => setAuthMode('register')} className="w-full text-xs text-[#555555] underline underline-offset-4">
                  Hisobingiz yo‘qmi? Ro‘yxatdan o‘tish
                </button>
              </form>
            )}

            {authMode === 'register' && (
              <form onSubmit={handleRegisterStart} className="space-y-4">
                <input
                  required
                  placeholder="Ism va familiya"
                  value={authForm.name}
                  onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E0E0E0] text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Gmail"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E0E0E0] text-sm"
                />
                <input
                  type="password"
                  required
                  placeholder="Parol"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E0E0E0] text-sm"
                />
                <input
                  type="password"
                  required
                  placeholder="Parolni tasdiqlash"
                  value={authForm.confirmPassword}
                  onChange={(e) => setAuthForm({ ...authForm, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E0E0E0] text-sm"
                />
                <button type="submit" className="w-full py-3.5 bg-[#111111] text-white text-xs uppercase tracking-[0.18em]">
                  Kod yuborish
                </button>
                <button type="button" onClick={() => setAuthMode('login')} className="w-full text-xs text-[#555555] underline underline-offset-4">
                  Tizimga kirishga qaytish
                </button>
              </form>
            )}

            {authMode === 'verify' && (
              <form onSubmit={handleVerifyCode} className="space-y-4 text-center">
                <p className="text-xs text-[#666666]">
                  <strong>{authForm.email}</strong> manziliga yuborilgan 6 xonali kodni kiriting.
                </p>
                <input
                  required
                  maxLength={6}
                  placeholder="000000"
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value)}
                  className="w-full px-4 py-3 border border-[#E0E0E0] text-center text-2xl tracking-[0.4em]"
                  style={{ fontFamily: "'Geist Mono', monospace" }}
                />
                <button type="submit" className="w-full py-3.5 bg-[#111111] text-white text-xs uppercase tracking-[0.18em]">
                  Tasdiqlash
                </button>
                <button
                  type="button"
                  disabled={resendCooldown > 0}
                  onClick={() => { setResendCooldown(30); showToast(`Kod qayta yuborildi (demo): ${expectedCode}`); }}
                  className="text-xs text-[#777777] disabled:opacity-50"
                >
                  {resendCooldown > 0 ? `Qayta yuborish (${resendCooldown}s)` : 'Kodni qayta yuborish'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ============================================================
          ADMIN PRODUCT ADD/EDIT MODAL
      ============================================================ */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setProductModalOpen(false)}>
          <form onSubmit={saveProduct} className="bg-white max-w-xl w-full p-8 max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                {editingPerfume ? 'Atirni tahrirlash' : 'Yangi atir qo‘shish'}
              </h3>
              <button type="button" onClick={() => setProductModalOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input required placeholder="Brend" value={productForm.brand} onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })} className="px-3 py-2 border border-[#E0E0E0] text-sm" />
              <input required placeholder="Atir nomi" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} className="px-3 py-2 border border-[#E0E0E0] text-sm" />
              <input type="number" required placeholder="Narx (100 ml)" value={productForm.price100} onChange={(e) => setProductForm({ ...productForm, price100: e.target.value })} className="px-3 py-2 border border-[#E0E0E0] text-sm" />
              <input type="number" required placeholder="Zaxira" value={productForm.stock} onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })} className="px-3 py-2 border border-[#E0E0E0] text-sm" />
              <select value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} className="px-3 py-2 border border-[#E0E0E0] text-sm">
                <option>Uniseks</option><option>Erkaklar uchun</option><option>Ayollar uchun</option>
              </select>
              <select value={productForm.family} onChange={(e) => setProductForm({ ...productForm, family: e.target.value })} className="px-3 py-2 border border-[#E0E0E0] text-sm">
                <option>Sitrus</option><option>Yog‘ochli</option><option>Sharqona</option><option>Yangi</option><option>Gulli</option><option>Shirin</option>
              </select>
            </div>
            <textarea rows={3} placeholder="Atir tavsifi..." value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} className="w-full px-3 py-2 border border-[#E0E0E0] text-sm" />
            <input placeholder="Bosh notalar (vergul bilan)" value={productForm.topNotes} onChange={(e) => setProductForm({ ...productForm, topNotes: e.target.value })} className="w-full px-3 py-2 border border-[#E0E0E0] text-sm" />
            <input placeholder="Yurak notalar (vergul bilan)" value={productForm.heartNotes} onChange={(e) => setProductForm({ ...productForm, heartNotes: e.target.value })} className="w-full px-3 py-2 border border-[#E0E0E0] text-sm" />
            <input placeholder="Asosiy notalar (vergul bilan)" value={productForm.baseNotes} onChange={(e) => setProductForm({ ...productForm, baseNotes: e.target.value })} className="w-full px-3 py-2 border border-[#E0E0E0] text-sm" />
            <button type="submit" className="w-full py-3.5 bg-[#111111] text-white text-xs uppercase tracking-[0.18em]">
              Saqlash
            </button>
          </form>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-[#EAEAEA] bg-[#FAFAFA] mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-2xl tracking-[0.22em]" style={{ fontFamily: "'Bodoni Moda', serif" }}>PLATE</p>
            <p className="text-[10px] tracking-[0.28em] text-[#777777] uppercase mt-1">THE ART OF SCENT</p>
          </div>
          <p className="text-xs text-[#777777]">© 2026 PLATE Parfyumeriya Uyi. Barcha huquqlar himoyalangan.</p>
        </div>
      </footer>
    </div>
  );
}