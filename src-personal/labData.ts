// Werkzeuge / What I build: own builds, framed for a Mittelstand buyer. Facts and file:line sources:
// my-cv-tailor/data/positioning/2026-11-29-treppmann-de-lab-content.md. Claims: brand/CLAIMS.md #30-#32, #34.
// Collage objects are generated illustrations (brand/tools/gen-object.sh), not documentation.
type LabEntry = {
  kicker: string;
  title: string;
  problem: string;
  built: string;
  flow: string[];
  proof: string;
  proofSource: string;
  image: string;
  shape: 'circle' | 'arch' | 'square';
  question: string;
  cta: string;
};

type LabContent = { nav: string; label: string; title: string; intro: string; entries: LabEntry[] };

export const labContent: Record<'de' | 'en', LabContent> = {
  de: {
    nav: 'Werkzeuge',
    label: 'Was ich baue',
    title: 'Weniger Handarbeit. Weniger Risiko.',
    intro: 'Zwei Werkzeuge, die ich gebaut habe. Beide lösen Probleme, die fast jedes Unternehmen kennt.',
    entries: [
      {
        kicker: 'Weniger Handarbeit',
        title: 'Firmenwissen, das sich selbst erschließt',
        problem: 'Handbücher, Service-Tickets, Projektakten, Videos: Das Wissen ist da, aber niemand findet es. Es aufzubereiten ist Handarbeit, also passiert es nicht.',
        built: 'Für eine KI-Studienbibel-App für Bibel TV habe ich einen Ablauf gebaut, der jedes neue Video ohne Zutun aufbereitet und im Chat der App auffindbar macht. Der Text jedes Ausschnitts stammt aus dem Material, nicht aus der Fantasie des Modells.',
        flow: ['Video', 'Transkript', 'Ausschnitte', 'App-Chat'],
        proof: '3.504 Videos, 11.405 auffindbare Ausschnitte, kein Handgriff pro neuem Video',
        proofSource: 'Stand 9. Oktober 2026 · App nicht veröffentlicht',
        image: 'lab-cardfile',
        shape: 'arch',
        question: 'Wo liegt bei Ihnen Wissen brach?',
        cta: 'Darüber sprechen',
      },
      {
        kicker: 'Weniger Risiko',
        title: 'KI-Antworten erst automatisieren, wenn sie sich bewährt haben',
        problem: 'Ein Kunde fragt nach einem Preis und erhält die Antwort 641.000 € statt rund 245 €. Geschrieben hat sie ein Mensch, auf Basis fehlerhafter Preisdaten: eingescannte Listen, Dubletten, veraltete Stände. Aus schlechten Daten werden falsche Antworten, und eine KI, die die Preislisten liest, macht daraus noch keine richtigen.',
        built: 'Dafür habe ich einen Ablauf entwickelt, in dem sich die KI erst bewähren muss. Sie schreibt einen Entwurf und nennt ihre Quellen, ein Mensch gibt ihn frei. Jede Korrektur wird zum Testfall. Erst wenn Antworten auf einen Anfragetyp dreimal hintereinander unverändert freigegeben wurden, verschickt das System sie automatisch. Die Automatik lässt sich jederzeit abschalten. Die Regeln legt Ihr Unternehmen fest.',
        flow: ['KI-Entwurf mit Quellen', 'Freigabe durch einen Menschen', 'Korrektur als Testfall', 'Automatisch nach drei Freigaben'],
        proof: 'Zweites Beispiel: Bei Reisetipps aus Reddit-Beiträgen stieg der Anteil der Tipps mit belegter Quelle durch eine eingebaute Selbstprüfung von 75 auf 90 %',
        proofSource: 'Kundenservice: FDE School, November 2026 (nach einem realen Fall) · Reisetipps: Hackathon AI Innovate, Berlin, Dezember 2026',
        image: 'lab-sieve',
        shape: 'circle',
        question: 'Welche Antworten würden Sie schon heute automatisieren, wenn Sie sicher wären, dass sie stimmen?',
        cta: 'Darüber sprechen',
      },
    ],
  },
  en: {
    nav: 'Tools',
    label: 'What I build',
    title: 'Less manual work. Less risk.',
    intro: 'Two tools I built. Both solve problems almost every company knows.',
    entries: [
      {
        kicker: 'Less manual work',
        title: 'Company knowledge that indexes itself',
        problem: 'Manuals, service tickets, project files, videos: the knowledge is there, but nobody can find it. Preparing it is manual work, so it never happens.',
        built: "For an AI Bible study app for Bibel TV I built a workflow that processes every new video without anyone starting it and makes it findable in the app's chat. The text of every clip comes from the material, not from the model's imagination.",
        flow: ['Video', 'Transcript', 'Clips', 'App chat'],
        proof: '3,504 videos, 11,405 findable clips, no manual step per new video',
        proofSource: 'as of October 9, 2026 · app not released',
        image: 'lab-cardfile',
        shape: 'arch',
        question: 'Where is knowledge sitting unused in your company?',
        cta: "Let's talk",
      },
      {
        kicker: 'Less risk',
        title: 'Automate AI answers once they have proven themselves',
        problem: 'A customer asks for a price and is quoted €641,000 instead of about €245. A person wrote that reply, working from unusable price data: scans, duplicates, outdated lists. Messy data leads to messy results, and an AI that reads the PDFs is no guarantee of a correct answer.',
        built: 'I built a workflow in which automation has to earn its place. The AI shows its draft and its sources, and a person releases it. Every correction becomes a test case. Only once replies to a type of request have been released unchanged three times in a row does the system send them automatically. You can switch that off at any time, and your company sets the rules.',
        flow: ['AI draft with sources', 'A person releases it', 'Correction saved as a test', 'Sent automatically after three releases'],
        proof: 'A second example: for travel tips pulled from Reddit, a built-in self-check raised the share backed by their source from 75% to 90%',
        proofSource: 'customer service: FDE School, November 2026 (modelled on a real case) · travel tips: AI Innovate hackathon, Berlin, December 2026',
        image: 'lab-sieve',
        shape: 'circle',
        question: 'Which answers would you automate today if you knew they were right?',
        cta: "Let's talk",
      },
    ],
  },
};
