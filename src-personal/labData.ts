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
        title: 'KI-Ergebnisse prüfen, bevor sie rausgehen',
        problem: 'KI schreibt Texte, Angebote und Code in Minuten. Das Risiko: Fehler gehen genauso schnell raus, zu Kunden und in Produkte.',
        built: 'Für die neuen Apps von Bibel TV, die mit KI entwickelt werden, habe ich eine automatische Kontrolle gebaut: Jede Änderung wird in rund zwei Minuten getestet, bevor sie weitergeht. Dasselbe Prinzip gilt für jeden KI-Einsatz: erst prüfen, dann raus.',
        flow: ['KI-Ergebnis', 'Automatische Kontrolle', 'Nur Geprüftes geht weiter'],
        proof: '18 echte Fehler gestoppt, bevor sie in die App kamen',
        proofSource: 'Auswertung von 100 Läufen · Apps in interner Prüfung',
        image: 'lab-sieve',
        shape: 'circle',
        question: 'Wie sichern Sie heute ab, was KI für Sie erstellt?',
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
        title: 'Check AI output before it goes out',
        problem: 'AI writes texts, offers and code in minutes. The risk: mistakes go out just as fast, to customers and into products.',
        built: "For Bibel TV's new apps, which are developed with AI, I built an automated check: every change is tested in about two minutes before it moves on. The same principle applies to any use of AI: check first, then release.",
        flow: ['AI output', 'Automated check', 'Only checked work moves on'],
        proof: '18 real defects stopped before they reached the app',
        proofSource: 'review of 100 runs · apps in internal review',
        image: 'lab-sieve',
        shape: 'circle',
        question: 'How do you check what AI produces for you today?',
        cta: "Let's talk",
      },
    ],
  },
};
