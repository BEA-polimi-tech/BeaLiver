'use client';

/**
 * BEAfrica page for beapolimi.it
 * Next.js 16 · React 19 · Tailwind CSS 4
 *
 * How to use
 *   1. Save this file as components/BEAfricaPage.tsx
 *   2. Create app/beafrica/page.tsx with:
 *        import BEAfricaPage from '@/components/BEAfricaPage';
 *        export const metadata = { title: 'BEAfrica | BEA' };
 *        export default function Page() { return <BEAfricaPage />; }
 *   3. Link it from the BEAfrica project page in Prismic.
 *
 * The site layout already provides the BEA header, footer and dotted background,
 * so this component renders only the page content. Pass withBackground to draw
 * the dotted background inside the component too.
 *
 * Everything that changes over time (form link, hackathon, external links) is in CONFIG.
 * All the text, in English and Italian, is in COPY.
 */

import { useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';

const CONFIG = {
  /** Link of the Notion interest form. Leave empty until the form is published. */
  interestForm: 'https://beaproposals.notion.site/42e6b9919375808da0effa12a1a26a8a',
  /** The hackathon block disappears by itself after this date. */
  hackathon: {
    date: '2026-12-14',
    register: 'https://forms.gle/HRNZpHugnn4GfrXs7',
  },
  links: {
    correreConLAfrica: 'https://mediciconlafrica.org/correre-con-lafrica/',
    safer: 'https://www.techres.polimi.it/?p=2173',
    crossingStory: 'https://www.ilgiorno.it/milano/cronaca/canoa-tunisi-g46uhyvb',
    beaProjects: '/projects',
  },
};

type Lang = 'en' | 'it';
type View = 'home' | 'how';

const EN = {
  nav: { story: 'Our story', project: 'The project', how: 'How we work', interested: "I'm interested" },
  toggle: { lang: 'IT', langLabel: 'Versione italiana' },
  bar: { text: 'CUAMM hackathon · Monday 14 December', cta: 'Register →' },
  hero: {
    back: '← BEA projects',
    kicker: 'A BEA project',
    sub: 'Bringing international cooperation closer, starting here in Milan',
    lead1: 'We are building the way for Politecnico students to do their thesis or internship in Africa,',
    lead2: 'with concrete projects in international cooperation.',
  },
  invite: {
    title: 'Curious? Let us know',
    body: "It's not an application and it doesn't commit you to anything, but we'll keep you posted as things take shape.",
    cta: 'Open the interest form →',
  },
  steps: { learn: 'Learn', build: 'Build', go: 'Go', learnSub: 'Passion in Action and events', buildSub: 'BEA projects', goSub: 'Theses and internships in Africa' },
  story: {
    title: 'It started with a ventilator',
    saferTitle: 'Safer',
    saferBody:
      "A project to bring safe respiratory support where oxygen and power are scarce, with a device that takes its oxygen from the air around it. It is led by Prof. Raffaele Dellacà at the Politecnico di Milano, with CUAMM as a partner, and several MSc students have worked on it in their theses. Prototypes have already been tested by doctors and nurses in hospitals in Uganda.",
    saferLink: 'Read more about Safer →',
    crossingTitle: 'Across the Mediterranean',
    crossingBody:
      'Safer also brought people together. Two MedTec students, Andrea Menga and Giovanni De Carlo, planned a 273 km crossing by surfski canoe from Marsala to Tunis in September 2026, to raise funds for the next Safer prototypes headed to Uganda. Giovanni had just graduated with a thesis on Safer.',
    crossingLink: 'Read the full story →',
    whyTitle: 'Why BEAfrica',
    whyBody:
      'We saw how far an engineering thesis can go when it meets a real need, and how many people want to be part of it. So we asked ourselves why not build a structure that lets more students do the same, every year. That is BEAfrica.',
  },
  path: {
    title: 'One project, three ways in',
    intro:
      'Where we want to get is students leaving for a thesis or internship in Africa. Getting there takes knowledge, skills and people who care about international cooperation, so we are building those too, starting now. You can join at any point.',
  },
  learn: {
    status: 'Coming soon',
    title: 'Passion in Action with CUAMM',
    p1a: 'Doctors with Africa CUAMM has worked for health in Africa since 1950 and is active today in nine countries. ',
    p1link: "Correre con l'Africa",
    p1b: ' is its volunteering programme in international cooperation, open to everyone. It combines training on cooperation, led by people who work in the field, with hackathons and the organisation of a charity run.',
    p2: 'We are bringing it to the Politecnico as a Passion in Action course. Updates soon.',
    cta: 'Keep me posted →',
  },
  hackathon: {
    day: '14',
    month: 'Dec',
    title: 'CUAMM hackathon',
    body: "A day of teamwork on real needs from CUAMM's work in Africa, open to students of medicine, MedTech and engineering. Teams work in English.",
    meta: ['Monday 14 December', 'Humanitas University, Pieve Emanuele', '9:00–17:00', '50 places'],
    cta: 'Register →',
  },
  build: {
    status: 'In preparation',
    title: 'BEA projects on real clinical needs',
    p1: "Hands-on BEA projects that start from real clinical needs collected in the field, to design solutions suited to the places where they will be used. They will run like every other BEA project, open to bachelor's and master's students.",
    p2: "We are still working on them, so they are not open yet. Tell us you're in and you'll be the first to hear about the presentation.",
    cta: 'Count me in →',
  },
  go: {
    status: 'Our goal',
    title: 'Theses and internships in Africa',
    p1: 'Part of your thesis or internship in an African hospital or university, inside a project that started before you and goes on after you.',
    p2: 'We are working on it with the Politecnico and with organisations already active on site.',
    cta: "Tell us you'd like to go →",
  },
  banners: {
    notSureTitle: 'Not sure where you fit?',
    notSureBody: "Leave your interest anyway, we'll tell you when something opens up.",
    howTitle: 'How we work',
    howBody: 'BEAfrica is not volunteering. A few principles shape every project and every departure.',
    howCta: 'Read the principles →',
  },
  how: {
    back: '← BEAfrica',
    title: 'How we work',
    lead: "What BEAfrica is, and what it isn't. Four principles behind every project and every departure.",
    label: 'Principle',
    principles: [
      { title: 'Engineering work, not volunteering', body: 'Students go to work on a real engineering project, as part of their thesis or internship. They are followed by a supervisor at the Politecnico and one on site.' },
      { title: 'Prepared before leaving', body: 'Whoever leaves is first trained in international cooperation and in the context they will work in, the same way doctors are prepared before a mission.' },
      { title: 'Starting from a real need', body: 'Every project starts from a clinical need identified together with the people who work on site. The technology follows the need, never the other way round.' },
      { title: 'Built to last', body: "A few students leave every year on the same project, so the work goes on when a thesis ends and doesn't depend on a single round of funding." },
    ],
    bannerTitle: 'Sounds like your kind of project?',
    bannerBody: "Leave your interest, we'll keep you posted.",
  },
  formMsg: 'The Notion interest form will open here once its link is added.',
};

type Copy = typeof EN;

const IT: Copy = {
  nav: { story: 'La nostra storia', project: 'Il progetto', how: 'Come lavoriamo', interested: 'Mi interessa' },
  toggle: { lang: 'EN', langLabel: 'English version' },
  bar: { text: 'Hackathon CUAMM · lunedì 14 dicembre', cta: 'Iscriviti →' },
  hero: {
    back: '← Progetti BEA',
    kicker: 'Un progetto BEA',
    sub: 'Avviciniamo la cooperazione internazionale, a partire da Milano',
    lead1: 'Stiamo costruendo la strada perché gli studenti del Politecnico possano fare la tesi o il tirocinio in Africa,',
    lead2: 'con progetti concreti di cooperazione internazionale.',
  },
  invite: {
    title: 'Ti incuriosisce? Faccelo sapere',
    body: 'Non è una candidatura e non ti impegna a nulla, ma ti teniamo al corrente man mano che il progetto prende forma.',
    cta: 'Apri il form di interesse →',
  },
  steps: { learn: 'Imparare', build: 'Costruire', go: 'Partire', learnSub: 'Passion in Action ed eventi', buildSub: 'Progetti BEA', goSub: 'Tesi e tirocini in Africa' },
  story: {
    title: 'Tutto è iniziato da un ventilatore',
    saferTitle: 'Safer',
    saferBody:
      "Un progetto per portare un supporto respiratorio sicuro dove ossigeno ed elettricità scarseggiano, con un dispositivo che ricava l'ossigeno dall'aria. Lo guida il prof. Raffaele Dellacà al Politecnico di Milano, con il CUAMM come partner, e diversi studenti ci hanno lavorato nella loro tesi magistrale. I prototipi sono già stati provati da medici e infermieri in ospedali in Uganda.",
    saferLink: 'Scopri di più su Safer →',
    crossingTitle: 'Attraverso il Mediterraneo',
    crossingBody:
      "Safer ha anche fatto incontrare persone. A settembre 2026 due studenti MedTec, Andrea Menga e Giovanni De Carlo, hanno organizzato una traversata di 273 km in canoa surfski da Marsala a Tunisi, per raccogliere fondi per i prossimi prototipi di Safer destinati all'Uganda. Giovanni si era appena laureato con una tesi proprio su Safer.",
    crossingLink: 'Leggi la storia completa →',
    whyTitle: 'Perché BEAfrica',
    whyBody:
      'Abbiamo visto fin dove può arrivare una tesi di ingegneria quando incontra un bisogno reale, e quante persone vogliono farne parte. Così ci siamo chiesti perché non costruire una struttura che permetta a più studenti di fare lo stesso, ogni anno. Questo è BEAfrica.',
  },
  path: {
    title: 'Un progetto, tre modi per entrare',
    intro:
      'Il nostro obiettivo è che gli studenti partano per una tesi o un tirocinio in Africa. Per arrivarci servono conoscenze, competenze e persone che hanno a cuore la cooperazione internazionale, quindi costruiamo anche queste, a partire da ora. Puoi unirti in qualsiasi momento.',
  },
  learn: {
    status: 'In arrivo',
    title: 'Passion in Action con il CUAMM',
    p1a: "Medici con l'Africa CUAMM lavora per la salute in Africa dal 1950 ed è presente oggi in nove paesi. ",
    p1link: "Correre con l'Africa",
    p1b: " è il suo programma di volontariato sulla cooperazione internazionale, aperto a tutti. Unisce la formazione sulla cooperazione, tenuta da persone che lavorano sul campo, agli hackathon e all'organizzazione di una corsa solidale.",
    p2: 'Lo stiamo portando al Politecnico come corso Passion in Action. Aggiornamenti a breve.',
    cta: 'Restiamo in contatto →',
  },
  hackathon: {
    day: '14',
    month: 'dic',
    title: 'Hackathon CUAMM',
    body: "Una giornata di lavoro in team su bisogni reali dai progetti del CUAMM in Africa, aperta a studenti di medicina, MedTec e ingegneria. Si lavora in inglese.",
    meta: ['Lunedì 14 dicembre', 'Humanitas University, Pieve Emanuele', '9:00–17:00', '50 posti'],
    cta: 'Iscriviti →',
  },
  build: {
    status: 'In preparazione',
    title: 'Progetti BEA su bisogni clinici reali',
    p1: 'Progetti pratici in BEA che partono da bisogni clinici reali raccolti sul campo, per progettare soluzioni adatte ai luoghi in cui verranno usate. Funzioneranno come tutti gli altri progetti BEA, aperti a studenti di triennale e magistrale.',
    p2: 'Ci stiamo ancora lavorando, quindi non sono ancora aperti. Dicci che ci sei e sarai tra i primi a sapere della presentazione.',
    cta: 'Ci sono →',
  },
  go: {
    status: 'Il nostro obiettivo',
    title: 'Tesi e tirocini in Africa',
    p1: "Una parte della tua tesi o del tuo tirocinio in un ospedale o in un'università africana, dentro un progetto iniziato prima di te e che continuerà dopo di te.",
    p2: 'Ci stiamo lavorando con il Politecnico e con organizzazioni già attive sul posto.',
    cta: 'Dicci che vorresti partire →',
  },
  banners: {
    notSureTitle: 'Non sai da dove iniziare?',
    notSureBody: 'Lascia comunque il tuo interesse, ti diciamo noi quando si apre qualcosa.',
    howTitle: 'Come lavoriamo',
    howBody: 'BEAfrica non è volontariato. Alcuni principi guidano ogni progetto e ogni partenza.',
    howCta: 'Leggi i principi →',
  },
  how: {
    back: '← BEAfrica',
    title: 'Come lavoriamo',
    lead: "Cos'è BEAfrica, e cosa non è. Quattro principi dietro ogni progetto e ogni partenza.",
    label: 'Principio',
    principles: [
      { title: 'Lavoro di ingegneria, non volontariato', body: 'Chi parte lavora a un vero progetto di ingegneria, come parte della tesi o del tirocinio, seguito da un relatore al Politecnico e da un referente sul posto.' },
      { title: 'Preparati prima di partire', body: 'Chi parte viene prima formato sulla cooperazione internazionale e sul contesto in cui lavorerà, come succede ai medici prima di una missione.' },
      { title: 'Si parte da un bisogno reale', body: 'Ogni progetto nasce da un bisogno clinico individuato insieme a chi lavora sul posto. È la tecnologia a seguire il bisogno, mai il contrario.' },
      { title: 'Fatto per durare', body: 'Ogni anno alcuni studenti partono sullo stesso progetto, così il lavoro continua quando una tesi finisce e non dipende da un singolo finanziamento.' },
    ],
    bannerTitle: 'Ti sembra un progetto per te?',
    bannerBody: 'Lascia il tuo interesse, ti teniamo al corrente.',
  },
  formMsg: 'Qui si aprirà il form Notion, appena aggiungiamo il link.',
};

const COPY: Record<Lang, Copy> = { en: EN, it: IT };

/* Colours of the BEA site (dark only, like the rest of beapolimi.it). */
const THEME = {
  '--bg': 'transparent', '--ink': '#ffffff', '--muted': '#a3a8b8', '--soft': '#c9ccd6',
  '--line': 'rgba(255,255,255,.1)', '--line2': 'rgba(255,255,255,.3)', '--card': 'rgba(0,0,10,.55)',
  '--glass': 'rgba(255,255,255,.06)', '--violet': '#8c6eff', '--solid': '#ffffff', '--solid-ink': '#010017',
  '--grad-end': 'rgba(255,255,255,.3)', '--goal': 'rgba(140,110,255,.16)',
} as CSSProperties;

/* NeutralFace is the BEA display font, already loaded by the site. */
const display = 'font-[NeutralFace,Lexend,system-ui,sans-serif] font-light uppercase tracking-[0.02em]';
const label = 'text-xs uppercase tracking-[0.12em] text-(--muted)';
const btn =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-(--ink) px-[18px] text-[15px] text-(--ink) no-underline transition-colors hover:bg-(--glass) focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-(--violet)';
const btnSolid = `${btn} border-(--solid) bg-(--solid) font-semibold text-(--solid-ink) hover:bg-(--solid) hover:opacity-90`;
const card = 'rounded-xl border border-(--line) bg-(--card)';
const banner = 'flex flex-wrap items-center justify-center gap-x-7 gap-y-4 rounded-xl border border-(--line2) bg-(--glass) px-7 py-[26px] text-center max-sm:justify-start max-sm:text-left';
const readMore = 'mt-3 inline-block border-b border-(--line2) pb-0.5 text-sm text-(--ink) no-underline hover:border-(--ink)';

function InterestButton({ children, solid = false, msg, full = false }: { children: ReactNode; solid?: boolean; msg: string; full?: boolean }) {
  const [showMsg, setShowMsg] = useState(false);
  const cls = `${solid ? btnSolid : btn}${full ? ' w-full' : ''}`;
  if (CONFIG.interestForm) {
    return (
      <a className={cls} href={CONFIG.interestForm} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setShowMsg(true);
  };
  return (
    <span className="inline-flex flex-col items-start">
      <a className={cls} href="#interest" onClick={onClick}>
        {children}
      </a>
      {showMsg && <span className="mt-2 text-[13px] text-(--muted)">{msg}</span>}
    </span>
  );
}

function Status({ children }: { children: ReactNode }) {
  return <span className="self-start rounded-full border border-(--line2) px-3 py-[3px] text-xs uppercase tracking-[0.06em] text-(--soft)">{children}</span>;
}

export default function BEAfricaPage({ withBackground = false }: { withBackground?: boolean }) {
  const [lang, setLang] = useState<Lang>('en');
  const [view, setView] = useState<View>('home');
  const [hackOver, setHackOver] = useState(false);
  const t = COPY[lang];

  useEffect(() => {
    try {
      const l = localStorage.getItem('beafrica-lang');
      if (l === 'en' || l === 'it') setLang(l);
    } catch {}
    setHackOver(new Date() > new Date(`${CONFIG.hackathon.date}T23:59:59`));
  }, []);

  useEffect(() => {
    const sync = () => setView(window.location.hash === '#how-we-work' ? 'how' : 'home');
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (view === 'how') window.scrollTo({ top: 0 });
    else if (id) document.getElementById(id)?.scrollIntoView();
  }, [view]);

  const toggleLang = () => {
    const next: Lang = lang === 'en' ? 'it' : 'en';
    setLang(next);
    try { localStorage.setItem('beafrica-lang', next); } catch {}
  };

  const gradientTitle: CSSProperties = { backgroundImage: 'linear-gradient(101.92deg, var(--ink) 8%, var(--grad-end) 100%)' };

  return (
    <div lang={lang} style={THEME} className="relative scroll-smooth bg-(--bg) text-(--ink)">
      {withBackground && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          style={{ background: 'radial-gradient(45% 35% at 18% 20%, rgba(200,120,60,.10), transparent 70%), radial-gradient(60% 45% at 55% 55%, rgba(110,80,220,.20), transparent 70%)' }}
        />
      )}

      {!hackOver && (
        <div className="border-b border-(--line) bg-(--glass) px-4 py-[9px] text-center text-xs uppercase tracking-[0.1em] text-(--muted)">
          {t.bar.text} ·{' '}
          <a className="text-(--ink) no-underline" href={CONFIG.hackathon.register} target="_blank" rel="noopener noreferrer">
            {t.bar.cta}
          </a>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 py-4">
        <nav aria-label="BEAfrica" className="flex flex-wrap gap-x-[26px] gap-y-1 max-sm:hidden">
          <a className={`${display} py-2.5 text-sm text-(--soft) no-underline hover:text-(--ink)`} href="#story">{t.nav.story}</a>
          <a className={`${display} py-2.5 text-sm text-(--soft) no-underline hover:text-(--ink)`} href="#path">{t.nav.project}</a>
          <a className={`${display} py-2.5 text-sm text-(--soft) no-underline hover:text-(--ink)`} href="#how-we-work">{t.nav.how}</a>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.toggle.langLabel}
            className="inline-flex min-h-10 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-(--line2) bg-transparent px-3 text-xs uppercase tracking-[1.2px] text-(--ink) hover:bg-(--glass)"
          >
            {t.toggle.lang}
          </button>
          <a className={`${btn} min-h-10 text-xs uppercase tracking-[1.2px] max-sm:hidden`} href="#interest">{t.nav.interested}</a>
        </div>
      </div>

      {view === 'home' ? (
        <div>
          <section id="top" className="pt-[clamp(36px,6vw,80px)] pb-[clamp(40px,6vw,72px)] text-center">
            <a className={`${display} mb-7 inline-block text-[13px] text-(--soft) no-underline`} href={CONFIG.links.beaProjects}>{t.hero.back}</a>
            <p className={`${display} mb-2.5 text-[13px] tracking-[0.12em] text-(--muted)`}>{t.hero.kicker}</p>
            <h1 className={`${display} bg-clip-text text-[clamp(52px,10vw,104px)] leading-[1.15] text-transparent`} style={gradientTitle}>BEAfrica</h1>
            <p className={`${display} mx-auto mt-[18px] max-w-[760px] text-[clamp(17px,2vw,22px)] leading-[1.35]`}>{t.hero.sub}</p>
            <p className="mx-auto mt-4 max-w-[780px] text-[17px] text-(--muted)">
              {t.hero.lead1}
              <br className="max-lg:hidden" /> {t.hero.lead2}
            </p>

            <div id="interest" className="mx-auto mt-10 flex max-w-[880px] scroll-mt-24 flex-wrap items-center justify-between gap-x-8 gap-y-[18px] rounded-xl border border-(--line2) bg-(--glass) px-7 py-6 text-left max-sm:px-5">
              <div>
                <h2 className="text-xl font-semibold">{t.invite.title}</h2>
                <p className="mt-1.5 max-w-[470px] text-(--muted)">{t.invite.body}</p>
              </div>
              <InterestButton solid msg={t.formMsg}>{t.invite.cta}</InterestButton>
            </div>

            <nav aria-label="Steps" className="mt-7 grid gap-3.5 text-left md:grid-cols-3">
              {[
                { href: '#learn', n: '01', k: t.steps.learn, s: t.steps.learnSub },
                { href: '#build', n: '02', k: t.steps.build, s: t.steps.buildSub },
                { href: '#go', n: '03', k: t.steps.go, s: t.steps.goSub },
              ].map((s) => (
                <a key={s.href} href={s.href} className={`${card} flex min-h-[118px] flex-col justify-between gap-7 px-[18px] py-4 text-(--ink) no-underline transition-colors hover:border-(--line2) max-md:min-h-0 max-md:gap-2.5`}>
                  <span className={label}>{s.n} / {s.k}</span>
                  <b className="text-base font-medium">{s.s}</b>
                </a>
              ))}
            </nav>
          </section>

          <section id="story" className="grid scroll-mt-24 items-start gap-x-16 gap-y-7 py-[clamp(56px,8vw,110px)] lg:grid-cols-[1fr_1.35fr]">
            <div className="lg:sticky lg:top-28">
              <h2 className={`${display} text-[clamp(28px,3.6vw,44px)] leading-[1.15]`}>{t.story.title}</h2>
            </div>
            <div>
              {[
                { h: t.story.saferTitle, p: t.story.saferBody, link: { href: CONFIG.links.safer, text: t.story.saferLink } },
                { h: t.story.crossingTitle, p: t.story.crossingBody, link: { href: CONFIG.links.crossingStory, text: t.story.crossingLink } },
                { h: t.story.whyTitle, p: t.story.whyBody, link: null },
              ].map((r) => (
                <div key={r.h} className="border-b border-(--line) py-6 first:pt-0">
                  <h3 className="mb-2.5 font-[NeutralFace,Lexend,system-ui,sans-serif] text-[15px] uppercase tracking-[0.03em]">{r.h}</h3>
                  <p className="text-(--soft)">{r.p}</p>
                  {r.link && (
                    <a className={readMore} href={r.link.href} target="_blank" rel="noopener noreferrer">{r.link.text}</a>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section id="path" className="scroll-mt-24 pb-[clamp(56px,8vw,110px)]">
            <h2 className={`${display} text-[clamp(28px,3.6vw,44px)] leading-[1.15]`}>{t.path.title}</h2>
            <p className="mt-4 max-w-[720px] text-[17px] text-(--muted)">{t.path.intro}</p>

            <div className="mt-9 grid gap-3.5 md:grid-cols-3">
              <article id="learn" className={`${card} flex scroll-mt-24 flex-col gap-3.5 p-[22px]`}>
                <span className={label}>01 / {t.steps.learn}</span>
                <Status>{t.learn.status}</Status>
                <h3 className={`${display} text-[21px] leading-[1.2]`}>{t.learn.title}</h3>
                <p className="text-(--muted)">
                  {t.learn.p1a}
                  <a className="text-(--ink)" href={CONFIG.links.correreConLAfrica} target="_blank" rel="noopener noreferrer"><i>{t.learn.p1link}</i></a>
                  {t.learn.p1b}
                </p>
                <p className="text-(--muted)">{t.learn.p2}</p>
                {!hackOver && (
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3.5 rounded-[10px] border border-(--line) bg-(--glass) p-3.5">
                    <div className="w-[60px] rounded-lg border border-(--line2) py-1.5 text-center leading-[1.1]">
                      <b className="block font-[NeutralFace,Lexend,system-ui,sans-serif] text-[26px] font-light">{t.hackathon.day}</b>
                      <small className="text-[11px] uppercase tracking-[0.1em] text-(--muted)">{t.hackathon.month}</small>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h4 className="text-[15px] font-semibold">{t.hackathon.title}</h4>
                      <p className="text-sm text-(--muted)">{t.hackathon.body}</p>
                      <p className="text-[13px] text-(--soft)">{t.hackathon.meta.join(' · ')}</p>
                      <a className={`${btn} mt-1 min-h-10 self-start text-sm`} href={CONFIG.hackathon.register} target="_blank" rel="noopener noreferrer">{t.hackathon.cta}</a>
                    </div>
                  </div>
                )}
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2.5">
                  <InterestButton msg={t.formMsg}>{t.learn.cta}</InterestButton>
                </div>
              </article>

              <article id="build" className={`${card} flex scroll-mt-24 flex-col gap-3.5 p-[22px]`}>
                <span className={label}>02 / {t.steps.build}</span>
                <Status>{t.build.status}</Status>
                <h3 className={`${display} text-[21px] leading-[1.2]`}>{t.build.title}</h3>
                <p className="text-(--muted)">{t.build.p1}</p>
                <p className="text-(--muted)">{t.build.p2}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2.5">
                  <InterestButton msg={t.formMsg}>{t.build.cta}</InterestButton>
                </div>
              </article>

              <article id="go" className="flex scroll-mt-24 flex-col gap-3.5 rounded-xl border border-(--violet) p-[22px]" style={{ backgroundImage: 'linear-gradient(180deg, var(--goal), var(--card))' }}>
                <span className={label}>03 / {t.steps.go}</span>
                <Status>{t.go.status}</Status>
                <h3 className={`${display} text-[21px] leading-[1.2]`}>{t.go.title}</h3>
                <p className="text-(--muted)">{t.go.p1}</p>
                <p className="text-(--muted)">{t.go.p2}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2.5">
                  <InterestButton solid msg={t.formMsg}>{t.go.cta}</InterestButton>
                </div>
              </article>
            </div>
          </section>

          <section className="flex flex-col gap-3.5 pb-[clamp(56px,8vw,110px)]">
            <div className={banner}>
              <div>
                <h2 className="text-lg font-semibold">{t.banners.notSureTitle}</h2>
                <p className="text-[15px] text-(--muted)">{t.banners.notSureBody}</p>
              </div>
              <InterestButton msg={t.formMsg}>{t.invite.cta}</InterestButton>
            </div>
            <div className={banner}>
              <div>
                <h2 className="text-lg font-semibold">{t.banners.howTitle}</h2>
                <p className="text-[15px] text-(--muted)">{t.banners.howBody}</p>
              </div>
              <a className={btn} href="#how-we-work">{t.banners.howCta}</a>
            </div>
          </section>
        </div>
      ) : (
        <div>
          <section className="pt-[clamp(36px,6vw,80px)] pb-[clamp(40px,6vw,72px)] text-center">
            <a className={`${display} mb-7 inline-block text-[13px] text-(--soft) no-underline`} href="#top">{t.how.back}</a>
            <h1 className={`${display} bg-clip-text text-[clamp(40px,7vw,80px)] leading-[1.15] text-transparent`} style={gradientTitle}>{t.how.title}</h1>
            <p className="mx-auto mt-4 max-w-[780px] text-[17px] text-(--muted)">{t.how.lead}</p>
          </section>
          <section className="pb-[clamp(56px,8vw,110px)]">
            <div className="grid gap-3.5 md:grid-cols-2">
              {t.how.principles.map((p, i) => (
                <article key={p.title} className={`${card} flex min-h-[250px] flex-col gap-3 p-7 max-md:min-h-0`}>
                  <span className={label}>0{i + 1} / {t.how.label}</span>
                  <h3 className={`${display} text-[clamp(20px,2.2vw,26px)] leading-[1.2]`}>{p.title}</h3>
                  <p className="text-(--muted)">{p.body}</p>
                </article>
              ))}
            </div>
            <div className={`${banner} mt-7`}>
              <div>
                <h2 className="text-lg font-semibold">{t.how.bannerTitle}</h2>
                <p className="text-[15px] text-(--muted)">{t.how.bannerBody}</p>
              </div>
              <InterestButton solid msg={t.formMsg}>{t.invite.cta}</InterestButton>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
