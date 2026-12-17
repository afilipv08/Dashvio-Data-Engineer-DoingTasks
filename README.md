# Dashivo Data Engineer · Doing Tasks

Trei proiecte scrise ca munca de zi cu zi a unui Data Engineer (Junior → Mid → Senior), în stilul Dashivo. Fiecare proiect e o serie de **tichete**: cerere de la un stakeholder, criterii de acceptare, conceptul din spate, verificare, subpași bifabili și linkuri. Include spike-uri, pull request-uri, backfill, incidente cu postmortem, cereri noi și predare. Progresul se salvează în browser.

**Regula datelor:** doar surse publice reale, fără date personale și fără valori inventate. Orice cifră din documentație se măsoară și se poate reproduce.

- Aplicația online: https://afilipv08.github.io/Dashvio-Data-Engineer-DoingTasks/
- `Dashivo-DataEngineerDoingTasks_V2.1.html` - aplicația într-un singur fișier; `index.html` e aceeași pagină, pentru GitHub Pages
- `content/data.ro.json`, `content/extras.ro.json`, `content/data.en.json`, `content/extras.en.json` - conținutul în română și engleză: proiecte, tichete, subpași, linkuri (aceleași id-uri, deci progresul bifat e comun)
- `src/i18n.js` - selectorul de limbă standard Dashivo (6 limbi, steag în bara de sus) și dicționarul interfeței
- `src/dashivo/` - sistemul vizual Dashivo (teme, logo, shell)
- `src/app.js`, `src/app.css` - paginile și calculele (progres, ore rămase, estimări)
- Reconstruire: `python3 scripts/build.py`

## Proiectele

1. **Junior · Ingestie zilnică dintr-un API public: vremea** - Open-Meteo → PostgreSQL; idempotență, fereastră glisantă, calitate, CI, programare, incident de limită de apeluri (14 tichete)
2. **Mid · Depozit de date lunar: cursele de taxi din New York** - NYC TLC Parquet → lac de date → dbt + DuckDB → Airflow → serving + Metabase; schema drift, republicare, backfill (18 tichete)
3. **Senior · Platformă de streaming: activitatea Wikipedia în timp real** - Wikimedia EventStreams → Kafka → Spark Structured Streaming + Delta → Postgres + Grafana; SLO-uri, reluare fără pierderi, deduplicare, observabilitate, incidente (21 de tichete)

## Atribuire

Date meteo: Open-Meteo.com (CC BY 4.0). Curse: NYC Taxi & Limousine Commission. Evenimente: Wikimedia EventStreams.

## Versiuni

- **V3.1** (2026-12-17): Standard vizual Dashivo: logo fin în meniu, meniu îngust, iconițe mici, fără texte tăiate, favicon propriu și doar numele aplicației în tab (`standard.css`).
- **V1** (2026-12-14): primele trei proiecte, 55 de pași bifabili, diagrame, estimări din ore rămase și ritm, 3 teme Dashivo.
- **V1.1** (2026-12-15): subpași practici bifabili și linkuri la fiecare pas.
- **V2** (2026-12-15): proiecte rescrise de la zero ca munca reală de job: 53 de tichete (cereri, spike-uri, incidente, cereri noi, predare), doar surse publice reale (Open-Meteo, NYC TLC, Wikimedia EventStreams), fără date inventate. Progresul V1 nu se mai aplică (conținut nou).
- **V2.1** (2026-12-15): corectură: în subpași, comenzile și numele de fișiere apar formatate ca cod, nu ca text `<code>…</code>`.
- **V2.2** (2026-12-15): selectorul de limbă standard Dashivo (EN, DE, FR, ES, IT, RO), cu steag în bara de sus și alegerea salvată în browser. Conținutul complet (53 de tichete, 242 de subpași, 201 linkuri) există în română și engleză, cu aceleași id-uri, deci progresul rămâne la schimbarea limbii. Interfața e tradusă în toate cele 6 limbi; în DE, FR, ES și IT conținutul proiectelor se afișează în engleză (cu o notă). Datele și formatul numerelor urmează limba aleasă.
- **V3** (2026-12-17): toate cele 53 de tichete auditate și rescrise ca să fie ușor de urmărit (vezi `AUDIT_V3.md`). Fiecare tichet începe cu „Pe scurt” și explică termenii noi. Pașii sunt acum 417, în ordine, și fiecare spune unde lucrezi, ce comandă sau cod scrii (gata de copiat), ce face și ce trebuie să vezi. Conținut complet în română și engleză. Bifele de la nivel de subpas din versiunile anterioare se resetează, pentru că pașii s-au schimbat; bifele tichetelor rămân.
