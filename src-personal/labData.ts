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
        problem: 'Ein Szenario aus dem Kundenservice, entwickelt für das Trainingswochenende FDE School und einem realen Fall nachempfunden: Eine Antwort nennt einem Kunden einen Preis von 641.000 € statt rund 245 €. Geschrieben hat sie ein Mensch. Er stützte sich auf fehlerhafte Preisdaten (eingescannte Listen, Dubletten, veraltete Stände). Aus schlechten Daten werden falsche Antworten. Dass eine KI die Preislisten liest, garantiert noch keine richtige Antwort.',
        built: 'Im Training haben wir zu zweit einen Ablauf entwickelt, in dem die KI sich bewähren muss, bevor sie selbst antwortet. Die KI schreibt einen Entwurf und nennt ihre Quellen, ein Mensch gibt ihn frei. Jede Korrektur wird als Testfall gespeichert und künftig mitgeprüft. Erst wenn Antworten auf einen Anfragetyp dreimal hintereinander unverändert freigegeben wurden, verschickt das System solche Antworten automatisch. Die Automatik lässt sich jederzeit abschalten, die Regeln legt das Unternehmen fest.',
        flow: ['KI-Entwurf mit Quellen', 'Freigabe durch einen Menschen', 'Korrektur als Testfall', 'Automatischer Versand nach drei Freigaben'],
        proof: 'Reisetipps aus Reddit-Beiträgen: Mit einer eingebauten Selbstprüfung stieg der Anteil der Tipps, die ihre Quelle belegt, von 75 auf 90 %',
        proofSource: 'Kundenservice-Szenario: FDE School, November 2026 · Reisetipps: Hackathon AI Innovate, Berlin, Dezember 2026',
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
        problem: 'In a customer service scenario written for the FDE School training weekend and modelled on a real case, a reply to a customer quotes €641,000 instead of about €245. A person wrote it, working from unusable price data: scans, duplicates, outdated lists. Messy data leads to messy results, and an AI that reads the PDFs is no guarantee of a correct answer.',
        built: 'With a teammate I built a workflow in which automation has to earn its place. The AI shows its draft and its sources, and a person releases it. Every correction is saved as a test case and checked from then on. Only once replies to a type of request have been released unchanged three times in a row does the system send them automatically. You can switch that off at any time, and your company sets the rules.',
        flow: ['AI draft with sources', 'A person releases it', 'Correction saved as a test', 'Sent automatically after three releases'],
        proof: 'Travel tips pulled from Reddit: with a built-in self-check, the share of tips backed by their source rose from 75% to 90%',
        proofSource: 'customer service scenario: FDE School, November 2026 · travel tips: AI Innovate hackathon, Berlin, December 2026',
        image: 'lab-sieve',
        shape: 'circle',
        question: 'Which answers would you automate today if you knew they were right?',
        cta: "Let's talk",
      },
    ],
  },
};
