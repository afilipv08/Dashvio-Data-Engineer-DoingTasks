/* ================= LANGUAGES (Dashivo standard) =================
   Six languages, flag button in the top bar, "Choose your country" popup, saved choice.
   Interface: UI dictionary keyed by the Romanian string -> [en, de, fr, es, it]. Project content: Romanian and English; de/fr/es/it show the English content. */
const LANG_KEY = 'dashivo-de-doingtasks-lang';
const LANGS = [
  { code: 'en', name: 'English', country: 'United States', locale: 'en-US' },
  { code: 'de', name: 'Deutsch', country: 'Deutschland', locale: 'de-DE' },
  { code: 'fr', name: 'Français', country: 'France', locale: 'fr-FR' },
  { code: 'es', name: 'Español', country: 'España', locale: 'es-ES' },
  { code: 'it', name: 'Italiano', country: 'Italia', locale: 'it-IT' },
  { code: 'ro', name: 'Română', country: 'România', locale: 'ro-RO' },
];
const THEME_TR = {
  en: {},
  ro: { 'Choose your design': 'Alege designul', 'Brand red menu · clean white cards': 'Meniu roșu · carduri albe', 'Dark navy · orange accent': 'Albastru închis · accent portocaliu', 'Warm cream · pastel tiles · black menu': 'Crem cald · carduri pastel · meniu negru' },
  de: { 'Choose your design': 'Design wählen', 'Brand red menu · clean white cards': 'Rotes Markenmenü · saubere weiße Karten', 'Dark navy · orange accent': 'Dunkles Marineblau · orangefarbener Akzent', 'Warm cream · pastel tiles · black menu': 'Warmes Creme · Pastellkacheln · schwarzes Menü' },
  fr: { 'Choose your design': 'Choisir le design', 'Brand red menu · clean white cards': 'Menu rouge de la marque · cartes blanches épurées', 'Dark navy · orange accent': 'Bleu marine foncé · accent orange', 'Warm cream · pastel tiles · black menu': 'Crème chaud · tuiles pastel · menu noir' },
  es: { 'Choose your design': 'Elegir el diseño', 'Brand red menu · clean white cards': 'Menú rojo de marca · tarjetas blancas limpias', 'Dark navy · orange accent': 'Azul marino oscuro · acento naranja', 'Warm cream · pastel tiles · black menu': 'Crema cálido · mosaicos pastel · menú negro' },
  it: { 'Choose your design': 'Scegli il design', 'Brand red menu · clean white cards': 'Menu rosso del marchio · schede bianche pulite', 'Dark navy · orange accent': 'Blu navy scuro · accento arancione', 'Warm cream · pastel tiles · black menu': 'Crema caldo · riquadri pastello · menu nero' },
};
const I18N = {
  lang: 'en', locale: 'en-US',
  init() {
    let saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) { const m = /dde-lang=(\w\w)/.exec(window.name); saved = m && m[1]; }
    if (!LANGS.some((l) => l.code === saved)) { const nav = (navigator.language || 'en').slice(0, 2).toLowerCase(); saved = LANGS.some((l) => l.code === nav) ? nav : 'en'; }
    this.set(saved, true);
  },
  save(code) { try { localStorage.setItem(LANG_KEY, code); } catch (e) { window.name = String(window.name).replace(/dde-lang=\w\w/, '') + ' dde-lang=' + code; } },
  set(code, silent) {
    const L = LANGS.find((l) => l.code === code) || LANGS[0];
    this.lang = L.code; this.locale = L.locale; document.documentElement.lang = L.code;
    if (!silent) this.save(L.code);
  },
  apply(root = document) {
    const m = THEME_TR[this.lang];
    if (!m) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) { const n = walker.currentNode; if (m[n.textContent]) n.textContent = m[n.textContent]; }
  },
};
const UI_IDX = { en: 0, de: 1, fr: 2, es: 3, it: 4 };
const t = (k, ...a) => {
  let s = k;
  if (I18N.lang !== 'ro') { const r = UI[k]; s = r ? r[UI_IDX[I18N.lang]] : k; }
  return s.replace(/\{(\d+)\}/g, (m, i) => (a[i] === undefined ? m : a[i]));
};
const UI = {
  'Înțelege': ['Understand', 'Verstehen', 'Comprendre', 'Entender', 'Capire'],
  'Tichetele': ['Tickets', 'Tickets', 'Tickets', 'Tickets', 'Ticket'],
  'Gata când': ['Done when', 'Fertig, wenn', 'Terminé quand', 'Listo cuando', 'Fatto quando'],
  'Recapitulare': ['Recap', 'Zusammenfassung', 'Récapitulatif', 'Resumen', 'Riepilogo'],
  'Impact': ['Impact', 'Auswirkung', 'Impact', 'Impacto', 'Impatto'],
  'Tablou de bord': ['Dashboard', 'Dashboard', 'Tableau de bord', 'Panel', 'Dashboard'],
  'Trei proiecte ca în job: API, depozit de date, streaming': ['Three projects as on the job: API, data warehouse, streaming', 'Drei Projekte wie im Job: API, Data Warehouse, Streaming', 'Trois projets comme en poste : API, entrepôt de données, streaming', 'Tres proyectos como en el trabajo: API, almacén de datos, streaming', 'Tre progetti come sul lavoro: API, data warehouse, streaming'],
  'Ghid și mediu': ['Guide and setup', 'Leitfaden und Umgebung', 'Guide et environnement', 'Guía y entorno', 'Guida e ambiente'],
  'Cum lucrezi și ce instalezi o singură dată': ['How you work and what you install once', 'Wie du arbeitest und was du einmalig installierst', 'Comment tu travailles et ce que tu installes une seule fois', 'Cómo trabajas y qué instalas una sola vez', 'Come lavori e cosa installi una sola volta'],
  'După proiecte': ['After the projects', 'Nach den Projekten', 'Après les projets', 'Después de los proyectos', 'Dopo i progetti'],
  'Portofoliu, CV, interviu și surse': ['Portfolio, CV, interview and sources', 'Portfolio, Lebenslauf, Vorstellungsgespräch und Quellen', 'Portfolio, CV, entretien et sources', 'Portafolio, CV, entrevista y fuentes', 'Portfolio, CV, colloquio e fonti'],
  'Închide meniul': ['Close menu', 'Menü schließen', 'Fermer le menu', 'Cerrar el menú', 'Chiudi il menu'],
  'Navigare': ['Navigation', 'Navigation', 'Navigation', 'Navegación', 'Navigazione'],
  'Navigare principală': ['Main navigation', 'Hauptnavigation', 'Navigation principale', 'Navegación principal', 'Navigazione principale'],
  'PROIECTE': ['PROJECTS', 'PROJEKTE', 'PROJETS', 'PROYECTOS', 'PROGETTI'],
  'RESURSE': ['RESOURCES', 'RESSOURCEN', 'RESSOURCES', 'RECURSOS', 'RISORSE'],
  'Meniu': ['Menu', 'Menü', 'Menu', 'Menú', 'Menu'],
  'Alege designul': ['Choose your design', 'Design wählen', 'Choisir le design', 'Elegir el diseño', 'Scegli il design'],
  'Alege țara': ['Choose your country', 'Land wählen', 'Choisir le pays', 'Elegir el país', 'Scegli il paese'],
  'Secțiuni': ['Sections', 'Abschnitte', 'Sections', 'Secciones', 'Sezioni'],
  'Proiectul {0} · {1}': ['Project {0} · {1}', 'Projekt {0} · {1}', 'Projet {0} · {1}', 'Proyecto {0} · {1}', 'Progetto {0} · {1}'],
  'Proiectul {0} · ': ['Project {0} · ', 'Projekt {0} · ', 'Projet {0} · ', 'Proyecto {0} · ', 'Progetto {0} · '],
  'Browserul nu permite salvarea: progresul se pierde la reîncărcare.': ['The browser does not allow saving: progress is lost on reload.', 'Der Browser erlaubt kein Speichern: Der Fortschritt geht beim Neuladen verloren.', "Le navigateur n'autorise pas l'enregistrement : la progression est perdue au rechargement.", 'El navegador no permite guardar: el progreso se pierde al recargar.', 'Il browser non consente il salvataggio: i progressi vanno persi al ricaricamento.'],
  'Conținutul proiectelor (tichete, pași, linkuri) este afișat în engleză; interfața e tradusă.': ['Project content (tickets, steps, links) is shown in English; the interface is translated.', 'Der Inhalt der Projekte (Tickets, Schritte, Links) wird auf Englisch angezeigt; die Oberfläche ist übersetzt.', "Le contenu des projets (tickets, étapes, liens) est affiché en anglais ; l'interface est traduite.", 'El contenido de los proyectos (tickets, pasos, enlaces) se muestra en inglés; la interfaz está traducida.', "Il contenuto dei progetti (ticket, passi, link) è mostrato in inglese; l'interfaccia è tradotta."],
  '{0} realizat': ['{0} done', '{0} erledigt', '{0} réalisé', '{0} completado', '{0} completato'],
  'Impact: ': ['Impact: ', 'Auswirkung: ', 'Impact : ', 'Impacto: ', 'Impatto: '],
  'Trei proiecte ca în job: de la tichet la producție': ['Three projects as on the job: from ticket to production', 'Drei Projekte wie im Job: vom Ticket bis in die Produktion', 'Trois projets comme en poste : du ticket à la production', 'Tres proyectos como en el trabajo: del ticket a producción', 'Tre progetti come sul lavoro: dal ticket alla produzione'],
  'Lucrezi ca într-o echipă de date: primești tichete, le clarifici, construiești, deschizi PR-uri, operezi și rezolvi incidente. Fiecare proiect folosește o sursă publică reală, fără date inventate. Bifezi un tichet doar când trece verificarea; progresul rămâne salvat în acest browser.': [
    'You work like in a data team: you receive tickets, clarify them, build, open PRs, operate and solve incidents. Each project uses a real public source, with no invented data. You tick a ticket only when its check passes; progress is saved in this browser.',
    'Du arbeitest wie in einem Datenteam: Du bekommst Tickets, klärst sie, baust, öffnest PRs, betreibst und löst Incidents. Jedes Projekt nutzt eine echte öffentliche Quelle, ohne erfundene Daten. Du hakst ein Ticket erst ab, wenn die Prüfung besteht; der Fortschritt bleibt in diesem Browser gespeichert.',
    'Tu travailles comme dans une équipe data : tu reçois des tickets, tu les clarifies, tu construis, tu ouvres des PR, tu exploites et tu résous des incidents. Chaque projet utilise une vraie source publique, sans données inventées. Tu coches un ticket seulement quand sa vérification passe ; la progression reste enregistrée dans ce navigateur.',
    'Trabajas como en un equipo de datos: recibes tickets, los aclaras, construyes, abres PR, operas y resuelves incidentes. Cada proyecto usa una fuente pública real, sin datos inventados. Marcas un ticket solo cuando pasa la verificación; el progreso queda guardado en este navegador.',
    'Lavori come in un team dati: ricevi ticket, li chiarisci, costruisci, apri PR, gestisci e risolvi incidenti. Ogni progetto usa una fonte pubblica reale, senza dati inventati. Spunti un ticket solo quando la verifica passa; i progressi restano salvati in questo browser.'],
  'Continuă · Proiectul {0} · {1}': ['Continue · Project {0} · {1}', 'Weiter · Projekt {0} · {1}', 'Continuer · Projet {0} · {1}', 'Continuar · Proyecto {0} · {1}', 'Continua · Progetto {0} · {1}'],
  'Tichetul {0}: ': ['Ticket {0}: ', 'Ticket {0}: ', 'Ticket {0} : ', 'Ticket {0}: ', 'Ticket {0}: '],
  'Continuă': ['Continue', 'Weiter', 'Continuer', 'Continuar', 'Continua'],
  'Tichete închise': ['Tickets closed', 'Geschlossene Tickets', 'Tickets fermés', 'Tickets cerrados', 'Ticket chiusi'],
  'fiecare tichet închis cu verificare e o situație reală de job pe care o poți povesti la interviu.': ['every ticket closed with a check is a real job situation you can tell in an interview.', 'Jedes mit Prüfung geschlossene Ticket ist eine reale Jobsituation, die du im Vorstellungsgespräch erzählen kannst.', "chaque ticket fermé avec vérification est une vraie situation de travail que tu peux raconter en entretien.", 'cada ticket cerrado con verificación es una situación real de trabajo que puedes contar en una entrevista.', 'ogni ticket chiuso con verifica è una situazione di lavoro reale che puoi raccontare al colloquio.'],
  'Ore rămase': ['Hours left', 'Verbleibende Stunden', 'Heures restantes', 'Horas restantes', 'Ore rimanenti'],
  'arată cât mai ai până la cele trei repo-uri de portofoliu; e o estimare după mijlocul intervalelor de efort.': ['shows how much is left until the three portfolio repos; it is an estimate based on the midpoint of the effort ranges.', 'zeigt, wie viel bis zu den drei Portfolio-Repos noch fehlt; eine Schätzung anhand der Mitte der Aufwandsspannen.', "montre ce qu'il reste avant les trois dépôts de portfolio ; c'est une estimation basée sur le milieu des fourchettes d'effort.", 'muestra cuánto falta para los tres repos del portafolio; es una estimación según el punto medio de los rangos de esfuerzo.', 'mostra quanto manca ai tre repo del portfolio; è una stima basata sul punto medio degli intervalli di impegno.'],
  'Gata estimat': ['Estimated finish', 'Voraussichtlich fertig', 'Fin estimée', 'Fin estimado', 'Fine stimata'],
  'data la care ai cele trei repo-uri gata, la ritmul ales mai jos; o muți schimbând orele pe zi.': ['the date when you have the three repos ready, at the pace chosen below; you move it by changing the hours per day.', 'das Datum, an dem die drei Repos fertig sind, im unten gewählten Tempo; du verschiebst es durch Ändern der Stunden pro Tag.', "la date à laquelle tes trois dépôts sont prêts, au rythme choisi plus bas ; tu la déplaces en changeant les heures par jour.", 'la fecha en que tendrás listos los tres repos, al ritmo elegido abajo; la mueves cambiando las horas por día.', 'la data in cui hai pronti i tre repo, al ritmo scelto qui sotto; la sposti cambiando le ore al giorno.'],
  'Bife': ['Ticks', 'Haken', 'Coches', 'Marcas', 'Spunte'],
  'Efort': ['Effort', 'Aufwand', 'Effort', 'Esfuerzo', 'Impegno'],
  'Următorul: ': ['Next: ', 'Als Nächstes: ', 'Suivant : ', 'Siguiente: ', 'Prossimo: '],
  'Terminat ✓': ['Done ✓', 'Fertig ✓', 'Terminé ✓', 'Terminado ✓', 'Completato ✓'],
  'Planul tău': ['Your plan', 'Dein Plan', 'Ton plan', 'Tu plan', 'Il tuo piano'],
  'Ghidul propune 2–3 ore pe zi. Datele de finalizare se recalculează din orele rămase.': ['The guide suggests 2–3 hours a day. The finish dates are recomputed from the hours left.', 'Der Leitfaden schlägt 2–3 Stunden pro Tag vor. Die Fertigstellungsdaten werden aus den verbleibenden Stunden neu berechnet.', 'Le guide propose 2 à 3 heures par jour. Les dates de fin sont recalculées à partir des heures restantes.', 'La guía propone 2–3 horas al día. Las fechas de finalización se recalculan a partir de las horas restantes.', 'La guida propone 2–3 ore al giorno. Le date di fine si ricalcolano dalle ore rimanenti.'],
  'Data de start': ['Start date', 'Startdatum', 'Date de début', 'Fecha de inicio', 'Data di inizio'],
  'Ore pe zi': ['Hours per day', 'Stunden pro Tag', 'Heures par jour', 'Horas por día', 'Ore al giorno'],
  'Zile pe săptămână': ['Days per week', 'Tage pro Woche', 'Jours par semaine', 'Días por semana', 'Giorni a settimana'],
  'Ștergi tot progresul bifat?': ['Delete all ticked progress?', 'Den gesamten abgehakten Fortschritt löschen?', 'Supprimer toute la progression cochée ?', '¿Borrar todo el progreso marcado?', 'Cancellare tutti i progressi spuntati?'],
  'Resetează progresul': ['Reset progress', 'Fortschritt zurücksetzen', 'Réinitialiser la progression', 'Restablecer el progreso', 'Reimposta i progressi'],
  'Impact: data de start și ritmul decid toate estimările de pe pagină; dacă le lași goale, calculul pornește de azi, la 2,5 ore pe zi, 5 zile pe săptămână.': ['Impact: the start date and the pace decide every estimate on the page; if you leave them empty, the calculation starts today, at 2.5 hours a day, 5 days a week.', 'Auswirkung: Startdatum und Tempo bestimmen alle Schätzungen auf der Seite; lässt du sie leer, startet die Berechnung heute, mit 2,5 Stunden pro Tag an 5 Tagen pro Woche.', "Impact : la date de début et le rythme déterminent toutes les estimations de la page ; si tu les laisses vides, le calcul part d'aujourd'hui, à 2,5 heures par jour, 5 jours par semaine.", 'Impacto: la fecha de inicio y el ritmo deciden todas las estimaciones de la página; si los dejas vacíos, el cálculo parte de hoy, a 2,5 horas al día, 5 días a la semana.', 'Impatto: la data di inizio e il ritmo decidono tutte le stime della pagina; se li lasci vuoti, il calcolo parte da oggi, a 2,5 ore al giorno, 5 giorni a settimana.'],
  'Continuă: tichetul {0}': ['Continue: ticket {0}', 'Weiter: Ticket {0}', 'Continuer : ticket {0}', 'Continuar: ticket {0}', 'Continua: ticket {0}'],
  'Proiect terminat ✓': ['Project done ✓', 'Projekt abgeschlossen ✓', 'Projet terminé ✓', 'Proyecto terminado ✓', 'Progetto completato ✓'],
  'Analogia (ELI5)': ['The analogy (ELI5)', 'Die Analogie (ELI5)', "L'analogie (ELI5)", 'La analogía (ELI5)', "L'analogia (ELI5)"],
  'Explicația tehnică': ['The technical explanation', 'Die technische Erklärung', "L'explication technique", 'La explicación técnica', 'La spiegazione tecnica'],
  'Scenariul': ['The scenario', 'Das Szenario', 'Le scénario', 'El escenario', 'Lo scenario'],
  'Arhitectura': ['The architecture', 'Die Architektur', "L'architecture", 'La arquitectura', "L'architettura"],
  'Uneltele': ['The tools', 'Die Werkzeuge', 'Les outils', 'Las herramientas', 'Gli strumenti'],
  'Structura repo-ului': ['The repo structure', 'Die Repo-Struktur', 'La structure du dépôt', 'La estructura del repo', 'La struttura del repo'],
  'Deschide tot': ['Open all', 'Alle öffnen', 'Tout ouvrir', 'Abrir todo', 'Apri tutto'],
  'Închide tot': ['Close all', 'Alle schließen', 'Tout fermer', 'Cerrar todo', 'Chiudi tutto'],
  '3 · Tichetele ': ['3 · Tickets ', '3 · Tickets ', '3 · Tickets ', '3 · Tickets ', '3 · Ticket '],
  '{0} tichete · bifează fiecare după verificare': ['{0} tickets · tick each one after its check', '{0} Tickets · hake jedes nach der Prüfung ab', '{0} tickets · coche chacun après sa vérification', '{0} tickets · marca cada uno tras su verificación', '{0} ticket · spunta ciascuno dopo la verifica'],
  'Tichetul {0} gata': ['Ticket {0} done', 'Ticket {0} erledigt', 'Ticket {0} terminé', 'Ticket {0} listo', 'Ticket {0} completato'],
  'Subpași practici': ['Practical sub-steps', 'Praktische Teilschritte', 'Sous-étapes pratiques', 'Subpasos prácticos', 'Sotto-passi pratici'],
  'Ce îți trebuie · linkuri': ['What you need · links', 'Was du brauchst · Links', "Ce dont tu as besoin · liens", 'Lo que necesitas · enlaces', 'Cosa ti serve · link'],
  'Criteriile de acceptare ale proiectului. Impact: fără ele nu știi dacă proiectul e un produs demonstrabil sau doar cod care merge la tine pe calculator.': ["The project's acceptance criteria. Impact: without them you do not know whether the project is a demonstrable product or just code that runs on your laptop.", 'Die Abnahmekriterien des Projekts. Auswirkung: Ohne sie weißt du nicht, ob das Projekt ein vorzeigbares Produkt oder nur Code ist, der auf deinem Rechner läuft.', "Les critères d'acceptation du projet. Impact : sans eux, tu ne sais pas si le projet est un produit démontrable ou seulement du code qui tourne sur ton ordinateur.", 'Los criterios de aceptación del proyecto. Impacto: sin ellos no sabes si el proyecto es un producto demostrable o solo código que funciona en tu ordenador.', 'I criteri di accettazione del progetto. Impatto: senza di essi non sai se il progetto è un prodotto dimostrabile o solo codice che funziona sul tuo computer.'],
  'Idei-cheie': ['Key ideas', 'Kernideen', 'Idées clés', 'Ideas clave', 'Idee chiave'],
  'Concepții greșite': ['Misconceptions', 'Irrtümer', 'Idées reçues', 'Ideas erróneas', 'Idee sbagliate'],
  'Explorare suplimentară': ['Further exploration', 'Weiterführende Erkundung', 'Pour aller plus loin', 'Para explorar más', 'Per approfondire'],
  'Impactul proiectului': ["The project's impact", 'Die Auswirkung des Projekts', "L'impact du projet", 'El impacto del proyecto', "L'impatto del progetto"],
  'Cât ai parcurs': ['How far you have come', 'Wie weit du bist', 'Où tu en es', 'Cuánto has avanzado', 'A che punto sei'],
  '{0}/{1} bife · {2} rămase': ['{0}/{1} ticks · {2} left', '{0}/{1} Haken · {2} übrig', '{0}/{1} coches · {2} restantes', '{0}/{1} marcas · {2} restantes', '{0}/{1} spunte · {2} rimaste'],
  'Cum folosești ghidul': ['How to use the guide', 'So nutzt du den Leitfaden', 'Comment utiliser le guide', 'Cómo usar la guía', 'Come usare la guida'],
  'Pregătirea mediului': ['Setting up the environment', 'Die Umgebung vorbereiten', "Préparer l'environnement", 'Preparar el entorno', "Preparare l'ambiente"],
  'O singură dată. Bifează pe măsură ce faci.': ['Once only. Tick as you go.', 'Nur einmal. Hake ab, während du arbeitest.', 'Une seule fois. Coche au fur et à mesure.', 'Solo una vez. Marca a medida que avanzas.', 'Una sola volta. Spunta man mano che procedi.'],
  'Gata': ['Done', 'Erledigt', 'Terminé', 'Listo', 'Fatto'],
  'Cum lucrezi': ['How you work', 'Wie du arbeitest', 'Comment tu travailles', 'Cómo trabajas', 'Come lavori'],
  'Surse': ['Sources', 'Quellen', 'Sources', 'Fuentes', 'Fonti'],
  'Sari la conținut': ['Skip to content', 'Zum Inhalt springen', 'Aller au contenu', 'Saltar al contenido', 'Vai al contenuto'],
  'Copiat': ['Copied', 'Kopiert', 'Copié', 'Copiado', 'Copiato'],
  "Detalii task": ["Task details","Aufgabendetails","Détails de la tâche","Detalles de la tarea","Dettagli attività"],
  "Închide detaliile": ["Close details","Details schließen","Fermer les détails","Cerrar detalles","Chiudi dettagli"],
  "Ce faci concret": ["What to do, exactly","Konkrete Schritte","Que faire concrètement","Qué hacer exactamente","Cosa fare concretamente"],
  "Verificare tichet": ["Ticket verification","Ticketprüfung","Vérification du ticket","Verificación del ticket","Verifica del ticket"],
  "Restrânge pașii mici": ["Collapse micro-steps","Teilschritte einklappen","Réduire les micro-étapes","Contraer micropasos","Comprimi micro-passaggi"],
  "Arată pașii mici": ["Show micro-steps","Teilschritte anzeigen","Afficher les micro-étapes","Mostrar micropasos","Mostra micro-passaggi"],
  "Pași mici · execută și verifică": ["Micro-steps · execute and verify","Teilschritte · ausführen und prüfen","Micro-étapes · exécuter et vérifier","Micropasos · ejecutar y verificar","Micro-passaggi · esegui e verifica"],
  "Restrânge tichetele": ["Collapse ticket","Ticket einklappen","Réduire le ticket","Contraer ticket","Comprimi ticket"],
  "Arată subpașii": ["Show substeps","Unterschritte anzeigen","Afficher les sous-étapes","Mostrar subpasos","Mostra sotto-passaggi"],
  "Treci cu mouse-ul peste un task sau apasă ⓘ pentru explicații. Apasă + pentru pași mai mici.": ["Hover over a task or click ⓘ for guidance. Click + for smaller steps.","Zeige mit der Maus auf eine Aufgabe oder klicke auf ⓘ. Klicke auf + für kleinere Schritte.","Survolez une tâche ou appuyez sur ⓘ. Cliquez sur + pour des étapes plus petites.","Pasa el cursor por una tarea o pulsa ⓘ. Pulsa + para ver pasos menores.","Passa il mouse su un'attività o premi ⓘ. Premi + per passaggi più piccoli."],
};
const flagSvg = (code, w = 28) => {
  const h_ = Math.round((w * 2) / 3), id = 'fc' + code + w + Math.floor(Math.random() * 1e5);
  const bands = { de: ['h', ['#000000', '#dd0000', '#ffce00']], fr: ['v', ['#0055a4', '#ffffff', '#ef4135']], it: ['v', ['#009246', '#ffffff', '#ce2b37']], ro: ['v', ['#002b7f', '#fcd116', '#ce1126']], es: ['h', ['#aa151b', '#f1bf00', '#aa151b'], [1, 2, 1]] }[code];
  let body = '';
  if (code === 'en') {
    const sh = 40 / 13;
    for (let k = 0; k < 13; k++) body += `<rect x="0" y="${(k * sh).toFixed(3)}" width="60" height="${(sh + 0.06).toFixed(3)}" fill="${k % 2 ? '#ffffff' : '#bf0a30'}"/>`;
    body += `<rect x="0" y="0" width="26" height="${(sh * 7).toFixed(3)}" fill="#002868"/>`;
    for (let r = 0; r < 9; r++) { const n = r % 2 ? 5 : 6, x0 = r % 2 ? 4.3 : 2.2; for (let c = 0; c < n; c++) body += `<circle cx="${(x0 + c * 4.2).toFixed(2)}" cy="${(1.9 + r * 2.3).toFixed(2)}" r=".95" fill="#ffffff"/>`; }
  } else {
    const [dir, cols, wts] = bands, ws = wts || [1, 1, 1], tot = ws.reduce((a, b) => a + b, 0); let off = 0;
    cols.forEach((c, k) => { const sz = (ws[k] / tot) * (dir === 'h' ? 40 : 60); body += dir === 'h' ? `<rect x="0" y="${off.toFixed(3)}" width="60" height="${(sz + 0.06).toFixed(3)}" fill="${c}"/>` : `<rect x="${off.toFixed(3)}" y="0" width="${(sz + 0.06).toFixed(3)}" height="40" fill="${c}"/>`; off += sz; });
  }
  return `<svg viewBox="0 0 60 40" width="${w}" height="${h_}" shape-rendering="geometricPrecision" aria-hidden="true" style="flex:none;display:block;filter:drop-shadow(0 1px 2px rgba(0,0,0,.28))"><defs><clipPath id="${id}"><rect width="60" height="40" rx="5"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs><g clip-path="url(#${id})">${body}<rect width="60" height="40" fill="url(#${id}g)"/></g><rect x=".5" y=".5" width="59" height="39" rx="4.6" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1"/></svg>`;
};
const flagEl = (code, w) => { const s = h('span', { style: { display: 'inline-flex' } }); s.innerHTML = flagSvg(code, w); return s; };
function langMenu(pop) {
  pop.replaceChildren(h('div', { class: 'up', style: { marginBottom: '8px' } }, t('Alege țara')),
    h('div', { class: 'tl' }, LANGS.map((l) => h('div', { class: 'ti' + (I18N.lang === l.code ? ' lang-on' : ''), role: 'button', tabindex: '0', 'aria-label': `${l.name} · ${l.country}`, style: { '--c': 'var(--accent)', borderLeftColor: I18N.lang === l.code ? 'var(--accent)' : 'transparent' },
      onclick: () => { I18N.set(l.code); loadData(); App.rerender(); },
      onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); I18N.set(l.code); loadData(); App.rerender(); } } },
      flagEl(l.code, 46), h('div', { style: { flex: 1, minWidth: 0 } }, h('div', { class: 'nm' }, l.name), h('div', { class: 'sub' }, l.country)), I18N.lang === l.code ? icon('check', 16) : null))));
  pop.classList.toggle('on');
}
function langButton(pop) {
  const L = LANGS.find((l) => l.code === I18N.lang);
  const b = h('button', { class: 'ico-btn lang-btn', id: 'langBtn', type: 'button', 'aria-label': `${t('Alege țara')}: ${L.name}`, title: L.name, 'aria-haspopup': 'true',
    onclick: (e) => { e.stopPropagation(); App.themePop.classList.remove('on'); langMenu(pop); } });
  b.append(flagEl(L.code, 36), h('span', { style: { font: '800 11px var(--font)', letterSpacing: '.08em' } }, L.code.toUpperCase()));
  return b;
}
