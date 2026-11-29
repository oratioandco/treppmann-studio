// Labor / Lab: own builds, framed as business value. Facts and file:line sources:
// my-cv-tailor/data/positioning/2026-11-29-treppmann-de-lab-content.md. Claims registered in brand/CLAIMS.md #25–#30.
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
  link?: { href: string; label: string };
};

type LabContent = { nav: string; label: string; title: string; intro: string; entries: LabEntry[] };

export const labContent: Record<'de' | 'en', LabContent> = {
  de: {
    nav: 'Labor',
    label: 'Labor',
    title: 'Weniger Risiko. Weniger Handarbeit. Schneller am Markt.',
    intro: 'Drei Dinge, die ich selbst gebaut habe, und was sie einem Unternehmen bringen.',
    entries: [
      {
        kicker: 'Weniger Risiko',
        title: 'Schnell bauen, ohne Qualitätsrisiko',
        problem: 'KI schreibt Code in Minuten. Aber wer prüft, ob er stimmt?',
        built: 'Für die neuen Bibel-TV-Apps habe ich eine automatische Qualitätskontrolle gebaut, die bei jeder Änderung mitläuft.',
        flow: ['Änderung', 'Test, rund 2 Min.', 'Fehler gestoppt'],
        proof: '18 echte Fehler gestoppt, bevor sie in die App kamen',
        proofSource: 'Auswertung von 100 Läufen · Apps in interner Prüfung',
        image: 'lab-sieve',
        shape: 'circle',
      },
      {
        kicker: 'Weniger Handarbeit',
        title: 'Ein Archiv, das sich selbst erschließt',
        problem: 'Jahre an Videos, Dokumenten und Protokollen, die niemand findet.',
        built: 'Für eine KI-Studienbibel-App für Bibel TV habe ich einen Ablauf gebaut, der jedes neue Video ohne Zutun aufbereitet.',
        flow: ['Video', 'Transkript', 'Ausschnitte', 'App-Chat'],
        proof: '3.504 Videos, 11.405 auffindbare Ausschnitte',
        proofSource: 'Stand 9. Oktober 2026 · App nicht veröffentlicht',
        image: 'lab-cardfile',
        shape: 'arch',
      },
      {
        kicker: 'Schneller am Markt',
        title: 'Ideen testen, bevor Budget fließt',
        problem: 'Bis eine Idee vor echten Nutzern steht, vergehen oft Monate: Konzept, Agentur, Budgetrunde.',
        built: 'Selah, eine Mac-App für kurze Übergänge zwischen Terminen, habe ich selbst entworfen, mit KI-Agenten gebaut und veröffentlicht.',
        flow: ['Idee', 'Entwurf', 'App', 'Mac App Store'],
        proof: 'Eine Person, von der Idee bis in den App Store',
        proofSource: 'Live im Mac App Store',
        image: 'lab-seedling',
        shape: 'square',
        link: { href: 'https://apps.apple.com/app/selah-mindful-transitions/id6748382447?mt=12', label: 'Selah ansehen' },
      },
    ],
  },
  en: {
    nav: 'Lab',
    label: 'Lab',
    title: 'Less risk. Less manual work. Faster to market.',
    intro: 'Three things I built myself, and what they get a company.',
    entries: [
      {
        kicker: 'Less risk',
        title: 'Build fast without the quality risk',
        problem: 'AI writes code in minutes. But who checks that it is right?',
        built: "For Bibel TV's new apps I built an automated quality gate that runs on every change.",
        flow: ['Change', 'Test, about 2 min', 'Defects stopped'],
        proof: '18 real defects stopped before they reached the app',
        proofSource: 'review of 100 runs · apps in internal review',
        image: 'lab-sieve',
        shape: 'circle',
      },
      {
        kicker: 'Less manual work',
        title: 'An archive that indexes itself',
        problem: 'Years of videos, documents and minutes nobody can find.',
        built: 'For an AI Bible study app for Bibel TV I built a workflow that processes every new video without anyone starting it.',
        flow: ['Video', 'Transcript', 'Clips', 'App chat'],
        proof: '3,504 videos, 11,405 findable clips',
        proofSource: 'as of October 9, 2026 · app not released',
        image: 'lab-cardfile',
        shape: 'arch',
      },
      {
        kicker: 'Faster to market',
        title: 'Test ideas before the budget flows',
        problem: 'It often takes months before an idea is in front of real users: concept, agency, budget round.',
        built: 'Selah, a Mac app for short transitions between meetings: I designed it, built it with AI agents and released it myself.',
        flow: ['Idea', 'Design', 'App', 'Mac App Store'],
        proof: 'One person, from idea to the App Store',
        proofSource: 'live on the Mac App Store',
        image: 'lab-seedling',
        shape: 'square',
        link: { href: 'https://apps.apple.com/app/selah-mindful-transitions/id6748382447?mt=12', label: 'View Selah' },
      },
    ],
  },
};
