import type { PostSummary } from './posts';

export type ResolvedGuideLink = {
  title: string;
  href: string;
  topic: string;
  description: string;
};

type Link = {
  title: string;
  href: string;
};

type GuideLink =
  | { topic: string; slug: string; description?: string }
  | ResolvedGuideLink;

type Advice = {
  heading: string;
  intro?: string;
  items?: { label: string; text: string }[];
};

export type CategoryGuide = {
  title: string;
  heading: string;
  description: string;
  intro: string;
  cta?: Link;
  guideHeading: string;
  guides: GuideLink[];
  comparison?: {
    heading: string;
    columns: [string, string, string];
    rows: [string, string, string][];
  };
  advice: Advice;
  related: Link[];
};

export const categoryGuides: Record<string, CategoryGuide> = {
  'camping-grundlagen': {
    title: 'Camping für Anfänger: Ratgeber für die erste Tour',
    heading: 'Camping für Anfänger',
    description: 'Plane deine erste Nacht auf dem Campingplatz. Fünf Ratgeber helfen dir bei Packliste, Zeltaufbau, Schlafplatz, Kochsachen und Spielen für Kinder.',
    intro: 'Für die erste Zeltnacht genügt ein Campingplatz in der Nähe. Wähle einen Platz mit Sanitäranlagen, probiere dein Zelt zu Hause aus und plane die Ankunft bei Tageslicht. Hier kannst du die nächsten Schritte vorbereiten.',
    cta: { title: 'Camping-Packliste zum Abhaken öffnen', href: '/checklisten/' },
    guideHeading: 'Fünf Ratgeber für deine erste Tour',
    guides: [
      { topic: 'Tour planen', slug: 'erstes-campingwochenende' },
      { topic: 'Zelt aufbauen', slug: 'zelt-aufbauen' },
      { topic: 'Schlafplatz einrichten', slug: 'schlafsack-isomatte' },
      { topic: 'Essen vorbereiten', slug: 'camping-kueche-ausstattung' },
      { topic: 'Kinder beschäftigen', slug: 'outdoor-spiele' },
    ],
    advice: {
      heading: 'Packbeispiel für zwei Personen und eine Nacht',
      intro: 'Pack ein vollständiges Zelt, je eine Isomatte und einen Schlafsack, eine Stirnlampe, trockene Kleidung und Wasser ein. Wenn ihr auf dem Platz essen geht oder kalte Wraps mitbringt, kann der Kocher zu Hause bleiben. Ergänze die Liste passend zur Nachttemperatur und zu den Angeboten vor Ort.',
    },
    related: [
      { title: 'Camping-Ausrüstung planen', href: '/kategorien/ausruestung-gear/' },
      { title: 'Campingplatz auswählen', href: '/kategorien/campingplaetze/' },
    ],
  },
  'zelte-schlafen': {
    title: 'Zelte, Schlafsäcke und Isomatten fürs Camping',
    heading: 'Zelte und Schlafen beim Camping',
    description: 'Vergleiche Kuppel-, Tunnel- und Trekkingzelte. Dazu findest du Ratgeber zu Zeltaufbau, Schlafsack, Isomatte und Campingbett.',
    intro: 'Wähle dein Zelt nach Platzbedarf, Aufbau und Packmaß. Für die Nacht gehören Schlafsack und Unterlage zusammen. Vergleiche die erwartete Tiefsttemperatur mit der Komfortangabe des Schlafsacks und prüfe, wie gut die Unterlage gegen den Boden isoliert.',
    guideHeading: 'Ratgeber für Zelt und Schlafplatz',
    guides: [
      { topic: 'Zelt aufbauen', slug: 'zelt-aufbauen' },
      { topic: 'Warm schlafen', slug: 'schlafsack-isomatte' },
      { topic: 'Höher liegen', slug: 'outdoor-bett', description: 'Campingbett und Feldbett im Vergleich. Achte beim Kauf auf Liegefläche, Packmaß und Platz im Zelt.' },
    ],
    comparison: {
      heading: 'Welche Zeltform passt zu deiner Tour?',
      columns: ['Zelttyp', 'Geeignet für', 'Darauf kommt es an'],
      rows: [
        ['Kuppelzelt', 'Wochenenden und häufige Platzwechsel', 'Einfache Modelle lassen sich schnell stellen. Prüfe, wie viel Gepäck ins Vorzelt passt. Auch ein freistehendes Zelt solltest du abspannen.'],
        ['Tunnelzelt', 'Mehrere Nächte am selben Platz mit Familie oder Gepäck', 'Oft gibt es mehr nutzbare Fläche. Du brauchst Platz für die Abspannleinen und Heringe, die im Boden gut halten.'],
        ['Leichtes Trekkingzelt', 'Touren zu Fuß oder mit dem Rad', 'Vergleiche das komplette Packgewicht samt Heringen. Prüfe die nutzbare Länge bei schrägen Wänden und ob nasses Gepäck Platz hat.'],
      ],
    },
    advice: {
      heading: 'Schlafplatz vor der Abfahrt testen',
      items: [
        { label: 'Maße prüfen', text: 'Lege alle Matten nebeneinander aus. Vergleiche die Gesamtbreite mit der nutzbaren Breite des Innenzelts und prüfe die Länge mit dem aufgebauten Schlafplatz.' },
        { label: 'Isolierung einplanen', text: 'Der R-Wert beschreibt den Wärmewiderstand der Matte. Ein Feldbett schafft Abstand zum Boden. Bei kühlen Nächten kann trotzdem eine isolierende Auflage nötig sein.' },
        { label: 'Nasses und Trockenes trennen', text: 'Pack Schlafsack und trockene Wechselkleidung so ein, dass du sie bei Regen direkt ins Innenzelt legen kannst.' },
      ],
    },
    related: [
      { title: 'Zur Camping-Packliste', href: '/checklisten/' },
      { title: 'Erste Zeltnacht planen', href: '/kategorien/camping-grundlagen/' },
    ],
  },
  'camping-familie': {
    title: 'Camping mit Kindern: Packliste, Plätze und Spiele',
    heading: 'Camping mit Kindern',
    description: 'Plane Familiencamping mit Packliste, einfachen Outdoor-Spielen und Tipps für die Platzwahl. Dazu Reiseideen für Korsika und Sardinien.',
    intro: 'Für das erste Familienwochenende ist ein kurzer Anfahrtsweg praktisch. Frag bei der Buchung nach einem Platz mit gut erreichbaren Toiletten und prüfe, wie der Weg zum Spielplatz verläuft. Plane eine Beschäftigung für Regen und einen vertrauten Ablauf fürs Schlafengehen.',
    cta: { title: 'Zu den Camping-Checklisten', href: '/checklisten/' },
    guideHeading: 'Spiele, Essen und Reiseplanung',
    guides: [
      { topic: 'Spiele finden', slug: 'outdoor-spiele' },
      { topic: 'Mahlzeiten planen', slug: 'camping-rezepte-familie', description: 'Gerichte für den Campingkocher und Ideen für gemeinsame Mahlzeiten.' },
      { topic: 'Korsika', slug: 'camping-korsika-mit-kindern', description: 'Sammle Ideen für Anreise, Campingplätze und kurze Ausflüge.' },
      { topic: 'Sardinien', slug: 'sardinien-mit-kindern-camping', description: 'Plane die Anreise und vergleiche Regionen für einen Campingurlaub mit Kindern.' },
    ],
    comparison: {
      heading: 'Was macht einen Campingplatz familienfreundlich?',
      columns: ['Wichtig für euch', 'Vor der Buchung fragen', 'Vor Ort prüfen'],
      rows: [
        ['Kurze Nachtwege', 'Wie weit sind Toilette und Waschhaus vom Stellplatz entfernt?', 'Geht den Weg bei Tageslicht gemeinsam ab und nehmt abends eine Lampe mit.'],
        ['Spielen in der Nähe', 'Liegt der Spielplatz an einer Fahrgasse oder bei einem Gewässer?', 'Vereinbart altersgerechte Grenzen und einen Treffpunkt.'],
        ['Plan bei Regen', 'Gibt es einen überdachten Aufenthaltsbereich?', 'Legt trockene Wechselkleidung und ein kleines Spiel griffbereit hin.'],
      ],
    },
    advice: {
      heading: 'Die Ankunft mit Kindern vorbereiten',
      intro: 'Haltet Regenjacken, Trinkflaschen, Snacks und Stirnlampen in einer Tasche oben im Gepäck bereit. Klärt bei der Ankunft zuerst, wer mit den Kindern den Platz erkundet und wer das Zelt aufbaut. Abendessen und Schlafsachen sollten erreichbar sein, bevor alles ausgepackt ist.',
    },
    related: [
      { title: 'Campingplätze auswählen und buchen', href: '/kategorien/campingplaetze/' },
      { title: 'Camping-Küche vorbereiten', href: '/kategorien/camping-kueche/' },
    ],
  },
  'camping-kueche': {
    title: 'Camping-Küche: Ausstattung, Kocher und Rezepte',
    heading: 'Camping-Küche: draußen kochen',
    description: 'Welche Küchenausstattung passt zu deinem Campingurlaub? Vergleiche einfache Kochsets und finde Packtipps und Rezepte für Familien.',
    intro: 'Für Wasser und einfache Gerichte genügt oft ein Kocher mit einem Topf. Wenn du zwei Dinge gleichzeitig kochen willst, prüfe, ob ein Zweiflammkocher oder eine Gemeinschaftsküche besser zu eurer Reise passt.',
    guideHeading: 'Packliste und Rezepte für die Camping-Küche',
    guides: [
      { topic: 'Küche packen', slug: 'camping-kueche-ausstattung' },
      { topic: 'Für Familien kochen', slug: 'camping-rezepte-familie', description: 'Vom Frühstück bis zum Abendessen findest du Ideen für Gerichte mit Camping-Geschirr.' },
    ],
    comparison: {
      heading: 'Welche Ausstattung passt zum Speiseplan?',
      columns: ['Speiseplan', 'Ausstattung', 'Praktisch vor Ort'],
      rows: [
        ['Kalte Mahlzeiten', 'Schneidebrett, Messer, Trinkwasser und bei Bedarf eine Kühlbox', 'Für die Ankunft ist ein einfaches Essen griffbereit, während ihr Zelt und Stellplatz einrichtet.'],
        ['Ein-Topf-Gerichte', 'Kocher mit passendem Brennstoff, Topf mit Deckel und Kochlöffel', 'Mit einem Topf bleiben Platzbedarf und Abwasch gering.'],
        ['Mehrere Töpfe', 'Zweiflammkocher mit geeigneten Töpfen oder Gemeinschaftsküche', 'Prüfe vor der Reise die Stellfläche, das Gewicht und die Ausstattung am Platz.'],
      ],
    },
    advice: {
      heading: 'So startest du mit wenig Abwasch',
      items: [
        { label: 'Für zwei Ankunftszeiten planen', text: 'Pack ein kaltes Abendessen als Reserve, falls ihr spät ankommt oder der Platz das Kochen im Freien gerade einschränkt.' },
        { label: 'Kochzeug zu Hause sortieren', text: 'Kleine Zutaten portionieren und die zum Kocher passende Kartusche einpacken. Kühlpflichtiges kommt in eine geeignete Kühlung.' },
        { label: 'Spülen direkt mitdenken', text: 'Eine kleine Schüssel und ein Lappen genügen oft. Nutze das Spülbecken am Platz und halte Reste und Spülwasser von Gewässern fern.' },
      ],
    },
    related: [
      { title: 'Camping-Ausrüstung im Überblick', href: '/kategorien/ausruestung-gear/' },
      { title: 'Sicher kochen und campen', href: '/kategorien/sicherheit-gesundheit/' },
    ],
  },
  'ausruestung-gear': {
    title: 'Camping-Ausrüstung: Grundausstattung nach Tour',
    heading: 'Camping-Ausrüstung',
    description: 'Stelle deine Camping-Ausrüstung nach Reiseart zusammen. Mit Grundausstattung für Zelt und Küche sowie Ratgebern zu Sets und Spezialausrüstung.',
    intro: 'Plane zuerst Schlafplatz, Regenschutz und Licht. Auf einer Tour zu Fuß zählt jedes Gramm. Beim Camping mit dem Auto sind Packmaß und sichere Unterbringung im Fahrzeug wichtig.',
    cta: { title: 'Camping-Packliste zum Abhaken öffnen', href: '/checklisten/' },
    guideHeading: 'Ratgeber zur Auswahl und zum Packen',
    guides: [
      { topic: 'Set oder Einzelteile', slug: 'camping-combo-set', description: 'Vergleiche, wann ein Set passt und wann einzelne Ausrüstungsstücke sinnvoller sind.' },
      { topic: 'Schlafausrüstung', slug: 'schlafsack-isomatte' },
      { topic: 'Kochzubehör', slug: 'camping-kueche-ausstattung' },
    ],
    comparison: {
      heading: 'Was sich je nach Tour ändert',
      columns: ['Tour', 'Zuerst einpacken', 'Bei Bedarf ergänzen'],
      rows: [
        ['Campingplatz mit Auto', 'Zelt, Schlafsack, isolierende Matte, Stirnlampe, Wetterschutz', 'Box für nasse Sachen, Stühle oder Kochset nach Platzangebot.'],
        ['Zu Fuß oder mit dem Rad', 'Kompaktes Schlafsystem, Regenkleidung, Trinkwasser und geplante Nachfüllstellen', 'Reparaturzeug passend zu Matte, Zelt oder Fahrrad.'],
        ['Schlafen im Camper', 'Bettzeug, Beleuchtung und geeignete Ladungssicherung', 'Ausrüstung für Wasser und Strom nach Fahrzeug und Stellplatz.'],
      ],
    },
    advice: {
      heading: 'Vor dem Kauf einmal packen und testen',
      intro: 'Lege vorhandenes Material für eine Probenacht bereit und ergänze nur, was dir konkret fehlt. Bau ein geliehenes Zelt vorher auf, teste die Lampe im Dunkeln und pack nasse Zeltteile getrennt von Bettzeug und trockener Kleidung ein.',
    },
    related: [
      { title: 'Zelt und Schlafausrüstung vergleichen', href: '/kategorien/zelte-schlafen/' },
      { title: 'Mit wenig Ausrüstung nachhaltiger campen', href: '/kategorien/nachhaltigkeit/' },
    ],
  },
  'campingplaetze': {
    title: 'Campingplätze auswählen und buchen: Tipps und Reiseziele',
    heading: 'Campingplätze finden',
    description: 'Vergleiche Campingplätze nach Stellplatz, Ausstattung und Lage. Mit Fragen für die Buchung und Reiseideen für die Niederlande, Norwegen und Albanien.',
    intro: 'Wähle zuerst die Region und grenze dann nach Stellplatztyp, Lage und Ausstattung ein. Prüfe bei der Buchung die Stellplatzmaße, die späteste Ankunftszeit und den Gesamtpreis für deine Reisegruppe. Bei Pool, Hund oder Stromanschluss helfen die aktuellen Angaben des Betreibers.',
    guideHeading: 'Reiseideen nach Region und Ausstattung',
    guides: [
      { topic: 'Norwegen', slug: 'camping-in-norwegen-fuer-anfaenger', description: 'Orientierung für eine erste Campingreise durch Norwegen.' },
      { topic: 'Niederlande mit Pool', slug: 'holland-camping-schwimmbad', description: 'Ideen für Plätze mit Schwimmbad. Öffnung und Zugang vor der Fahrt beim Platz prüfen.' },
      { topic: 'Niederlande mit Hund', slug: 'camping-mit-hund-holland-meer', description: 'Küstenorte und Campingplätze als Ausgangspunkt für die Suche mit Hund.' },
      { topic: 'Albanien im Camper', slug: 'albanien-camper-mieten', description: 'Fragen zu Fahrzeugmiete und Routenplanung für einen Roadtrip.' },
    ],
    comparison: {
      heading: 'Was vor der Buchung geklärt sein sollte',
      columns: ['Frage', 'Beim Platz prüfen', 'Warum es wichtig ist'],
      rows: [
        ['Passt die Parzelle?', 'Nutzbare Maße, Untergrund, Zufahrt und Platz zum Rangieren oder Abspannen.', 'Zufahrt und Zeltleinen brauchen zusätzlichen Raum.'],
        ['Was kostet die Nacht?', 'Personen, Kinder, Hund, Strom, Kurtaxe und Eintritt fürs Schwimmbad.', 'Einzelne Leistungen können zusätzlich zum Stellplatz berechnet werden.'],
        ['Was ist bei Anreise offen?', 'Rezeption, Schranke, Waschhaus, Pool und Einkaufsmöglichkeit.', 'Außerhalb der Hauptsaison und am späten Abend können andere Zeiten gelten.'],
      ],
    },
    advice: {
      heading: 'Eine passende Parzelle anfragen',
      intro: 'Schreib kurz, wann ihr kommt, ob ihr mit Zelt, Wohnwagen oder Camper reist und welche Maße euer Gespann oder Zelt hat. Nenne Extras wie Hunde, Strom und erwartete Ankunftszeit direkt. So kann der Platz eine passende Parzelle und den Gesamtpreis bestätigen.',
    },
    related: [
      { title: 'Camping mit Kindern planen', href: '/kategorien/camping-familie/' },
      { title: 'Trekkingplätze und Wildcamping', href: '/kategorien/wildcamping/' },
    ],
  },
  'geschenke-inspiration': {
    title: 'Geschenke für Camper: Ideen nach Reiseart',
    heading: 'Geschenke für Camper',
    description: 'Finde Geschenke für Zeltcamper und Vanlife-Fans. Ideen für praktische Kleinigkeiten, gemeinsame Ausflüge und persönliche Geschenke.',
    intro: 'Ein gutes Campinggeschenk passt zum Gepäck und zum Reisestil. Für eine Zelttour ist etwas Leichtes sinnvoll. Beim Camper sind Maße und vorhandene Ausstattung wichtig. Wenn du das Setup nicht kennst, passen ein gemeinsamer Ausflug oder ein Gutschein oft besser als ein weiteres Gerät.',
    guideHeading: 'Geschenkideen zum Durchstöbern',
    guides: [
      { topic: 'Nach Anlass suchen', slug: 'geschenkideen-fuer-camper', description: 'Eine breitere Sammlung von kleinen Mitbringseln bis zu persönlichen Geschenkideen.' },
      { topic: 'Schnell entscheiden', slug: 'top-10-geschenke-fuer-camper', description: 'Zehn Ideen, wenn du eine kurze Auswahl suchst.' },
      { topic: 'Karte schreiben', slug: 'sprueche-fuer-camper', description: 'Sprüche und kurze Texte als Anregung für eine persönliche Karte.' },
    ],
    comparison: {
      heading: 'Ideen für unterschiedliche Camper',
      columns: ['Für wen', 'Geschenkidee', 'Vorher überlegen'],
      rows: [
        ['Zelt und Rucksack', 'Kleine Stirnlampe oder wasserdichter Beutel', 'Ist schon eine passende Lampe vorhanden? Bei Beuteln zählt das Packmaß.'],
        ['Campervan', 'Kompakter Faltkorb oder eine passende Aufbewahrungstasche', 'Miss das Staufach oder frag nach einem freien Aufbewahrungsplatz.'],
        ['Neueinsteiger', 'Gutschein für einen Zeltplatz oder gemeinsam geplante Probenacht', 'Stimme Reisetermin und Anfahrt ab.'],
      ],
    },
    advice: {
      heading: 'Ein Geschenk ohne zusätzliches Gepäck',
      intro: 'Schenk eine gemeinsam geplante Übernachtung: Such zwei erreichbare Plätze heraus, leg einen Terminvorschlag bei und lass die beschenkte Person die Variante auswählen. Ein Foto oder eine handgeschriebene Karte macht den Gutschein persönlich.',
    },
    related: [
      { title: 'Camping-Ausrüstung nach Tour', href: '/kategorien/ausruestung-gear/' },
      { title: 'Campingplätze auswählen', href: '/kategorien/campingplaetze/' },
    ],
  },
  'vanlife-camper': {
    title: 'Vanlife und Camper: Fahrzeug, Ausbau und Alltag',
    heading: 'Vanlife und Camper-Ausbau',
    description: 'Vergleiche Auto-Camping, Minicamper und Kastenwagen. Dazu Ratgeber zu Grundriss, Ausbauideen, Beladung und dem Alltag unterwegs.',
    intro: 'Plane zuerst, wie viele Menschen mitfahren und schlafen, wie lang die Reisen werden und was fest eingebaut sein soll. Miss vor dem Ausbau die Liegefläche und den Stauraum. Teste den Grundriss mit vorhandenen Kisten bei einer kurzen Probenacht, bevor du Material kaufst.',
    guideHeading: 'Vom ersten Test zum Ausbau',
    guides: [
      { topic: 'Im Auto starten', slug: 'camping-im-pkw', description: 'Ideen für einen einfachen Schlafplatz im vorhandenen Fahrzeug.' },
      { topic: 'Minicamper einrichten', slug: 'berlingo-als-camper', description: 'Ausbauideen am Beispiel eines Hochdachkombis.' },
      { topic: 'Grundriss planen', slug: 'camper-ausbau-ideen', description: 'Vergleiche Bett-, Stauraum- und Küchenkonzepte für deinen Ausbau.' },
      {
        topic: 'Beladung prüfen',
        title: 'ADAC: erster Wohnmobilurlaub und Beladung',
        href: 'https://www.adac.de/reise-freizeit/ratgeber/reisetipps/erster-wohnmobil-urlaub/',
        description: 'Hinweise zu zulässigem Gesamtgewicht, schwerem Gepäck und erreichbarer Notfallausrüstung.',
      },
    ],
    comparison: {
      heading: 'Welches Fahrzeug passt zu deinem Plan?',
      columns: ['Variante', 'Geeignet für', 'Vorab testen'],
      rows: [
        ['Auto mit mobiler Ausrüstung', 'Einzelne Nächte und wenig Gepäck', 'Nutzhöhe über der Matratze und Platz für Gepäck in der Nacht.'],
        ['Hochdachkombi', 'Kurze Touren mit einem herausnehmbaren Ausbau', 'Ob das Bett auch mit bepacktem Fahrzeug vollständig aufklappt.'],
        ['Kastenwagen', 'Häufige Reisen mit eigener Küche oder mehr Stauraum', 'Innenmaße, Gesamtgewicht, verbleibende Zuladung und Alltagstauglichkeit.'],
      ],
    },
    advice: {
      heading: 'Vor der ersten Fahrt prüfen',
      items: [
        { label: 'Maße im Ausbau markieren', text: 'Zeichne Bettbreite und Schranktiefe mit Klebeband ab. Prüfe, ob Türen, Auszüge und Fluchtwege benutzbar bleiben.' },
        { label: 'Beladen wiegen', text: 'Plane Mitreisende, Wasser, Gepäck und Ausbau mit ein. Vergleiche das tatsächliche Gewicht des reisefertig beladenen Fahrzeugs mit den zulässigen Werten.' },
        { label: 'Befestigung klären', text: 'Verstaue und sichere lose Gegenstände für die Fahrt. Kläre geplante feste Umbauten vorab mit der Prüfstelle.' },
      ],
    },
    related: [
      { title: 'Campingplätze für Camper finden', href: '/kategorien/campingplaetze/' },
      { title: 'Regeln für Wildcamping und Stellplätze', href: '/kategorien/wildcamping/' },
    ],
  },
  'nachhaltigkeit': {
    title: 'Nachhaltig campen: Abfall, Anreise und Ausrüstung',
    heading: 'Nachhaltig campen',
    description: 'Praktische Tipps für Camping mit weniger Abfall. Plane Anreise und Einkauf, nutze vorhandene Ausrüstung und hinterlasse den Platz sauber.',
    intro: 'Für nachhaltigeres Camping kannst du oft mit vorhandener Ausrüstung anfangen. Leih selten genutzte Teile, plane Mahlzeiten nach Personenzahl und kläre vorab, wo ihr Trinkwasser nachfüllen sowie Abfall und Spülwasser entsorgen könnt.',
    guideHeading: 'Anreise, Packen und Entsorgung planen',
    guides: [
      {
        topic: 'Abfall entsorgen',
        title: 'Leave No Trace: Müll und Abwasser unterwegs',
        href: 'https://lnt.org/why/7-principles/dispose-of-waste-properly/',
        description: 'Die englischsprachige Organisation erklärt, warum auch Essensreste wieder mitgenommen werden und was beim Umgang mit Abwasser wichtig ist.',
      },
      {
        topic: 'Vorhandenes nutzen',
        title: 'Camping-Ausrüstung nach Reiseart zusammenstellen',
        href: '/kategorien/ausruestung-gear/',
        description: 'Stelle zuerst zusammen, was du bereits besitzt oder ausleihen kannst.',
      },
      {
        topic: 'Platz auswählen',
        title: 'Campingplätze nach Lage und Ausstattung auswählen',
        href: '/kategorien/campingplaetze/',
        description: 'Vergleiche, welche Ziele nah liegen und welche Infrastruktur vor Ort vorhanden ist.',
      },
    ],
    advice: {
      heading: 'Vom Packen bis zur Abreise',
      items: [
        { label: 'Anreise prüfen', text: 'Vergleiche erreichbare Plätze in der Nähe. Frag bei einer Anreise ohne Auto nach dem Weg von Haltestelle oder Bahnhof und nach Einkaufsmöglichkeiten.' },
        { label: 'Einkauf planen', text: 'Nimm wiederbefüllbare Behälter mit und plane zuerst Mahlzeiten mit dem, was im Kühlschrank ohnehin aufgebraucht werden muss.' },
        { label: 'Passende Entsorgung nutzen', text: 'Entsorge Müll, Spülwasser und Toiletteninhalt an den dafür vorgesehenen Stellen. Nimm Verpackungen und Essensreste mit, wenn du unterwegs keinen geeigneten Behälter findest.' },
        { label: 'Parzelle kontrollieren', text: 'Geh den Platz vor der Abfahrt ab. Unter dem Zelt, an den Heringen und am Tisch bleiben kleine Schnüre oder Verpackungsteile leicht liegen.' },
      ],
    },
    related: [
      { title: 'Regeln für Trekkingplätze und Zelten in der Natur', href: '/kategorien/wildcamping/' },
      { title: 'Mit wenig Zubehör draußen kochen', href: '/kategorien/camping-kueche/' },
    ],
  },
  'sicherheit-gesundheit': {
    title: 'Sicherheit beim Camping: Unwetter, Notruf und Kocher',
    heading: 'Sicherheit und Gesundheit beim Camping',
    description: 'Bereite dich auf Wetterwechsel, Notfälle und den sicheren Umgang mit dem Campingkocher vor. Mit amtlichen Wetterwarnungen und Erste-Hilfe-Quellen.',
    intro: 'Speichere vor der Anreise die Adresse des Campingplatzes und prüfe die Warnlage für Ort und Reiseroute. Frag beim Einchecken, wo ihr bei Unwetter Schutz findet. Halte Licht, Telefon und persönliche Medikamente so bereit, dass du sie auch nachts schnell erreichst.',
    guideHeading: 'Offizielle Informationen für unterwegs',
    guides: [
      {
        topic: 'Warnlage prüfen',
        title: 'Deutscher Wetterdienst: amtliche Wetterwarnungen',
        href: 'https://wettergefahren.de/warnungen/warnsituation.html',
        description: 'Suche den Ort deiner Unterkunft und deiner nächsten Etappe in der Warnkarte.',
      },
      {
        topic: 'Notruf und Erste Hilfe',
        title: 'BBK: Erste Hilfe und Notruf 112',
        href: 'https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/Gesundheit-und-Hygiene/Erste-Hilfe-und-Notruf/erste-hilfe-und-notruf.html',
        description: 'Das Bundesamt für Bevölkerungsschutz erklärt, wie du Hilfe holst und welche Angaben wichtig sind.',
      },
      {
        topic: 'Kohlenmonoxid',
        title: 'BfR: Gefahren durch Kohlenmonoxid',
        href: 'https://www.bfr.bund.de/presseinformation/kohlenmonoxid-unsichtbare-gefahr-beim-heizen-mit-holz/',
        description: 'Warum Geräte für den Außenbereich in geschlossenen oder schlecht belüfteten Räumen gefährlich werden können.',
      },
    ],
    advice: {
      heading: 'Drei Dinge nach der Ankunft klären',
      items: [
        { label: 'Schutz bei Gewitter', text: 'Frag, welches feste Gebäude ihr nutzen könnt, und geh den Weg dorthin einmal ab. Ein Zelt ist kein geeigneter Schutz vor Blitzschlag.' },
        { label: 'Standort für den Notruf', text: 'Notiere Platzname, Adresse und Nummer der Parzelle. Bei einem akuten Notfall in Deutschland erreichst du Feuerwehr und Rettungsdienst über 112.' },
        { label: 'Kochen im Freien', text: 'Verwende einen für draußen bestimmten Gas- oder Holzkohlekocher nur im Freien gemäß Anleitung und Platzregeln. Koch bei Regen lieber in der vorgesehenen Gemeinschaftsküche oder plane eine kalte Mahlzeit.' },
      ],
    },
    related: [
      { title: 'BBK: Verhalten bei Sturm, Gewitter und Hagel', href: 'https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/Mit-Naturgefahren-umgehen/Unwetter/unwetter_node.html' },
      { title: 'Camping-Packliste zum Abhaken', href: '/checklisten/' },
    ],
  },
  'wildcamping': {
    title: 'Wildcamping und Trekkingplätze: Regeln vor der Tour',
    heading: 'Wildcamping und Trekkingplätze',
    description: 'Welche Regeln solltest du vor einer Übernachtung in der Natur prüfen? Mit einem Vergleich von Trekkingplatz, Zelten und Camper-Stellplatz.',
    intro: 'Kläre vor der Tour, ob du am Ziel übernachten darfst. Wald, Schutzgebiete und Privatgrundstücke können eigenen Regeln unterliegen. Für eine erste Zeltnacht in der Natur ist ein ausgewiesener Trekkingplatz eine planbare Option.',
    guideHeading: 'Wo du Buchung und Regeln prüfst',
    guides: [
      {
        topic: 'Trekkingplatz buchen',
        title: 'ForstBW: Trekkingcamps in Baden-Württemberg',
        href: 'https://www.forstbw.de/erleben-lernen/erlebnis/trekkingcamps',
        description: 'Übersicht des Forstbetriebs mit Links zu den Regionen und Buchungsangeboten.',
      },
      {
        topic: 'Deutschland',
        title: '§ 59 Bundesnaturschutzgesetz: Betreten der freien Landschaft',
        href: 'https://www.gesetze-im-internet.de/bnatschg_2009/__59.html',
        description: 'Die Regelung zum Betreten verweist für den Wald auf Waldgesetze und Landesrecht. Prüfe für deine Übernachtung die Regeln am konkreten Ort.',
      },
      {
        topic: 'Schweden',
        title: 'Schwedische Umweltbehörde: Zelten und Jedermannsrecht',
        href: 'https://www.naturvardsverket.se/en/topics/the-right-of-public-access/activities-and-places/camping--tents/',
        description: 'Die Behörde erklärt auf Englisch unter anderem die Regeln für Zelte und Ausnahmen in Schutzgebieten.',
      },
    ],
    comparison: {
      heading: 'Welche Übernachtung planst du?',
      columns: ['Übernachtung', 'Vorab prüfen', 'Was du organisierst'],
      rows: [
        ['Ausgewiesener Trekkingplatz', 'Reservierung, Zugang und Platzregeln', 'Trinkwasser, markierter Zustieg und gegebenenfalls Toilettenzubehör nach Vorgabe.'],
        ['Zelt außerhalb eines Platzes', 'Vorgaben der zuständigen Stelle, Schutzgebietsregeln und gegebenenfalls Zustimmung der Eigentümer', 'Einen erlaubten Ausweichplatz, falls die Übernachtung nicht geklärt werden kann.'],
        ['Camper oder Dachzelt', 'Ob der Stellplatz für dein Fahrzeug und die geplante Übernachtung freigegeben ist', 'Zufahrt, Fahrzeugmaße und Regeln zu ausgefahrenen Markisen oder Campingtischen.'],
      ],
    },
    advice: {
      heading: 'Eine Trekkingnacht vorbereiten',
      intro: 'Speichere die Buchungsbestätigung, die Anfahrt und den Fußweg offline. Kläre vorab, wo du Trinkwasser bekommst und welche Regeln für Kocher, Feuer und Abfall gelten. Halte einen erreichbaren Alternativplatz bereit, falls das Wetter umschlägt oder der Platz nicht zugänglich ist.',
    },
    related: [
      { title: 'Abfall und Spülwasser beim Camping', href: '/kategorien/nachhaltigkeit/' },
      { title: 'Campingplätze und Stellplätze wählen', href: '/kategorien/campingplaetze/' },
    ],
  },
  sonstiges: {
    title: 'Outdoor-Aktivitäten beim Camping: Wandern und Spiele',
    heading: 'Outdoor-Aktivitäten beim Camping',
    description: 'Finde Outdoor-Ideen für deinen Campingurlaub. Mit Wanderratgebern zum Harz, den Vogesen und den Lofoten sowie Spielen für kurze Ausflüge.',
    intro: 'Gute Ausflüge passen zur Zeit, zum Wetter und zu den Menschen, die mitkommen. Such für den Anreisetag lieber eine kurze Runde oder ein Spiel am Zeltplatz aus. Bei längeren Wanderungen entscheiden Höhenmeter, Untergrund und Rückweg mit darüber, wie viel Zeit du einplanen solltest.',
    guideHeading: 'Touren und Ideen für freie Tage',
    guides: [
      { topic: 'Kurze Zeit am Platz', slug: 'outdoor-spiele', description: 'Spielideen mit wenig Material für zwischendurch und für Regenpausen.' },
      { topic: 'Harz', slug: 'single-wandern-harz', description: 'Ideen für Touren, die sich auch ohne feste Wandergruppe planen lassen.' },
      { topic: 'Vogesen', slug: 'vogesen-wandern', description: 'Tourenvorschläge für einen Campingurlaub in den Vogesen.' },
      { topic: 'Lofoten', slug: 'lofoten-wandern', description: 'Routenideen und Vorbereitung für Wanderungen in Nordnorwegen.' },
    ],
    advice: {
      heading: 'Eine Wanderung vom Campingplatz aus planen',
      items: [
        { label: 'Hin- und Rückweg prüfen', text: 'Beziehe den Weg vom Campingplatz zum Start mit ein. Bei einer Streckenwanderung klärst du zuerst, wie du zurückkommst.' },
        { label: 'Strecke passend wählen', text: 'Plane nach der Person mit dem geringsten Tempo. Prüfe Höhenmeter, Wetter, Wegbeschaffenheit und Tageslicht, bevor du dich festlegst.' },
        { label: 'Kürzere Option bereithalten', text: 'Speichere Karte und Abzweige offline und wähle einen Punkt, an dem ihr die Runde verkürzen oder umkehren könnt.' },
      ],
    },
    related: [
      { title: 'Camping mit Kindern und Ideen für Regentage', href: '/kategorien/camping-familie/' },
      { title: 'Wetter und Sicherheit unterwegs', href: '/kategorien/sicherheit-gesundheit/' },
    ],
  },
};

export function resolveGuideLinks(guides: GuideLink[], posts: PostSummary[]): ResolvedGuideLink[] {
  const postsBySlug = new Map(posts.map(post => [post.slug, post]));

  return guides.map(guide => {
    if ('href' in guide) return guide;

    const post = postsBySlug.get(guide.slug);
    if (!post) throw new Error('Missing guide article: ' + guide.slug);

    return {
      topic: guide.topic,
      href: '/kategorien/' + post.category + '/' + post.slug + '/',
      title: post.title,
      description: guide.description ?? post.excerpt,
    };
  });
}
