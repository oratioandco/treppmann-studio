// Labor / Lab: tools Tobias built and runs himself. Content source, with file:line for every claim:
// my-cv-tailor/data/positioning/2026-11-29-treppmann-de-lab-content.md. Claims registered in brand/CLAIMS.md #25–#31.
type LabEntry = {
  title: string;
  subtitle: string;
  does: string;
  worked: string;
  change?: string;
  tags: string[];
  status: string;
  link?: { href: string; label: string };
};

type LabContent = {
  nav: string;
  label: string;
  title: string;
  intro: string;
  headings: { does: string; worked: string; change: string };
  stats: { value: string; label: string; source: string }[];
  entries: LabEntry[];
};

export const labContent: Record<'de' | 'en', LabContent> = {
  de: {
    nav: 'Labor',
    label: 'Labor',
    title: 'Selbst gebaut, mit KI',
    intro: 'Hier stehen Werkzeuge, die ich selbst gebaut habe, mit KI und für echte Arbeit. Zu jedem steht, was es tut, was funktioniert hat und was ich heute anders machen würde.',
    headings: { does: 'Was es tut', worked: 'Was funktioniert hat', change: 'Was ich ändern würde' },
    stats: [
      { value: '2.195', label: 'automatische Tests bei jeder App-Änderung', source: 'Bibel-TV-Apps, eigene Auswertung' },
      { value: '18', label: 'echte Fehler aufgehalten, in 100 Prüfläufen', source: 'eigene Auswertung von 100 Prüfläufen' },
      { value: '11.405', label: 'Videoausschnitte automatisch erzeugt', source: 'Stand 9. Oktober 2026' },
    ],
    entries: [
      {
        title: 'Die KI schreibt den Code. Die Tests entscheiden.',
        subtitle: 'Eine automatische Qualitätsprüfung für die neuen iOS- und Android-Apps von Bibel TV',
        does: 'Bei jeder Änderung an den Apps laufen automatisch 2.195 Tests: Einzeltests, Prüfungen gegen aufgezeichnete Antworten der angebundenen Schnittstellen und Bildschirmvergleiche. Dazu kommen Abläufe, die auf dem simulierten Gerät durch die App tippen wie ein Mensch, auf Android und iOS mit derselben Beschreibung. Gebaut habe ich die Prüfung selbst, mit KI-Programmierwerkzeugen.',
        worked: 'Ich habe 100 Prüfläufe ausgewertet: Die Prüfungen haben 18 echte Fehler aufgehalten. Zur Gegenprobe habe ich sechs Arten von Fehlern absichtlich eingebaut; auf Android hat jede die Prüfung rot gemacht. Und sie ist schnell genug für jeden Tag: rund zwei Minuten auf Android, rund 75 Sekunden auf iOS.',
        change: 'Früher eine Vorher-Messung anlegen. Ob es weniger Fehler im Betrieb gibt oder schnellere Veröffentlichungen, kann ich ohne Vergleich nicht sagen.',
        tags: ['KI-Coding-Agenten', 'Testautomatisierung', 'CI', 'iOS', 'Android'],
        status: 'Intern · Apps in interner Prüfung',
      },
      {
        title: 'Ein Videoarchiv, das sich selbst erschließt',
        subtitle: 'Eine n8n-Pipeline, die Predigtvideos in durchsuchbare, verlinkte Ausschnitte zerlegt, für eine KI-Studienbibel-App für Bibel TV',
        does: 'Die Pipeline holt ein Video, erstellt ein Transkript und speichert es mit Zeitmarken in der Datenbank. Daraus leitet sie Ausschnitte zu Bibelstellen, Kapiteln und Themen ab und stellt sie dem Chat der App zur Verfügung. Neue Videos laufen ohne Zutun durch: nachts der Import, alle 15 Minuten die Auswertung. Die Abläufe in n8n habe ich mit KI-Agenten erzeugt und dann im Betrieb getestet und verbessert.',
        worked: 'Eine zerbrechliche Altkette aus HTML-Formatierung, Dateikopien und Tabellenpflege habe ich aus dem kritischen Pfad genommen; das Transkript geht direkt in die Datenbank. Den Text eines Ausschnitts erzeugt die Pipeline aus den gespeicherten Transkript-Abschnitten, statt ihn vom Modell schreiben zu lassen. Modellnutzung und geschätzte Kosten werden bei jeder Auswertung mitgeschrieben. Stand 9. Oktober 2026: 11.405 Ausschnitte aus 3.504 Videos.',
        change: 'Früher vom Video selbst ausgehen statt nur vom Transkript. Die zweite Version, die das Video analysiert, findet einen sinnvolleren Startpunkt für einen Ausschnitt; sie ist noch in Arbeit.',
        tags: ['n8n', 'Postgres', 'Whisper', 'Embeddings', 'KI-Agenten'],
        status: 'Intern · App nicht veröffentlicht',
      },
      {
        title: 'Von der Idee bis in den App Store, mit KI gebaut',
        subtitle: 'Selah – Mindful Transitions, eine Mac-App für kurze Übergänge zwischen Terminen',
        does: 'Selah führt in 60 bis 90 Sekunden durch einen strukturierten Übergang zwischen zwei Meetings, damit Sie im nächsten Gespräch ankommen, statt das letzte mitzunehmen. Ich habe die App entworfen und mit KI-Agenten gebaut, einschließlich eigener Änderungen am Code, die bis in die veröffentlichte Version gingen.',
        worked: 'Die App ist im Mac App Store erhältlich. Die ganze Kette lag bei mir: Gestaltung, Entwicklung, App-Icon, Store-Bilder und Markteinführung.',
        tags: ['macOS', 'KI-Agenten', 'App Store'],
        status: 'Live',
        link: { href: 'https://apps.apple.com/app/selah-mindful-transitions/id6748382447?mt=12', label: 'Im Mac App Store ansehen' },
      },
    ],
  },
  en: {
    nav: 'Lab',
    label: 'Lab',
    title: 'Built by me, with AI',
    intro: "These are tools I built myself, with AI and for real work. Each one says what it does, what worked and what I'd do differently today.",
    headings: { does: 'What it does', worked: 'What worked', change: "What I'd change" },
    stats: [
      { value: '2,195', label: 'automated tests on every app change', source: 'Bibel TV apps, own review' },
      { value: '18', label: 'real defects stopped, in 100 CI runs', source: 'own review of 100 CI runs' },
      { value: '11,405', label: 'video clips generated automatically', source: 'as of October 9, 2026' },
    ],
    entries: [
      {
        title: 'The AI writes the code. The tests decide.',
        subtitle: "An automated quality gate for Bibel TV's new iOS and Android apps",
        does: 'Every change to the apps automatically runs 2,195 tests: unit tests, contract tests against recorded responses from the connected APIs, and snapshot tests. On top of that, device flows tap through the app on the emulator and simulator like a person would, with the same script on Android and iOS. I built the gate myself, with AI coding agents.',
        worked: 'I reviewed 100 CI runs: the gates stopped 18 real defects. As a cross-check I planted six fault types on purpose; on Android each one turned the gate red. And it is fast enough for daily use: about two minutes on Android, about 75 seconds on iOS.',
        change: "Set up a before-measurement earlier. Without a baseline I can't say whether there are fewer production defects or faster releases.",
        tags: ['AI coding agents', 'Test automation', 'CI', 'iOS', 'Android'],
        status: 'Internal · apps in internal review',
      },
      {
        title: 'A video archive that indexes itself',
        subtitle: 'An n8n pipeline that turns sermon videos into searchable, linked clips, for an AI Bible study app for Bibel TV',
        does: "The pipeline fetches a video, creates a transcript and stores it with timestamps in the database. From that it derives clips tied to Bible passages, chapters and topics, and makes them available to the app's chat. New videos go through without anyone starting it: a nightly import, and processing every 15 minutes. I generated the n8n workflows with AI agents, then live-tested and iterated them.",
        worked: "I took a fragile legacy chain of HTML formatting, file copies and spreadsheet tracking out of the critical path; the transcript goes straight to the database. The pipeline builds each clip's text from the stored transcript segments instead of asking the model to write it. Model usage and estimated cost are logged with every run. As of October 9, 2026: 11,405 clips from 3,504 videos.",
        change: 'Start from the video itself earlier, not only the transcript. The second version, which analyzes the video, finds a more meaningful start point for a clip; it is still in progress.',
        tags: ['n8n', 'Postgres', 'Whisper', 'Embeddings', 'AI agents'],
        status: 'Internal · app not released',
      },
      {
        title: 'From idea to the App Store, built with AI',
        subtitle: 'Selah – Mindful Transitions, a Mac app for short transitions between meetings',
        does: 'Selah guides you through a structured 60–90 second transition between meetings, so you arrive present instead of carrying the last conversation into the next one. I designed the app and built it with AI agents, including my own code changes that went into the released version.',
        worked: 'The app is on the Mac App Store. The whole chain was mine: design, development, app icon, store screenshots and launch.',
        tags: ['macOS', 'AI agents', 'App Store'],
        status: 'Live',
        link: { href: 'https://apps.apple.com/app/selah-mindful-transitions/id6748382447?mt=12', label: 'View on the Mac App Store' },
      },
    ],
  },
};
