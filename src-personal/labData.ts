// Labor / Lab: own builds, framed as business value. Facts and file:line sources:
// my-cv-tailor/data/positioning/2026-11-29-treppmann-de-lab-content.md. Claims registered in brand/CLAIMS.md #25–#30.
type LabEntry = {
  kicker: string;
  title: string;
  problem: string;
  solution: string;
  value: string;
  tags: string[];
  status: string;
  link?: { href: string; label: string };
};

type LabContent = {
  nav: string;
  label: string;
  title: string;
  intro: string;
  headings: { problem: string; solution: string; value: string };
  stats: { value: string; label: string; source: string }[];
  entries: LabEntry[];
};

export const labContent: Record<'de' | 'en', LabContent> = {
  de: {
    nav: 'Labor',
    label: 'Labor',
    title: 'Weniger Risiko. Weniger Handarbeit. Schneller am Markt.',
    intro: 'Drei Dinge, die ich gebaut habe. Jedes löst ein Problem, das fast jedes Unternehmen kennt, und jedes zeigt, was KI im Betrieb bringen kann, wenn man sie richtig einsetzt.',
    headings: { problem: 'Das Problem', solution: 'Die Lösung', value: 'Was es dem Unternehmen bringt' },
    stats: [
      { value: '18', label: 'echte Fehler gestoppt, bevor sie in die App kamen', source: 'eigene Auswertung von 100 Prüfläufen' },
      { value: '2.195', label: 'automatische Prüfungen bei jeder Änderung', source: 'neue Bibel-TV-Apps' },
      { value: '11.405', label: 'Videoausschnitte ohne Handarbeit erschlossen', source: 'aus 3.504 Videos, Stand 9. Oktober 2026' },
    ],
    entries: [
      {
        kicker: 'Weniger Risiko',
        title: 'KI-Code, dem man vertrauen kann',
        problem: 'KI schreibt Code in Minuten. Aber wer prüft, ob er stimmt? Ohne Prüfung wird schnelle Entwicklung zum Risiko für Kunden und Marke.',
        solution: 'Für die neuen iOS- und Android-Apps von Bibel TV habe ich eine automatische Qualitätsprüfung gebaut: Bei jeder Änderung laufen 2.195 Tests, bis hin zu Abläufen, die wie ein Mensch durch die App tippen.',
        value: 'In 100 ausgewerteten Prüfläufen hat sie 18 echte Fehler gestoppt, bevor sie in die App kamen. Sie dauert rund zwei Minuten, läuft also bei jeder Änderung mit. So kann ein kleines Team mit KI schnell bauen, ohne die Qualität dem Zufall zu überlassen.',
        tags: ['Qualitätssicherung', 'KI-Entwicklung', 'iOS', 'Android'],
        status: 'Intern · Apps in interner Prüfung',
      },
      {
        kicker: 'Weniger Handarbeit',
        title: 'Ein Archiv, das von selbst Wert erzeugt',
        problem: 'Viele Unternehmen sitzen auf Jahren an Inhalten: Videos, Dokumente, Protokolle. Sie zu erschließen ist Handarbeit, also passiert es nicht, und das Wissen bleibt liegen.',
        solution: 'Für eine KI-Studienbibel-App für Bibel TV habe ich einen automatischen Ablauf in n8n gebaut: Er macht aus jedem Video ein Transkript mit Zeitmarken und daraus Ausschnitte zu Themen und Stellen, die der Chat der App nutzen kann. Neue Videos laufen ohne Zutun durch.',
        value: 'Aus 3.504 Videos wurden 11.405 auffindbare Ausschnitte (Stand 9. Oktober 2026). Der Text kommt aus dem Transkript, nicht aus der Fantasie des Modells, und die Kosten jedes Laufs werden mitgeschrieben. Ein Archiv wird so zu Produktinhalt, ohne dass jemand es pflegen muss.',
        tags: ['Automatisierung', 'n8n', 'Wissenserschließung', 'Kostenkontrolle'],
        status: 'Intern · App nicht veröffentlicht',
      },
      {
        kicker: 'Schneller am Markt',
        title: 'Von der Idee bis in den App Store',
        problem: 'Neue Produktideen sterben oft in der Warteschlange: Konzept, Agentur, Budgetrunde. Bis etwas Echtes vor Nutzern steht, vergehen Monate.',
        solution: 'Selah – Mindful Transitions ist eine Mac-App für kurze Übergänge zwischen Terminen. Ich habe sie entworfen und mit KI-Agenten gebaut, von der Gestaltung über die Entwicklung bis zum Store-Auftritt.',
        value: 'Eine Person hat eine Idee bis in den Mac App Store gebracht. Für Unternehmen heißt das: Ideen lassen sich mit echten Nutzern testen, bevor ein großes Budget fließt.',
        tags: ['Produktentwicklung', 'macOS', 'App Store'],
        status: 'Live',
        link: { href: 'https://apps.apple.com/app/selah-mindful-transitions/id6748382447?mt=12', label: 'Im Mac App Store ansehen' },
      },
    ],
  },
  en: {
    nav: 'Lab',
    label: 'Lab',
    title: 'Less risk. Less manual work. Faster to market.',
    intro: 'Three things I built. Each solves a problem almost every company knows, and each shows what AI can do in day-to-day operations when it is put to work properly.',
    headings: { problem: 'The problem', solution: 'The solution', value: 'What it gets the company' },
    stats: [
      { value: '18', label: 'real defects stopped before they reached the app', source: 'own review of 100 CI runs' },
      { value: '2,195', label: 'automated checks on every change', source: "Bibel TV's new apps" },
      { value: '11,405', label: 'video clips indexed without manual work', source: 'from 3,504 videos, as of October 9, 2026' },
    ],
    entries: [
      {
        kicker: 'Less risk',
        title: 'AI-written code you can trust',
        problem: 'AI writes code in minutes. But who checks that it is right? Without checks, fast development becomes a risk to customers and the brand.',
        solution: "For Bibel TV's new iOS and Android apps I built an automated quality gate: every change runs 2,195 tests, up to device flows that tap through the app like a person would.",
        value: 'In 100 reviewed CI runs it stopped 18 real defects before they reached the app. It takes about two minutes, so it runs on every change. A small team can build fast with AI without leaving quality to chance.',
        tags: ['Quality assurance', 'AI development', 'iOS', 'Android'],
        status: 'Internal · apps in internal review',
      },
      {
        kicker: 'Less manual work',
        title: 'An archive that creates value on its own',
        problem: 'Many companies sit on years of content: videos, documents, minutes. Indexing it is manual work, so it never happens, and the knowledge stays buried.',
        solution: "For an AI Bible study app for Bibel TV I built an automated n8n workflow: it turns every video into a timestamped transcript, and that into clips by topic and passage the app's chat can use. New videos go through without anyone starting it.",
        value: "3,504 videos became 11,405 findable clips (as of October 9, 2026). The text comes from the transcript, not from the model's imagination, and the cost of every run is logged. An archive becomes product content without anyone having to maintain it.",
        tags: ['Automation', 'n8n', 'Knowledge indexing', 'Cost control'],
        status: 'Internal · app not released',
      },
      {
        kicker: 'Faster to market',
        title: 'From idea to the App Store',
        problem: 'New product ideas often die in the queue: concept, agency, budget round. Months pass before anything real is in front of users.',
        solution: 'Selah – Mindful Transitions is a Mac app for short transitions between meetings. I designed it and built it with AI agents, from design and development to the store listing.',
        value: 'One person took an idea all the way to the Mac App Store. For companies that means ideas can be tested with real users before a big budget is committed.',
        tags: ['Product development', 'macOS', 'App Store'],
        status: 'Live',
        link: { href: 'https://apps.apple.com/app/selah-mindful-transitions/id6748382447?mt=12', label: 'View on the Mac App Store' },
      },
    ],
  },
};
