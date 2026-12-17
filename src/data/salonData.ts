export type ServiceCategory = 'toate' | 'tunsori' | 'barba' | 'tratamente';

export interface BarberService {
  id: string;
  name: string;
  duration: string;
  price: string;
  category: Exclude<ServiceCategory, 'toate'>;
  description: string;
  featuredTag?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: 'tunsori' | 'barba' | 'tratamente';
  label: string;
}

export interface TricomodProduct {
  id: string;
  name: string;
  role: string;
  description: string;
}

export const SALON_INFO = {
  brand: 'GRL Barber',
  tagline: 'Alegerea perfectă · Frizuri & Bărbierit',
  founderName: 'Dragoș Gîrlea',
  founderAlias: 'Dragoș GRL',
  phoneDisplay: '0762 715 866',
  phoneHref: 'tel:+40762715866',
  whatsappHref: 'https://wa.me/40762715866',
  salonAddress: 'Bd. Nicolae Iorga nr. 22, Bl. C1, Sc. B (intrare dinspre Str. Mitropolit Varlaam, vis-à-vis de Kaufland Nicolina), Iași',
  academyAddress: 'Aleea Nicolina nr. 82, Iași',
  mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Bulevardul+Nicolae+Iorga+22+Iasi+King+Barber+Shop',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Bulevardul+Nicolae+Iorga+22,+Ia%C8%99i&output=embed',
  heroHeadline: 'Stilul tău, misiunea noastră.',
  heroSubheadline: 'GRL Barber – Unde stilul întâlnește atitudinea.',
  heroStory:
    'La GRL Barber, scopul nostru e simplu: să te simți fresh, relaxat și gata de orice. Fie că ești genul business classy sau un rebel cu stil, la noi primești exact combinația de lux și atitudine care te definește. Suntem pasionați de ce facem și mereu conectați la vibe-ul actual – de la tunsori clasice la cele mai noi trenduri masculine.',
  servicesIntro:
    'La noi găsești tot ce ai nevoie pentru un stil masculin, rafinat și bine pus la punct – de la tunsori clasice sau fade-uri precise, până la aranjat barbă, contur și tratamente expres. Fiecare serviciu e gândit pentru confortul tău, rapid și fără compromisuri.',
};

export const SERVICES: BarberService[] = [
  {
    id: 'tuns-simplu',
    name: 'Tuns',
    duration: '40 min',
    price: '70 LEI',
    category: 'tunsori',
    description: 'Tuns și frizură bărbați – look modern, adaptat stilului tău.',
  },
  {
    id: 'tuns-spalat',
    name: 'Tuns + Spălat',
    duration: '40 min',
    price: '80 LEI',
    category: 'tunsori',
    description: 'Tuns și frizură bărbați + spălat – look modern, adaptat stilului tău.',
  },
  {
    id: 'fade-spalat',
    name: 'Fade + Spălat',
    duration: '40 min',
    price: '70 LEI',
    category: 'tunsori',
    description:
      'Realizăm fade-uri low, mid sau high, cu tranziții fine și contururi bine definite, adaptate formei feței și stilului tău personal.',
  },
  {
    id: 'barba-simplu',
    name: 'Barbă',
    duration: '20 min',
    price: '30 LEI',
    category: 'barba',
    description:
      'Îți definim barba exact așa cum îți dorești: de la scurtare uniformă, până la contur precis și finisaje detaliate.',
  },
  {
    id: 'barba-prosop-cald',
    name: 'Barbă Prosop Cald',
    duration: '30 min',
    price: '45 LEI',
    category: 'barba',
    description:
      'Relaxare rapidă și barbă aranjată impecabil, cu prosop cald pentru înmuierea firului de păr și un plus de confort.',
  },
  {
    id: 'tuns-barba-spalat',
    name: 'Tuns + Barbă + Spălat',
    duration: '60 min',
    price: '100 LEI',
    category: 'barba',
    featuredTag: 'Pachet promoțional',
    description:
      'Tuns modern, barbă definită și spălat relaxant – tot ce ai nevoie pentru un look fresh și îngrijit de la A la Z.',
  },
  {
    id: 'pachet-vip',
    name: 'Pachet VIP',
    duration: '90 min',
    price: '200 LEI',
    category: 'barba',
    featuredTag: 'Experiență completă',
    description:
      'Pachet complet, de la A la Z: tuns + barbă + spălat + tratament facial + pensat + vopsit barbă.',
  },
  {
    id: 'tratament-facial',
    name: 'Tratament Facial',
    duration: '20 min',
    price: '50 LEI',
    category: 'tratamente',
    description: 'Un boost de prospețime și relaxare pentru tenul tău cu tratamentele noastre faciale.',
  },
  {
    id: 'vopsit-par',
    name: 'Vopsit Păr',
    duration: '20 min',
    price: '60 LEI',
    category: 'tratamente',
    description: 'Alegem nuanța potrivită și aplicăm vopseaua cu grijă pentru un rezultat natural și elegant.',
  },
  {
    id: 'vopsit-barba',
    name: 'Vopsit Barbă',
    duration: '20 min',
    price: '40 LEI',
    category: 'tratamente',
    description: 'Redă-i bărbii tale un aspect uniform, proaspăt și plin de vitalitate.',
  },
  {
    id: 'keratina-barbati',
    name: 'Tratament Keratină Bărbați',
    duration: '60 min',
    price: '150 LEI',
    category: 'tratamente',
    description: 'Tratament de îndreptare și hidratare cu keratină pentru bărbați.',
  },
  {
    id: 'keratina-femei',
    name: 'Tratament Keratină Femei',
    duration: 'La cerere',
    price: 'La cerere',
    category: 'tratamente',
    description: 'Tratament de îndreptare și hidratare cu keratină pentru femei. Rezervare exclusiv telefonică.',
  },
];

export const FOUNDER_STORY = {
  heading: 'Omul din spatele lamei',
  bioIntro:
    'Dragoș nu este doar frizerul care te știe, ci omul care a pus bazele a două repere în domeniu: King Barber Shop și King Barber Academy. Cu mâini precise și viziune clară, a transformat o simplă foarfecă într-un simbol al pasiunii și profesionalismului. Nu tunde doar părul – îți înțelege stilul, vibe-ul și transformă fiecare tăietură într-o experiență personalizată.',
  paragraphs: [
    'Sunt Dragoș GRL, fondatorul King Barber Shop și King Barber Academy. Totul a început dintr-o dorință sinceră: aceea de a crea un loc frumos, primitor, în care oamenii să se simtă bine. În 2021 am pus bazele King Barber Shop, nu ca pe un simplu salon, ci ca pe un spațiu al exprimării libere, al stilului autentic și al pasiunii pentru frizerie.',
    'Mi-am dorit întotdeauna mai mult decât rezultate bune: am vrut o atmosferă în care fiecare client să plece cu zâmbetul pe buze, pentru că a fost ascultat, înțeles și respectat. Pe măsură ce am crescut, am simțit din ce în ce mai puternic dorința de a da ceva înapoi. Așa a apărut, în 2025, King Barber Academy – un proiect de suflet prin care pot transmite mai departe tot ce am învățat.',
    'Academia este locul unde îi sprijin pe tinerii la început de drum să devină profesioniști dedicați, frizeri care înțeleg că acest domeniu înseamnă disciplină, muncă, viziune și evoluție continuă. Pentru mine, frizeria nu e doar o meserie. Este un stil de viață.',
  ],
};

export const ACADEMY_INFO = {
  title: 'King Barber Academy',
  price: '6.000 lei',
  subtitle: 'Investiția ta în viitorul de barber',
  duration: '6 săptămâni',
  schedule: '4 zile / săptămână · câte 4 ore pe zi',
  diploma: 'Diplomă acreditată la finalul cursului',
  modules: [
    'Tehnici moderne de tuns și fade (low, mid, high)',
    'Modelarea bărbii, contur precis și ritual prosop cald',
    'Igienă, sterilizare și instrumentar profesional',
    'Comunicarea cu clientul și fidelizarea lui în salon',
  ],
};

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'tuns-1', src: './images/tuns-1.jpg', alt: 'Tuns fade precis executat la GRL Barber', category: 'tunsori', label: 'Skin Fade & Textură' },
  { id: 'tuns-2', src: './images/Tuns-2.jpg', alt: 'Tunsori moderne adaptate formei feței', category: 'tunsori', label: 'Mid Fade Clasic' },
  { id: 'tuns-5', src: './images/Tuns-5.jpg', alt: 'Tunsori bărbătești cu finisaj curat', category: 'tunsori', label: 'Crop & Contur' },
  { id: 'tuns-6', src: './images/tuns-6.jpg', alt: 'Frizură masculină modernă Iași', category: 'tunsori', label: 'Styling Casual' },
  { id: 'tuns-7', src: './images/tuns-7-1.jpg', alt: 'Tranziție fade curată la ceafă și perciuni', category: 'tunsori', label: 'Drop Fade' },
  { id: 'barber-1', src: './images/barber-2-1.jpg', alt: 'Aranjare barbă și contur la lamă', category: 'barba', label: 'Aranjare Barbă' },
  { id: 'barber-2', src: './images/barber-2-2.jpg', alt: 'Detaliu contur și atmosferă în salon', category: 'barba', label: 'Precision Barbering' },
  { id: 'barber-3', src: './images/barber-2-3.jpg', alt: 'Sesizări reale din scaunul GRL Barber', category: 'barba', label: 'În scaun la GRL Barber' },
  { id: 'trat-1', src: './images/IMG_2697.jpg', alt: 'Tratament facial și îngrijire în salon', category: 'tratamente', label: 'Tratament & Îngrijire' },
  { id: 'trat-2', src: './images/IMG_2770.jpg', alt: 'Îngrijire profesională TRICOMOD în salon', category: 'tratamente', label: 'Îngrijire & Styling' },
];

export const CHARITY_PHOTOS = [
  { id: 'c1', src: './images/caritate-5.jpg', alt: 'Activitate caritabilă GRL Barber Iași' },
  { id: 'c2', src: './images/caritate-6.jpg', alt: 'Acțiune comunitară și tunsori gratuite' },
  { id: 'c3', src: './images/caritate-9.jpg', alt: 'Sprijin pentru comunitatea din Iași' },
  { id: 'c4', src: './images/caritate-10.jpg', alt: 'Dragoș Gîrlea în acțiune caritabilă' },
];

export const PARTNER_BRANDS = [
  { name: 'Wahl', src: './images/brand-wahl.png' },
  { name: 'BaByliss PRO', src: './images/brand-babyliss.png' },
  { name: 'JRL', src: './images/brand-jrl.png' },
  { name: 'Reuzel', src: './images/brand-reuzel.png' },
  { name: 'Rovra', src: './images/brand-rovra.png' },
  { name: 'Glemen', src: './images/brand-glemen.png' },
  { name: 'Immortal NYC', src: './images/brand-immortal.png' },
];

export const TRICOMOD_PRODUCTS: TricomodProduct[] = [
  {
    id: 'purify',
    name: 'Șampon Purify',
    role: 'Curățare profundă',
    description: 'Revitalizare și prospețime, ideal pentru scalp și păr care au nevoie de purificare.',
  },
  {
    id: 'balsam',
    name: 'Balsam pentru barbă și păr',
    role: 'Hidratare & Disciplină',
    description: 'Hrănește, înmoaie și ajută la disciplinarea firelor, pentru un aspect uniform și natural.',
  },
  {
    id: 'gel-ras',
    name: 'Gel de ras & finisare',
    role: 'Contur precis',
    description: 'Transparent și delicat, oferă protecție în timpul rasului și un contur precis, inclusiv pentru pielea sensibilă.',
  },
  {
    id: 'after-shave',
    name: 'Cremă după barbă (After Shave)',
    role: 'Calmare imediată',
    description: 'Calmare și hidratare după ras, pentru confort și o senzație fresh.',
  },
  {
    id: 'masca-spray',
    name: 'Mască Spray fără clătire',
    role: 'Protecție rapidă',
    description: 'Disciplinare, protecție și îngrijire rapidă, perfectă pentru un păr mai ușor de aranjat.',
  },
  {
    id: 'gel-nero',
    name: 'Gel Nero (modelant)',
    role: 'Styling natural',
    description: 'Styling cu efect natural, potrivit pentru un look bine definit.',
  },
  {
    id: 'pudra',
    name: 'Pudră de volum',
    role: 'Textură instantă',
    description: 'Volum instant și textură, fără să încarce părul.',
  },
];

export const TRICOMOD_BENEFITS = [
  'Formule profesionale potrivite pentru utilizare zilnică',
  'Rezultate rapide și vizibile din prima aplicare',
  'Gamă completă: păr + barbă + ras + styling',
  'Texturi plăcute, aplicare ușoară fără disconfort',
  'Finisaj natural – control și volum fără efect „lipit”',
  'Produse folosite și testate zilnic în salonul nostru',
];
