# Audit V3: ce era neclar în fiecare tichet și cum arată acum

Fiecare tichet a fost citit de un evaluator AI din perspectiva unui începător. A notat problemele concrete și cum ar trebui să arate tichetul, apoi l-a rescris după propriul audit. Mai jos sunt auditurile, tichet cu tichet.

## Proiectul 1 · Junior

### DE-101 · Prima zi: instalezi Docker, uv și Git și creezi repo-ul `weather-ingest`

**Probleme găsite:**

- Docker, uv, repo, ramură, pull request, branch protection și standup sunt folosite fără nicio explicație.
- Nu spune unde se tastează comenzile (terminal, PowerShell pe Windows) și lipsește comanda de instalare pentru uv.
- `git clone <url>` nu spune de unde iei URL-ul; lipsesc configurarea numelui și emailului în Git și autentificarea la primul push.
- `uv init --package weather-ingest` e ambiguu într-un repo deja clonat (poate crea un subfolder) și nu fixează Python 3.12, deci uv poate alege altă versiune.
- Ordine greșită: `WORKLOG.md` e creat după ce `main` e protejat, deci nu mai poate fi trimis direct; pasul nu spune asta.
- Protecția ramurii: nu spune că pe repo privat cere plan plătit, că administratorul o poate ocoli fără „Do not allow bypassing the above settings” și că „Require approvals” te blochează când lucrezi singur. Verificarea „push refuzat” poate deci eșua.
- Niciun pas nu spune ce trebuie să vezi după comandă.

**Cum ar trebui să arate:** Un ghid de instalare pas cu pas: pentru fiecare unealtă, ce este într-o frază, comanda exactă pentru Windows și macOS și ce afișează terminalul când a mers. Ordinea trebuie să fie cea reală: repo, clonare, proiect uv, primul commit, abia apoi protecția lui `main` și testul că un push direct e refuzat.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-102 · Spike: afli ce oferă Open-Meteo înainte să scrii cod

**Probleme găsite:**

- Termeni noi neexplicați: spike, endpoint, parametri de interogare, ERA5, „Best Match”, rate limit, CC BY 4.0.
- Nu arată URL-ul complet al apelului și nici cum salvezi răspunsul exact într-un fișier („salvează” din browser e vag).
- Nu explică de ce contează `timezone` (ziua locală) și nici formatul fusului orar (`America/New_York`).
- Nu spune cum găsești coordonatele orașelor și ce formă are `config/locations.yaml`.
- Nu spune cum ajunge munca în repo: `main` e protejat din DE-101, deci e nevoie de ramură și PR.
- „Notă de descoperire” nu are o structură, deci nu e clar când e gata.
- Lipsește un fapt care contează pentru limite: un apel cu peste 14 zile sau peste 10 variabile cântărește mai mult decât un apel.

**Cum ar trebui să arate:** Un tichet de cercetare ghidat: citești pagina, faci un apel real cu un URL dat, salvezi răspunsul cu o comandă, apoi completezi un șablon de notă secțiune cu secțiune. Fiecare fapt din notă are linkul lui, iar la final un PR mic pune nota, exemplul și lista de orașe în `main`.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-103 · Contractul de date și primele tabele în PostgreSQL

**Probleme găsite:**

- Concepte noi neexplicate: contract de date, granularitate, Docker Compose, volum, schemă, `jsonb`, cheie primară.
- Pașii dau doar nume de fișiere și de coloane, fără conținutul lui `docker-compose.yml` și `.env` și fără tipurile coloanelor; începătorul nu are de la ce porni.
- Nu spune cum rulezi un fișier SQL și nici cu ce date te conectezi din DBeaver.
- Ramura e creată la final, după ce ai lucrat deja; trebuie creată la început.
- Lipsesc capcanele reale: de la PostgreSQL 18 volumul se montează în alt folder, parolele din `.env` se aplică doar la prima pornire, portul 5432 poate fi ocupat.
- Nu spune cum verifici că `.env` nu ajunge în Git.
- „Cerut review” e imposibil când lucrezi singur, iar tichetul nu spune ce faci în loc.
- Verificarea (inserare dublă, `down`/`up`) nu are comenzile exacte și nici mesajul de eroare așteptat.

**Cum ar trebui să arate:** Tichetul trebuie să dea conținutul complet al fiecărui fișier nou (contract, `.env`, `docker-compose.yml`, SQL), în ordinea în care îl creezi, cu câte o verificare după fiecare: containerul rulează, DBeaver se conectează, tabelele apar, duplicatul e refuzat. Ramura se creează la început, iar PR-ul de la final are un șablon de descriere și o variantă de review pentru cine lucrează singur.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-104 · Clientul API: cereri cu timeout, reîncercări și fără depășirea limitelor

**Probleme găsite:**

- Jargon neexplicat: `Session`, `Retry`, urllib3, backoff, coduri 5xx și 429, `raise_for_status()`, UUID, User-Agent.
- Nu spune în ce fișiere scrii codul și nici cum se leagă bucățile: conexiunea la bază, sesiunea HTTP, funcția de extragere, salvarea.
- Nu arată cum citești `DATABASE_URL` din `.env` și nici cum inserezi un dicționar Python într-o coloană `jsonb`.
- Nu spune cum rulezi codul ca să-l încerci și ce trebuie să apară în `raw.api_response`.
- „Cu un URL greșit” e vag: nu spune cum provoci o eroare 400 și cum arată mesajul.
- `uv add psycopg[binary]` fără ghilimele dă eroare în zsh, terminalul implicit de pe macOS.
- Capcană nemenționată: la limita zilnică depășită, răspunsul 429 vine cu antetul `Retry-After` de ordinul orelor, iar urllib3 îl respectă implicit, deci jobul ar sta agățat.

**Cum ar trebui să arate:** Codul trebuie construit în bucăți mici, fiecare într-un pas cu fișierul ei: conexiunea, sesiunea cu reîncercări, `fetch_daily`, `save_raw`, apoi un bloc de probă. Fiecare termen tehnic e explicat în cuvinte simple. La final rulezi codul pentru New York, vezi rândul în bază, provoci intenționat o eroare 400 și vezi că jobul se oprește imediat, fără reîncercări.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-105 · Transformarea: din coloanele API-ului în rânduri de tabel

**Probleme găsite:**

- „Funcție pură”, `zip`, `daily_units` și diferența dintre NULL și 0 nu sunt explicate.
- Ordinea pașilor e inversă: locul funcției (`transform.py`) apare abia la final.
- Nu arată legătura dintre numele din API și coloanele din tabel (`temperature_2m_max` → `temp_max_c`).
- Nu spune cum încerci funcția pe `docs/sample_response.json` și ce ar trebui să vezi.
- Criteriile „oprește-te dacă unitățile nu sunt cele din contract” și „NULL, nu 0” nu au niciun mod de verificare.
- Lipsește capcana de pe Windows: fără `encoding="utf-8"`, `°C` poate fi citit greșit și verificarea unităților pică fără motiv.

**Cum ar trebui să arate:** Tichetul trebuie să înceapă cu o imagine a transformării (coloane → rânduri, cu maparea numelor), apoi să construiască funcția în două bucăți mici: verificarea unităților și rotirea cu `zip`. Un bloc de probă rulează funcția pe exemplul salvat și arată, pe ecran, numărul de rânduri, o valoare lipsă care rămâne `None` și eroarea la o unitate greșită.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 3 termeni noi explicați.

### DE-106 · Încărcarea fără dubluri și jurnalul fiecărei rulări

**Probleme găsite:**

- „Upsert”, „idempotent”, „tranzacție” și `EXCLUDED` nu sunt explicate.
- Nu spune cum se leagă extragerea, transformarea și încărcarea într-un program care se poate rula (`pipeline.py`, comanda `uv run weather-ingest`).
- „Deschide/închide rândul din `meta.pipeline_run`” nu arată cum: INSERT la început, UPDATE la final, `try/except`.
- Pasul „parolă greșită” nu poate funcționa: fără conexiune la bază nu ai unde scrie statusul `failed`.
- Verificarea cere „3 rânduri success” fără interogarea SQL care le arată.
- Nu spune că eroarea trebuie aruncată mai departe, ca jobul să iasă cu cod diferit de 0.

**Cum ar trebui să arate:** Tichetul trebuie să arate întâi upsert-ul și tranzacția, apoi funcția `run()` care leagă extragerea, transformarea și încărcarea și ține evidența rulării în `meta.pipeline_run`. Urmează o comandă de rulare și interogări SQL concrete: trei rulări nu schimbă numărul de rânduri, iar o eroare provocată după deschiderea rulării lasă un rând `failed` cu mesajul ei.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-107 · Backfill: încarci istoricul începând cu 2024-01-01

**Probleme găsite:**

- „Backfill”, `argparse` și „bucăți lunare” apar fără explicație și fără exemplu de cod.
- Nu spune cum generezi intervalele lunare: capetele de lună, februarie, ultima bucată parțială.
- Nu spune unde pui pauza și cum refolosești aceeași funcție ca rularea zilnică.
- Nu recomandă o probă pe o singură lună înainte de rularea completă.
- „Numărul total de apeluri calculat înainte” nu arată cum se calculează și nu spune că apelurile de peste 14 zile cântăresc mai mult la limite.
- Interogarea de verificare nu compară cu zilele din calendar și nu spune ce rezultat e corect.
- Nu explică cum reiei backfill-ul dacă pică la jumătate.

**Cum ar trebui să arate:** Tichetul trebuie să construiască backfill-ul din piese mici: generatorul de luni (verificat pe un exemplu cu februarie), pauza din `run()`, opțiunile din linia de comandă. Apoi o probă pe o lună, calculul apelurilor afișat de program înainte de start, rularea completă și o interogare care pune alături rândurile încărcate și zilele din calendar, plus regula de reluare.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 3 termeni noi explicați.

### DE-108 · Fereastra glisantă: reîncarcă zilnic ultimele 10 zile

**Probleme găsite:**

- „Fereastră glisantă” nu e explicată: nu e clar că fereastra se mută cu o zi la fiecare rulare.
- Nu spune cum calculezi „ultimele 10 zile” și nici în ce fus orar e „ieri” (ziua locală a fiecărui oraș, ca în contract).
- „`RETURNING` și `xmax`, sau un hash” e jargon fără explicație; `xmax` e o coloană internă PostgreSQL pe care un începător n-a văzut-o niciodată.
- Nu spune că upsert-ul din DE-106 actualizează orice rând, chiar și pe cele neschimbate, deci fără o modificare nu poți număra schimbările reale.
- Criteriul „`source_model` sau o sumă de control arată când s-a schimbat un rând” e vag: nu spune ce verifici concret.
- Nu spune unde e fișierul de config, unde scrii codul și ce ar trebui să apară în log.
- Verificarea „rulezi azi și mâine” nu spune ce compari și cu ce interogare dovedești că nu sunt dubluri.

**Cum ar trebui să arate:** Tichetul trebuie să explice întâi de ce ultimele zile se schimbă (date provizorii), apoi să ducă cititorul pas cu pas: config → calculul ferestrei per oraș → un singur apel per oraș → upsert care actualizează doar ce s-a schimbat și numără rândurile noi/schimbate/neschimbate → log → verificare cu SQL. Fiecare pas spune unde scrii și ce trebuie să vezi, iar observațiile ajung în `docs/source-notes.md`, fără cifre ghicite.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-109 · Verificări de calitate care opresc jobul când datele sunt greșite

**Probleme găsite:**

- Nu explică ce e o verificare de calitate și diferența practică dintre „critic” și „avertisment”.
- „`generate_series` și `LEFT JOIN`” sunt aruncate fără exemplu; un începător nu știe cum găsești o zi care NU există într-un tabel.
- „Interval plauzibil pe care îl justifici” nu spune de unde iei limitele și unde le scrii; riscul e să inventezi cifre.
- „Scrie rezultatul în `meta.pipeline_run`” nu spune în ce coloană (tabelul are doar `status` și `error`).
- „Cod ≠ 0” nu e explicat, nici cum îl vezi în terminal.
- Testul „strică un rând” nu merge cum e descris: rularea zilnică rescrie rândul stricat cu valorile din API (upsert-ul din DE-108), deci ai nevoie de un mod care doar verifică.
- Nu spune în ce moment al rulării se fac verificările (după încărcare, pe fereastră).

**Cum ar trebui să arate:** Începe cu regulile scrise în cuvinte în contract, apoi câte un SQL pe regulă, testat întâi în DBeaver, cu explicația „calendar așteptat minus ce există”. Apoi arată cum se leagă regulile în `quality.py`, cum oprește jobul (excepție → `failed` → cod de ieșire 1) și cum testezi stricând intenționat un rând și rulând doar verificările. Limitele plauzibile vin din config, cu sursa scrisă în contract.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-110 · Teste automate și CI: fiecare pull request e verificat automat

**Probleme găsite:**

- CI, GitHub Actions, workflow, service container, test de integrare: toți termenii sunt noi și niciunul nu e explicat.
- Nu spune cum arată un test cu pytest și nici cum rulezi testele local înainte de CI.
- Testul de integrare are nevoie de o bază goală cu schemele create; nu spune de unde vine ea, nici local, nici în CI.
- Nu avertizează că un test care curăță baza nu trebuie îndreptat niciodată spre baza reală.
- Fișierul `ci.yml` e doar numit; un începător nu poate scrie YAML-ul pentru `services: postgres` fără un schelet.
- „Require status checks to pass” nu spune că verificarea apare în listă abia după ce a rulat o dată, nici că adminul o poate ocoli.
- Verificarea cu „test stricat intenționat” nu spune cum îl strici și cum îl repari după.

**Cum ar trebui să arate:** Tichetul trebuie să meargă de la local la automat: instalezi pytest și ruff, scrii un test unitar pe răspunsul salvat, pregătești o bază de test separată, scrii testul de idempotență, rulezi totul local. Abia apoi muți aceleași comenzi într-un workflow GitHub Actions cu Postgres ca service container și legi bifa verde de protecția lui `main`. La fiecare pas spui ce output trebuie să vezi (`passed`, bifă verde/roșie).

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-111 · Programarea zilnică: jobul rulează singur în fiecare dimineață, cu loguri clare

**Probleme găsite:**

- Variantele A și B sunt date fără criterii de alegere: nu spune că cron-ul local cere laptop pornit și nu există nativ pe Windows, iar GitHub Actions nu poate ajunge la Docker-ul de pe laptop.
- „Postgres găzduit” și „GitHub Secrets” nu sunt explicate.
- Fusul orar e menționat, dar calculul nu e arătat (07:00 local → UTC, ora de vară).
- Nu spune că GitHub Actions acceptă acum și un fus orar explicit pentru `schedule`.
- „Loguri structurate” și „format care include `run_id`” nu au niciun exemplu de cod sau de linie de log.
- Nu spune cum testezi programarea fără să aștepți până a doua zi.
- Verificarea „după două dimineți” nu dă interogarea cu care verifici.

**Cum ar trebui să arate:** Tichetul trebuie să explice întâi cele două variante și când o alegi pe fiecare, apoi să configureze logurile, ca orice rulare automată să poată fi citită. Pentru fiecare variantă dă fișierul sau linia exactă, cum o testezi imediat (rulare manuală) și cum scrii ora în README în ambele fusuri. La final, verificarea se face cu o interogare clară pe `meta.pipeline_run`.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-112 · Incident: jobul de azi-noapte a picat la limita zilnică de apeluri

**Probleme găsite:**

- Nu explică ce e un incident, un postmortem „fără vinovați” sau un mock.
- Nu spune cu ce interogare citești eroarea și cum aduni dovezi pentru cauză (câte apeluri s-au făcut în ziua respectivă).
- Nu observă conflictul cu DE-104: acolo `429` e în lista de reîncercări automate, deci clientul ar mai trimite cereri care oricum nu pot reuși azi.
- „Contor de apeluri” și „limită proprie” nu au nici schema tabelului `meta.api_calls`, nici logica (numeri înainte de apel, oprești peste buget).
- Nu spune ce valoare are bugetul propriu și nici unde o ții; riscul e să inventezi o cifră.
- Testul cu mock e doar numit; un începător nu știe cum falsifici un răspuns HTTP.
- Mesajul pentru analistă și postmortemul n-au șablon.

**Cum ar trebui să arate:** Tichetul trebuie să urmeze ordinea reală a unui incident: citești eroarea → anunți → cauți cauza cu dovezi din bază → repari cauza (contor + buget + fără reîncercări la limită) → testezi cu mock → reiei rularea → scrii postmortemul. Fiecare pas are interogarea, codul sau șablonul lui. Analogia cu QRQC/8D îl ajută pe cititor să lege totul de ce știe deja.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-113 · Cerere nouă: adaugă viteza maximă a vântului, inclusiv pe istoric

**Probleme găsite:**

- „Migrare SQL versionată” nu e explicată și nu spune cum rulezi fișierul pe bază.
- Nu spune că upsert-ul și comparația `IS DISTINCT FROM` din DE-108 trebuie să includă noua coloană; altfel backfill-ul lasă coloana `NULL` la rândurile existente.
- „Backfill doar pentru noua coloană” e confuz: un apel aduce toate variabilele, iar upsert-ul completează coloana nouă.
- Nu spune cum verifici în browser că unitatea variabilei e `km/h` înainte să scrii cod.
- Testul nou are nevoie de un răspuns de exemplu care conține vântul; nu spune de unde vine.
- Nu amintește de calculul apelurilor și de bugetul zilnic din DE-112 înainte de un backfill pe tot istoricul.
- Verificarea „coloana are valori pe tot istoricul” nu dă interogarea.

**Cum ar trebui să arate:** Tichetul trebuie să arate ordinea sigură a unei schimbări de schemă: migrare → verifici sursa în browser → extragere → transformare → upsert → test → backfill → verificare cu SQL → contract. Fiecare pas spune fișierul exact și ce trebuie să vezi. Trebuie să explice clar de ce backfill-ul completează doar coloana nouă și ce se întâmplă dacă uiți comparația din DE-108.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 3 termeni noi explicați.

### DE-114 · Livrarea: view-uri pentru analiză, dashboard, documentație și predare

**Probleme găsite:**

- View, schema `mart`, funcție fereastră, Metabase, runbook: niciunul nu e explicat.
- „Funcții fereastră pentru medii” fără niciun exemplu SQL; abaterea față de media lunii nu e definită.
- „În Compose, host-ul bazei e numele serviciului” e corect, dar nu spune unde scrii asta (ecranul de conectare din Metabase) și de ce nu merge `localhost`.
- „Prospețime” nu e tradusă într-o interogare concretă.
- „Pornirea în 3 comenzi” nu are exemplu și nu spune cum se creează schemele la prima pornire.
- Runbook-ul nu are structură (simptom, cum verifici, ce faci).
- Demo-ul și fixarea repo-ului pe profil nu spun unde se fac și ce conțin.

**Cum ar trebui să arate:** Tichetul trebuie construit de la date spre oameni: view-uri în `mart` (cu SQL complet) → Metabase pornit și conectat → cardul de prospețime → graficele cu decizia scrisă sub fiecare → README → runbook cu structură fixă → test din folder gol → demo și profil. Fiecare termen nou e explicat o dată, iar verificarea finală e un test real: cineva pornește proiectul doar din README.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

## Proiectul 2 · Mid

### DE-201 · Kickoff: definește metricile împreună cu product owner-ul

**Probleme găsite:**

- Primul tichet din proiect, dar niciun pas nu spune unde se creează `docs/metrics.md`: repo-ul și proiectul uv nu există încă.
- Termeni folosiți fără explicație: stakeholder, prospețime, numărător/numitor, dicționar de date.
- Sub-pasul «Definește: curse_pe_zi, tarif_mediu…» dă doar numele; cititorul nu știe cum arată o definiție completă (nu există un șablon).
- La `procent_bacsis` scrie «verifică în dicționar», fără să spună ce coloană să caute (`tip_amount`, `payment_type`) și ce anume să verifice.
- La `curse_aeroport` nu se spune că există mai multe moduri de a recunoaște o cursă de aeroport, deci că e o decizie de luat.
- Nu se spune ce faci dacă nu ai un product owner real și cum notezi răspunsurile ca decizii.
- Verificarea («poate calcula fiecare metrică») nu are un mod concret de a fi făcută.

**Cum ar trebui să arate:** Tichetul ar trebui să înceapă cu crearea repo-ului, apoi să dea un șablon fix pentru o metrică (întrebare, numărător, numitor, filtre, coloană de timp, coloane sursă, decizii) și să arate exact ce cauți în dicționarul TLC pentru fiecare metrică. Ultimii pași: secțiunea de prospețime, întrebările deschise și un test simplu: poți scrie SQL-ul doar din definiție?

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-202 · Spike: profilează o lună reală de date cu DuckDB

**Probleme găsite:**

- Nu spune unde salvezi fișierul descărcat și că nu trebuie să ajungă în Git.
- `uv run jupyter lab` apare fără să explice ce e Jupyter și cum creezi notebook-ul în `notebooks/`.
- `DESCRIBE` și `SUMMARIZE` sunt date ca SQL brut, fără să arate cum rulezi SQL dintr-un notebook Python (`duckdb.sql`).
- Lipsește avertismentul despre calea relativă: notebook-ul rulează din `notebooks/`, deci fișierul e la `../data/…`.
- `count(*) FILTER (WHERE …)` are condițiile înlocuite cu «…»; mai ales «plecare în afara lunii» nu e evidentă.
- Parquet, DuckDB, profilare și spike nu sunt explicate.
- Nu există un șablon pentru `docs/profiling.md` și nici pasul de descărcare a lunii din 2025 cu care compari.

**Cum ar trebui să arate:** Pașii ar trebui să meargă în ordinea reală: descarci, pornești Jupyter, creezi notebook-ul, apoi rulezi pe rând schema, sumarul și numărătoarea anomaliilor, fiecare cu codul complet și cu ce trebuie să vezi. La final scrii concluziile într-un șablon fix (valoare măsurată + interogare) și verifici că notebook-ul rulează de la cap la coadă.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-203 · Design doc: straturile, modelul stea și ADR-urile

**Probleme găsite:**

- Modelul stea, granularitatea, ADR-ul și straturile raw/staging/marts nu sunt explicate.
- Nu există un șablon pentru `docs/design.md` și nici un exemplu de ADR; «0001-…md» nu spune cum se numesc fișierele.
- «Desenează diagrama» nu spune ce trebuie să apară în ea; Mermaid nu e explicat.
- Criteriile listează tabelele, dar nu și cheile prin care se leagă; granularitatea pentru `dim_zone` și `dim_date` lipsește.
- Strategia «o partiție = o lună de plecare» nu discută cursele care pleacă în afara lunii fișierului, deși DE-202 le numără.
- Verificarea cu taxiurile verzi e abstractă: niciun pas nu te pune să o exersezi.
- Nu se spune cum ajunge documentul la ședința de arhitectură (PR, status ADR).

**Cum ar trebui să arate:** Tichetul ar trebui să dea scheletul documentului și un șablon de ADR, apoi să ceară pe rând: straturile cu locul fizic al fiecăruia, diagrama Mermaid, un tabel cu granularitatea și cheile fiecărui tabel, strategia de încărcare și trei ADR-uri. Ultimul pas testează designul cu întrebarea despre taxiurile verzi și îl trimite la review printr-un PR.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-204 · Platforma locală: Airflow în Docker și folderul `lake/`

**Probleme găsite:**

- Nu spune de unde iei URL-ul exact al `docker-compose.yaml` și nici că versiunea Airflow apare în el; `<versiunea din compose>` rămâne un mister.
- `.env` cu `AIRFLOW_UID` apare fără explicație: ce e și ce valoare pui pe Windows sau Mac.
- «Adaugă un volum în secțiunea comună» presupune că știi blocul `x-airflow-common` și sintaxa YAML; nu există niciun fragment de cod.
- Lipsește pasul esențial: `Dockerfile`-ul nu e folosit până nu schimbi în compose `image:` cu `build: .`.
- Airflow, DAG, partiționarea Hive, montarea unui folder și Dockerfile nu sunt explicate.
- După `docker compose up -d` nu se spune ce trebuie să vezi: portul, utilizatorul și parola, starea «healthy».
- Verificarea «fișierul din lake e vizibil din worker» nu are nicio comandă.

**Cum ar trebui să arate:** Tichetul ar trebui să urmeze ordinea documentației oficiale (descărcare compose, foldere și `.env`, inițializare, pornire), cu cele două modificări proprii puse explicit, cu fragmente: montarea `lake/` în `x-airflow-common` și imaginea proprie (`Dockerfile` + `build: .`). Fiecare pas spune ce vezi, iar la final trei comenzi `docker compose exec` dovedesc că worker-ul vede lacul, DuckDB și dbt.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-205 · Ingestia lunară: verifică dacă luna există, descarc-o o singură dată, înregistreaz-o

**Probleme găsite:**

- Termenii HEAD, ETag, Content-Length, scriere atomică și manifest nu sunt explicați.
- Scrie «200 = există», dar nu spune ce răspunde serverul pentru o lună nepublicată (de exemplu 403, nu 404); un începător verifică 404 și scriptul greșește.
- Nu spune unde stă codul și cum e împărțit în funcții; nu e clar că același cod va fi apelat din Airflow.
- «A doua oară nu se descarcă nimic» nu are un mecanism: de unde știe scriptul ce a descărcat deja?
- Formatul manifestului (antet CSV, adăugare de rânduri) nu e arătat.
- Nu există nicio verificare a integrității descărcării (mărimea fișierului față de `Content-Length`).
- Nu se arată cum verifici că rularea pentru o lună viitoare se termină «fără eroare» (codul de ieșire).

**Cum ar trebui să arate:** Tichetul ar trebui să construiască scriptul funcție cu funcție, în ordinea logică: citirea manifestului, verificarea cu HEAD, descărcarea în `.part` cu verificarea mărimii, numărarea rândurilor și scrierea în manifest, apoi funcția care le leagă. La final, trei rulări cu rezultat clar: lună existentă, aceeași lună încă o dată, lună nepublicată.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-206 · Datele de referință: zonele de taxi, codurile TLC și vremea

**Probleme găsite:**

- Ordinea tichetelor nu se potrivește: `dbt seed` cere un proiect dbt, care se creează abia în DE-207; tichetul nu spune ce faci până atunci.
- Seed și dbt nu sunt explicate; nici unde e folderul `seeds/`.
- «Creează seeds/payment_type.csv din dicționar» nu arată formatul CSV și nici unde notezi sursa.
- Vremea: Proiectul 1 a făcut backfill de la 2024-01-01, dar raportul cere istoric din 2023; tichetul nu observă golul.
- Exportul vremii prin extensia `postgres` din DuckDB e doar numit, fără comenzi.
- Verificarea cere ca zonele fără corespondent să fie numărate, dar nu dă interogarea și nu spune că seed-ul conține și zone «Unknown» / «N/A».
- Seed-urile nu au teste de unicitate, deși un cod duplicat ar dubla cursele la join (DE-208).

**Cum ar trebui să arate:** Tichetul ar trebui să înceapă cu o trimitere clară la primii pași din DE-207 (scheletul dbt), apoi să aducă pe rând: CSV-ul de zone, cele două CSV-uri de coduri cu format arătat, documentarea sursei cu teste de unicitate și `dbt seed`. Urmează verificarea acoperirii zonelor cu o interogare dată și exportul vremii din Postgres, cu atenție la istoricul din 2023.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-207 · Proiectul dbt: legătura cu depozitul, pachetul `dbt_utils` și sursa de curse

**Probleme găsite:**

- Nu spune că pașii 1–3 au fost deja făcuți în DE-206 (instalare, `dbt init`, profil) și nici ce faci dacă i-ai făcut.
- `dbt init nyc_taxi` fără `--skip-profile-setup` pornește întrebări interactive; nu se spune ce răspunzi și nici unde ajunge profilul.
- Nu se spune ce faci cu modelele de exemplu create de `dbt init` și cu blocul `example:` din `dbt_project.yml`.
- Sursa e descrisă ca «view peste read_parquet(...) (de exemplu cu external_location sau un model de staging)»: două variante, fără să alegi una și fără YAML-ul concret.
- Termenii profil, sursă, adaptor, glob, pachet dbt și `hive_partitioning` / `union_by_name` nu sunt explicați.
- Prospețimea «~3 luni» nu are configurația: ce coloană măsoară dbt (`loaded_at_field`) și cum scrii 3 luni, când dbt cunoaște doar minute, ore și zile.
- Criteriul «`dbt source freshness` trece» nu spune că un WARN e rezultatul corect când lacul are doar luni vechi.
- Verificarea cere un model de test, dar nu arată modelul, comanda și cum aduni `row_count` din manifest.
- Nu se spune ce fișiere generate de dbt (`warehouse.duckdb`, `target/`, `dbt_packages/`) nu intră în Git.

**Cum ar trebui să arate:** Tichetul ar trebui să meargă pas cu pas, fiecare cu un rezultat vizibil: instalare, proiect curățat de exemple, profil verificat cu `dbt debug`, pachetul `dbt_utils`, apoi sursa scrisă complet în YAML și verificată cu o interogare. Prospețimea vine cu explicația alegerii coloanei și a pragului, iar la final un model temporar compară numărul de rânduri cu manifestul, înainte de PR.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-208 · Staging: nume clare, tipuri corecte, coduri traduse și curse semnalizate, nu șterse

**Probleme găsite:**

- «Creează `models/staging/stg_yellow_trips.sql`» nu spune ce conține fișierul; nu există niciun schelet de SQL.
- Staging, `snake_case`, coloană-semnal, cheie surogat și hash nu sunt explicate.
- «Regulile din DE-202 devin expresii CASE» nu spune care reguli, ce cod primește fiecare și ce se întâmplă când o cursă încalcă două reguli.
- Durata cursei nu are unitate (minute? secunde?) și nici formula.
- Decodarea prin seed-uri nu avertizează că un `inner join` ar pierde curse cu coduri lipsă din dicționar, exact ce cere analistul să nu se întâmple.
- «plus fișierul sursă» nu spune de unde vine numele fișierului (`filename=true`) și că o cale completă diferă între laptop și containerul Airflow, deci cheia s-ar schimba.
- Verificarea «suma pe `is_valid` e egală cu sursa» și verificarea unicității cheii nu au interogări.
- Diferența dintre o coliziune de cheie și un duplicat exact nu e explicată, deci cititorul nu știe ce decizie să ceară analistului.
- Numele cheii: designul (DE-203) spune `trip_key`, tichetele următoare folosesc `trip_id`; nimic nu le leagă.

**Cum ar trebui să arate:** Tichetul ar trebui să construiască modelul în straturi, fiecare cu SQL-ul lui și cu o verificare imediată: întâi lista regulilor cu codurile lor, apoi nume și tipuri, traducerea codurilor cu `left join`, semnalele, cheia surogat. La final două dovezi cu interogări date (nicio cursă pierdută, unicitatea cheii față de duplicatele exacte) și documentarea deciziei luate cu analistul.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-209 · Schema drift: acceptă coloanele noi, oprește-te la tipurile schimbate

**Probleme găsite:**

- Schema drift, contract dbt și `union_by_name` nu sunt explicate.
- «Compară DESCRIBE» nu spune pe ce fișiere (cele din lac sau cele din `data/`) și nici ce cauți în rezultat.
- «Adaugă `union_by_name=true`»: opțiunea e deja în sursa din DE-207, deci pasul pare de prisos; lipsește explicația a ce se întâmplă fără ea.
- Nu se spune că `cbd_congestion_fee` există în sursă doar dacă lacul are cel puțin o lună din 2025; fără ea, staging-ul care o cere pică.
- «Contract cu tipurile din design» nu arată YAML-ul și nu spune că trebuie listată fiecare coloană, cu numele tipurilor din DuckDB.
- Nu se arată cum verifici că un tip schimbat chiar pică build-ul și cum arată eroarea.
- Nu se explică faptul că un `cast` din staging ascunde o schimbare de tip la sursă, deci contractul singur nu ajunge.
- «Script care salvează schema fiecărei luni în manifest» nu spune unde, în ce format și ce face scriptul la o diferență (cod de ieșire).
- Lipsește politica scrisă: ce se tolerează și ce oprește build-ul.

**Cum ar trebui să arate:** Tichetul ar trebui să pornească de la o lună din 2025 adusă în lac și de la diferența văzută cu ochii tăi, apoi să arate efectul lui `union_by_name` cu o interogare. Urmează coloana nouă în staging, contractul cu YAML concret și o încercare de a-l strica intenționat. Partea a doua păzește intrarea: un script care păstrează schema fiecărei luni și iese cu eroare doar la schimbările periculoase, testat și pe un caz simulat, plus politica scrisă în design.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-210 · Tabelul de fapt `fct_trips`: încărcare incrementală, lună cu lună

**Probleme găsite:**

- „Model incremental”, „strategia delete+insert”, „date spine” și „variabila dbt” sunt folosite fără nicio explicație.
- Coloana `trip_month` apare din senin: nu se spune de unde vine și nici că trebuie adăugată în staging (care are contract din DE-209).
- Capcana cu luna fișierului vs luna plecării e pusă la final, deși e decizia de care depinde tot ticketul; nu se explică de ce o variantă poate șterge rânduri.
- Subpașii sunt fragmente de cod fără fișier: nu știi în ce fișier pui `config(...)` sau filtrul.
- `dim_zone` apare în criterii, dar lipsește din pași.
- Nu se spune cum numeri rândurile pe lună ca să compari cele două rulări și ce ar trebui să vezi.
- Nu se avertizează că `--full-refresh` ar lăsa tabelul cu o singură lună.

**Cum ar trebui să arate:** Întâi decizia (ce înseamnă „luna” unui rând) explicată cu un exemplu, apoi coloana în staging, modelul cu fișierul și configurația complete, dimensiunile, și la final un test de idempotență cu interogarea exactă de numărare. Fiecare termen nou (incremental, delete+insert, var, date spine) explicat într-o propoziție.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-211 · Mart-ul `mart_daily_demand`: cererea zilnică pe zone, lângă vreme

**Probleme găsite:**

- „Mart” și granularitatea „zi × cartier” nu sunt legate de coloane concrete (ce coloană e „cartierul”?).
- „Join pe dată cu vremea” nu spune pe ce coloană și nu avertizează despre fusul orar al zilei de vreme.
- Nu există un schelet de SQL: cititorul nu știe cum arată un `group by` cu metricile din DE-201.
- „Descrierea coloanelor în YAML” nu spune în ce fișier și în ce format.
- „Verificarea manuală a unei zile” nu spune cum: ce interogare, ce compari.
- Lipsește verificarea că granularitatea chiar e respectată (fără rânduri duble după join).

**Cum ar trebui să arate:** Pornește de la definițiile din `docs/metrics.md`, verifică tabelul de vreme, apoi dă un schelet de model cu filtrul de valid, agregarea și join-urile, fișierul YAML cu descrieri, și două verificări concrete: unicitatea pe zi × zonă și recalcularea unei zile din `fct_trips`.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 3 termeni noi explicați.

### DE-212 · Teste de date cu severitate: ce oprește livrarea și ce doar avertizează

**Probleme găsite:**

- Nu se explică ce e un test de date în dbt, diferența dintre testele generice și cele singulare, și ce înseamnă „interogare care întoarce rândurile greșite”.
- `severity`, `warn_if`, `error_if` sunt doar numite, fără sintaxă și fără ordinea în care dbt le aplică.
- Nu se spune de unde iei valorile pentru `accepted_values` și pragurile (riscul de a inventa cifre).
- „Rulează și citește raportul de teste” nu spune ce rezumat afișează dbt și ce se întâmplă cu modelele de după un test picat.
- Criteriul „când strici intenționat o regulă” nu spune cum o strici în siguranță.
- Testul „fiecare zi a lunii are rânduri” nu are nicio indicație de construcție.

**Cum ar trebui să arate:** Începe cu un tabel regulă → test → severitate → motiv, apoi arată YAML-ul exact pentru testele generice, cele două teste singulare complete, sintaxa pragurilor cu pragul ales de cititor, și o rulare în care strici intenționat un test ca să vezi că pică exact acela.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-213 · DAG-ul lunar în Airflow: așteaptă fișierul, încarcă, construiește, verifică

**Probleme găsite:**

- „TaskFlow”, „sensor”, „mode reschedule”, „data_interval” sunt folosite fără explicație, deși sunt concepte noi.
- Nu se spune că, în Airflow 3, un orar cron simplu (ca `@monthly`) are interval de date de lățime zero, deci „luna din `data_interval`” nu funcționează fără un timetable cu intervale.
- Lipsește pasul în care proiectul dbt devine vizibil în containere și căile relative (lac, `warehouse.duckdb`) funcționează acolo.
- Nu se spune cum declanșezi DAG-ul pentru o lună anume, nici cum verifici ce lună a procesat.
- Valorile pentru `poke_interval` și `timeout` nu sunt discutate deloc: cât aștepți, de ce.
- „Testează un eșec (oprește baza)” nu spune ce bază, cum, și ce ar trebui să vezi în interfață.
- Notificarea la eșec apare în criterii, dar nu și în pași.

**Cum ar trebui să arate:** Pașii ar trebui să urmeze ordinea construcției: montezi proiectul, scrii scheletul DAG-ului cu timetable-ul lunar și luna calculată din interval, adaugi sensorul, apoi taskurile și notificarea. Apoi îl testezi în trei situații (lună publicată, lună nepublicată, eșec), iar pentru fiecare spui exact ce vezi în interfață și în log.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-214 · Backfill: încarcă istoricul din 2023 până la ultima lună publicată

**Probleme găsite:**

- „Backfill” și „paralelism limitat” nu sunt explicate; nu se spune comanda exactă din Airflow 3.
- Nu se menționează că DuckDB acceptă un singur proces care scrie în fișier, deci paralelismul trebuie limitat tocmai la pașii care scriu.
- „Ultima lună publicată” nu spune cum o afli.
- „Urmărește memoria și discul cu `docker stats`” nu spune ce coloane citești și că discul nu apare acolo.
- Nu se spune de unde iei durata pe lună și ce coloane are tabelul din `docs/operations.md`.
- Nu se explică cum reiei un backfill oprit la jumătate.

**Cum ar trebui să arate:** Întâi pregătirea (ultima lună, spațiul pe disc, pool-ul pentru DuckDB), apoi comanda de backfill explicată flag cu flag, urmărirea resurselor, tabelul de măsurători cu coloane clare, verificarea completitudinii și rularea din nou a unei luni. Fiecare număr notat vine din măsurătoarea cititorului.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 3 termeni noi explicați.

### DE-215 · Incident: sursa a republicat o lună

**Probleme găsite:**

- „Reconciliere” și „postmortem” nu sunt explicate; nici legătura cu manifestul din DE-205.
- Nu există un schelet pentru comparația `ETag` / `Content-Length`, deși e inima ticketului.
- Nu se spune că arhiva trebuie pusă în afara globului citit de dbt, altfel luna veche se citește de două ori.
- „Declanșează DAG-ul doar pentru luna afectată” nu spune cum (în Airflow: Clear pe rularea lunii) și nici că ingestia trebuie să știe că luna se descarcă din nou.
- „Comunică impactul (măsurat)” nu spune cum măsori diferența înainte/după; lipsește salvarea cifrelor vechi înainte de reprocesare.
- Simularea din verificare nu apare în pași.

**Cum ar trebui să arate:** Funcția de comparație cu schelet, DAG-ul săptămânal care o rulează, apoi pașii de reacție în ordinea în care îi faci: salvezi cifrele de acum, arhivezi fișierul vechi, reprocesezi doar luna și măsori diferența. La final testezi totul cu un incident simulat și scrii postmortem-ul și mesajul pentru analist.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-216 · Cerere: „dashboard-ul e lent”. Măsoară, găsește cauza, repară, măsoară din nou

**Probleme găsite:**

- Nu se spune care e „interogarea lentă” și de unde o iei: cererea analistului e doar „graficul pe 2 ani”, fără SQL.
- `EXPLAIN ANALYZE` e doar numit: nu se spune unde îl rulezi, ce afișează și ce cauți în rezultat.
- Cele trei variante („materializare `table`, mart lunar, filtre pe partiție”) sunt înșirate fără să explice când ajută fiecare și cum verifici dacă ți se aplică (de exemplu, dacă mart-ul e view sau tabel).
- „Măsoară de 3 ori și notează mediana” nu spune cu ce unealtă măsori și de ce mediana, nu media.
- Lipsește verificarea esențială: optimizarea nu are voie să schimbe cifrele. Nicăieri nu se compară rezultatul înainte și după.
- Nu se avertizează că un mart mai agregat nu poate face media mediilor sau a procentelor.
- Criteriul „aceeași mașină” nu spune ce înseamnă în practică (aceleași condiții, fără alte procese grele).

**Cum ar trebui să arate:** Întâi fixezi interogarea exactă într-un fișier și un script mic care o rulează de 3 ori și afișează mediana. Apoi citești planul cu `EXPLAIN ANALYZE` ca să vezi unde se duce timpul, și încerci variantele pe rând, fiecare cu condiția în care ajută, cu măsurare și cu verificarea că rezultatul e identic. La final, un tabel înainte/după în PR.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-217 · CI pentru dbt: lint pe SQL, `dbt build` pe o lună la fiecare PR și reguli de review

**Probleme găsite:**

- SQLFluff, templater-ul dbt și pre-commit sunt folosite fără explicație; nu se spune ce face fiecare și prin ce diferă de ruff.
- Subpașii sunt fragmente: `.sqlfluff` nu are conținut complet, nu se spune unde stă fișierul și nici că modelele cu `var('month')` nu se compilează fără o valoare.
- „În CI descarcă o singură lună mică” nu spune cum și ignoră faptul că vremea vine dintr-un Postgres local care nu există în CI.
- Nu există fișierul de workflow complet, nici ordinea pașilor din job (`dbt deps` înainte de SQLFluff).
- Template-ul de PR e doar numit, fără conținut și fără regulile de review promise în titlu.
- „Status checks obligatorii” nu spune unde se activează și că verificarea apare în listă abia după prima rulare.
- Verificarea (PR care pică pe sqlfluff, PR care pică pe `dbt build`) nu spune cum provoci intenționat fiecare eșec.

**Cum ar trebui să arate:** Mergi de la local la automat: instalezi uneltele, configurezi SQLFluff complet și repari ce găsește, legi aceleași verificări de commit prin pre-commit, scrii template-ul de PR cu regulile de review. Abia apoi faci workflow-ul cu o lună reală și un fișier de vreme pus în repo, îl faci obligatoriu pe `main` și demonstrezi cu două PR-uri stricate intenționat că pică exact unde trebuie.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-218 · Livrarea: mart-ul în Postgres pentru Metabase, dashboard-ul, documentația dbt și runbook-ul

**Probleme găsite:**

- „Serving”, Metabase, `dbt docs` și runbook sunt folosite fără explicație; nu se spune de ce copiezi mart-ul în alt Postgres în loc să-l citești direct din DuckDB.
- Nu se spune unde rulează Postgres-ul de serving și Metabase (ce servicii, ce porturi) și cum se văd între ele și cu Airflow.
- „Upsert pe zi × cartier” nu are nici tabelul cu cheie primară, nici codul taskului; extensia `postgres` din DuckDB e doar numită.
- „Construiește dashboard-ul” nu spune cum conectezi Metabase la baza de date, cum faci o întrebare SQL și cum adaugi textul sub grafic.
- „Curse pe vreme ploioasă vs uscată” nu definește ce e o zi ploioasă și nu avertizează că mediile și procentele pe mai multe rânduri nu se fac cu `avg`.
- `dbt docs serve` ar porni pe portul 8080, deja ocupat de Airflow; nu se spune nici că modelele cu `var('month')` cer `--vars` și la generarea documentației.
- Runbook-ul nu are structură: nu se spune ce conține fiecare scenariu (simptom, verificare, acțiune, comunicare).

**Cum ar trebui să arate:** Explici întâi de ce separi depozitul de serving, apoi construiești în ordine: serviciile în Docker, tabelul de serving cu cheie și un utilizator doar de citire pentru Metabase, taskul de export la capătul DAG-ului cu o verificare de numărare. Apoi dashboard-ul pas cu pas în Metabase, documentația dbt cu dashboard-ul în lineage și un runbook cu același șablon pentru fiecare incident.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

## Proiectul 3 · Senior

### DE-301 · Cerința: monitorizare live a editărilor de pe Wikipedia, cu SLO-uri măsurabile

**Probleme găsite:**

- Termenii „SLO” și „p95” sunt folosiți fără nicio explicație; un începător nu știe ce e o percentilă sau diferența dintre o măsurătoare și o țintă.
- Nu spune unde se creează documentul (nu există încă un repository sau folder de proiect) și nici cum arată un SLO scris corect.
- Criteriul cere „metrica și locul unde o vei măsura”, dar locurile (panoul de prospețime, verificarea de goluri, comparația gold–silver) apar abia în tichete viitoare și nu sunt numite.
- „Rata curentă comparată cu nivelul ei obișnuit, cu volum minim” rămâne abstract: nu e dat un exemplu de formulă și nu se explică de ce e nevoie de volum minim.
- Exemplul „p95 sub 60 de secunde” nu spune că e doar o țintă propusă, de confirmat după măsurători.
- „Trimite documentul la review” nu spune cum (branch, Pull Request).

**Cum ar trebui să arate:** Tichetul ar trebui să explice întâi ce sunt SLI, SLO și p95 cu o comparație din calitate (toleranță și instrument de măsură), apoi să dea un schelet de `docs/requirements.md` cu un tabel SLO în patru coloane. Regula de alertă trebuie arătată ca formulă cu parametri (k, volum minim) lăsați explicit pentru DE-312, iar fiecare SLO legat de tichetul în care se măsoară.

**Acum:** 6 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-302 · Spike: conectează-te la EventStreams și măsoară debitul real

**Probleme găsite:**

- SSE, `Last-Event-ID`, offset, evenimente canary și „spike” sunt folosite fără explicație.
- Comanda `curl` nu explică opțiunea `-A`, nu spune că emailul trebuie înlocuit cu al tău și nu descrie ce ar trebui să apară pe ecran.
- „Observă linia `id:`” nu spune de ce contează (e poziția de reluare) și nu există niciun pas care să încerce parametrul `since`, deși e cerut în criterii.
- Pasul cu scriptul `requests-sse` nu spune cum pregătești proiectul Python, nu dă un schelet și nu explică cum calculezi media și maximul.
- Nota de descoperire nu are nume de fișier și nici o structură; nu e clar unde se notează cifrele.
- Lista de câmpuri nu spune unde găsești tipurile în schemă și nici că unele câmpuri (de exemplu `length`) nu apar la toate evenimentele.

**Cum ar trebui să arate:** Tichetul ar trebui să meargă de la simplu la complex: întâi vezi fluxul cu `curl`, apoi înțelegi `id:` și încerci `since`, apoi alegi câmpurile din schemă și abia la final rulezi un script de măsurare dat ca schelet. Fiecare pas trebuie să spună ce apare pe ecran, iar nota de descoperire să aibă un fișier și secțiuni fixe.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-303 · Design doc, ADR-uri și contractul de date

**Probleme găsite:**

- „Design doc”, „ADR”, „at-least-once”, „contract de date” nu sunt explicate.
- „Desenează fluxul” nu spune cu ce unealtă sau în ce fișier; linkul Mermaid există, dar nu e legat de pas.
- Nu se arată cum arată un ADR (secțiunile lui) și nici ce alternative realiste ar putea fi respinse.
- Criteriul „unde stă starea fiecărei componente” presupune că știi ce e „starea”; nu e dat niciun exemplu.
- Verificarea „ce se întâmplă dacă pică 1 oră” nu are niciun pas care să te ghideze să o scrii.
- Contractul nu are fișier, format sau exemplu de rând, iar regula pentru evenimentele invalide nu e legată de DLQ (DE-306) și carantină (DE-309).

**Cum ar trebui să arate:** Tichetul ar trebui să dea câte un schelet pentru fiecare livrabil: diagrama Mermaid, tabelul „ce ține minte fiecare componentă și unde”, lista „dacă pică 1 oră”, șablonul ADR și tabelul contractului. Fiecare termen nou trebuie explicat într-o frază, iar alternativele respinse sugerate ca exemple concrete.

**Acum:** 6 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-304 · Kafka local în Docker, cu o interfață web pentru inspecție

**Probleme găsite:**

- Kafka, topic, partiție, offset, KRaft, ZooKeeper și retenție apar fără nicio explicație.
- „Adaugă serviciile în `docker-compose.yml`” fără niciun conținut: configurarea KRaft are multe variabile, pe care un începător nu le poate ghici.
- Nu explică de ce Kafka are nevoie de două adrese (una pentru programele de pe calculator, una pentru containere), deci Kafka UI nu se va conecta.
- Comanda de creare are `N` și `retention.ms=…` fără nicio regulă de alegere și nu spune că trebuie rulată în container.
- „Justificat de debitul măsurat” nu explică legătura dintre debit și partiții.
- Nu spune la ce adresă se deschide interfața și ce ar trebui să vezi acolo.

**Cum ar trebui să arate:** Tichetul ar trebui să dea fișierul Compose complet, pornit din exemplul oficial Apache Kafka, explicând cele două „uși” (9092 pentru calculator, 19092 pentru containere). Alegerea partițiilor și a retenției trebuie să fie un pas de raționament scris în design înainte de comanda de creare, iar fiecare comandă să aibă rezultatul așteptat.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-305 · Producer-ul: din SSE în Kafka, fără pierderi la reconectare

**Probleme găsite:**

- Producer, `acks=all`, idempotență, callback de livrare și checkpoint nu sunt explicate.
- Pașii sunt fragmente („În callback-ul de livrare actualizezi ultimul ID confirmat”) fără niciun schelet de cod; nu se înțelege cum se leagă SSE de Kafka.
- Nu se explică capcana ordinii confirmărilor între partiții; o soluție simplă și sigură (flush înainte de salvare) lipsește.
- „Oprire curată” nu spune cum prinzi semnalul `kill` și de ce contează.
- Testul de goluri și duplicate nu spune cu ce unealtă numeri goluri sau duplicate în Kafka.
- Nu spune unde se salvează checkpoint-ul și nici cum rulezi producer-ul.

**Cum ar trebui să arate:** Tichetul ar trebui construit în bucăți mici de cod: configurarea producer-ului, funcțiile de checkpoint (flush, apoi scriere atomică), bucla principală, apoi un script separat care numără duplicatele și evenimentele pe minut. Testul de oprire trebuie dat ca secvență exactă de comenzi în două terminale, cu ce înseamnă „fără goluri” în rezultatul scriptului.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-306 · Validare și dead-letter queue (DLQ)

**Probleme găsite:**

- DLQ, antet Kafka și validarea cu jsonschema sau pydantic sunt folosite fără explicație; nu se spune care dintre cele două să alegi.
- Nu se arată unde intră validarea în codul producer-ului din DE-305.
- „Expune contorul (log sau metrică)” e vag: ce contor, cât de des, unde îl vezi.
- Verificarea cere „trimiți manual un mesaj invalid în fluxul de test”, dar nu există un flux de test și nu se spune cum injectezi mesajul.
- Nu se spune cum vezi antetul `reject_reason` în Kafka.

**Cum ar trebui să arate:** Tichetul ar trebui să aleagă o variantă (un model pydantic cu câmpurile din contract), să arate funcția `handle_event` care decide între topicul principal și DLQ și să o lege de bucla existentă. Testul trebuie să fie un script mic care trimite două mesaje stricate prin aceeași funcție, iar rezultatul să fie verificat în Kafka UI.

**Acum:** 6 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 3 termeni noi explicați.

### DE-307 · Mediul Spark cu Delta Lake, în versiuni compatibile

**Probleme găsite:**

- Spark, PySpark, Delta Lake și „pachetul Kafka pentru Spark” nu sunt explicate; nu se spune de ce e nevoie de Java.
- „Alege versiunile din tabelul de compatibilitate” nu dă niciun exemplu de pereche și nu leagă alegerea de documentația Spark 3.5 folosită în DE-308.
- `uv add pyspark==… delta-spark==…` lasă versiunile goale și nu spune cum verifici ce s-a instalat.
- `spark_session.py` e doar numit: lipsesc configurările Delta, numele exact al pachetului Kafka și sufixul de versiune Scala.
- Testul nu are cod, nu spune cum rulezi și nu avertizează că prima pornire descarcă pachete.
- `DESCRIBE HISTORY` apare doar în verificare, fără să se arate cum îl rulezi sau ce înseamnă „o versiune”.

**Cum ar trebui să arate:** Tichetul ar trebui să meargă liniar: verifici Java, alegi o pereche concretă din tabelul Delta, instalezi și afișezi versiunile, apoi scrii o funcție `get_spark` completă și un test de 6 linii. Fiecare pas spune ce apare pe ecran, inclusiv folderul `_delta_log` care dovedește că tabelul e Delta.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-308 · Bronze: din Kafka în Delta, fără nicio transformare

**Probleme găsite:**

- Structured Streaming, micro-batch, `trigger`, checkpoint Spark și stratul „bronze” nu sunt explicate.
- Pașii sunt bucăți de API (`readStream.format("kafka")`, `writeStream…`) fără un fișier complet și fără ordinea în care se scriu.
- Lista de coloane cere „`value` ca text” fără să spună că Kafka livrează octeți care trebuie convertiți.
- Nu se explică faptul că `startingOffsets=earliest` contează doar la prima pornire; după aceea decide checkpoint-ul.
- Verificarea golurilor „cu `lag()`” nu are interogare și nici rezultatul așteptat.
- Nu spune cum rulezi jobul, cât stă pornit și unde vezi că scrie.

**Cum ar trebui să arate:** Tichetul ar trebui să construiască `jobs/bronze.py` în trei bucăți (citire, coloane, scriere), să explice ce face checkpoint-ul la repornire și să dea un script de verificare cu interogarea `lag()` gata scrisă. Testul de oprire și repornire trebuie descris ca secvență de comenzi, cu rezultatul așteptat: rânduri în creștere, zero goluri, zero repetări.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-309 · Silver: parsare, timpul evenimentului și deduplicare

**Probleme găsite:**

- Timpul evenimentului, watermark, starea în streaming și carantina sunt concepte grele, folosite fără explicație.
- „`from_json` cu schema contractului” nu arată schema Spark și nici cum se mapează câmpurile imbricate (`meta.id`, `length.new`).
- Nu se spune cum detectezi rândurile care „nu se parsează”, nici unde merge carantina.
- `dropDuplicatesWithinWatermark(["event_id"])` folosește o coloană care nu a fost creată în niciun pas.
- Testul „publici același eveniment de două ori” nu spune cum publici manual un mesaj în Kafka și nici că trebuie ales un eveniment recent, din interiorul watermark-ului.
- Măsurarea întârzierii nu are interogare și nici explicația legăturii cu cele 10 minute de watermark.

**Cum ar trebui să arate:** Tichetul ar trebui să explice întâi diferența dintre timpul evenimentului și timpul de procesare, apoi să construiască jobul pas cu pas: schema, parsare, separarea carantinei, coloanele normalizate, watermark cu deduplicare și scriere. Testul de duplicat trebuie făcut din Kafka UI cu un mesaj recent și verificat cu un script care numără același ID în bronze și în silver.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-310 · Gold: agregatele de activitate pe minut și pe oră

**Probleme găsite:**

- Fereastra de timp (`window`), modul de ieșire `update`, `foreachBatch` și `MERGE` sunt folosite fără explicație; un începător nu știe de ce nu poate scrie simplu în Delta cu append.
- Pașii sunt bucăți de API (`groupBy(window(...))`) fără un fișier complet, fără ordinea în care se scriu și fără comanda de rulare.
- Metricile nu sunt definite precis: nu se spune ce înseamnă „editare” (fluxul conține și evenimente `log` și `categorize`), cum se calculează procentul de boți sau diferența absolută de lungime.
- „Top pagini editate pe oră, ca tabel separat” nu spune cum faci un clasament pe un stream, deși Spark nu permite `row_number()` direct pe un stream.
- Criteriul cu evenimentele întârziate nu are niciun test: cititorul nu știe cum produce un eveniment întârziat și ce ar trebui să vadă.
- Verificarea batch („recalculezi metricile din silver”) nu are interogare, nu spune cum alegi minutul (unul deja închis de watermark) și nici cum compari cele două rezultate.

**Cum ar trebui să arate:** Tichetul ar trebui să explice întâi ce e o fereastră de un minut și de ce rezultatele se actualizează (update + MERGE), apoi să construiască `jobs/gold.py` în trei bucăți: agregarea, funcția de MERGE și pornirea celor trei scrieri. Urmează trei verificări concrete, fiecare cu script și rezultat așteptat: un eveniment întârziat publicat din Kafka UI, comparația batch cu silver pe un minut închis și interogarea de top pagini.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-311 · Serving în PostgreSQL și dashboard live în Grafana

**Probleme găsite:**

- Nu explică ce e un tabel de serving și de ce dashboard-ul nu citește direct din Delta.
- „Adaugă `postgres-serving` și `grafana` în Compose” nu dă configurarea, porturile (5432 poate fi ocupat din proiectele anterioare) și nici volumele care păstrează datele.
- Tabelul are doar cheia; lipsesc coloanele, tipurile și locul în care rulezi SQL-ul.
- `INSERT … ON CONFLICT DO UPDATE` în `foreachBatch` nu arată cum ajung rândurile din Spark în PostgreSQL (biblioteca, conexiunea) și nici capcana orelor: PySpark întoarce ore fără fus orar.
- Conectarea Grafana și construirea panourilor nu au niciun detaliu: adresa, datele de login, câmpurile sursei, interogările SQL ale panourilor, auto-refresh-ul.
- Panoul de prospețime nu e definit: ce se măsoară, cum se compară cu SLO-ul din DE-301 și unde se vede pragul.
- „Atribuirea sursei” și „sub fiecare panou scrie ce decizie susține” nu spun unde în Grafana se scriu.

**Cum ar trebui să arate:** Tichetul ar trebui să meargă în ordinea fluxului de date: pornești PostgreSQL și Grafana, creezi tabelele de serving, scrii funcția de upsert, o legi în jobul gold și verifici rândurile în PostgreSQL. Apoi construiești dashboard-ul panou cu panou, cu interogarea SQL dată, cu descrierea deciziei în câmpul Description, cu panoul de prospețime legat de SLO și cu atribuirea sursei într-un panou de text.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-312 · Alerta pentru valuri de editări, cu prag ales din date

**Probleme găsite:**

- „Nivelul obișnuit”, „k” și „volum minim” apar fără explicație; nu e clar ce e mediana și de ce nu media.
- Nu spune unde rulezi interogările (DBeaver sau psql pe `postgres-serving`) și nici cum arată interogarea pentru nivelul obișnuit sau pentru simulare.
- „Simulează regula pe istoric” e un singur fragment, deși e partea grea: cum numeri alertele pe istoric pentru mai multe valori ale lui k?
- „Creează regula în Grafana Alerting” sare peste tot: ce sursă, ce interogare, cum alertezi separat pe fiecare wiki, ce e pending period.
- Contact point-ul Telegram cere un bot token și un chat ID; nu se spune de unde le iei.
- Nu avertizează că ultimul minut din serving e încă incomplet și trage rata în jos.

**Cum ar trebui să arate:** Pornește de la datele pe care le ai (cât istoric există), apoi calculează nivelul obișnuit cu o interogare dată, simulează regula pentru câteva valori ale lui k și alege una pe baza tabelului rezultat. Abia apoi construiește contact point-ul și regula în Grafana, cu ecranele și câmpurile numite, și termină cu un test care se vede.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-313 · Observabilitate: lag, debit și prospețime într-un singur dashboard

**Probleme găsite:**

- Prometheus, exporter, scrape, consumer lag și PromQL sunt folosite fără nicio explicație.
- Lipsește un detaliu esențial: Spark nu salvează offset-urile în Kafka, deci kafka-exporter nu poate vedea singur lag-ul jobului Spark. Cine urmează pașii ajunge la un panou gol.
- „Prospețimea fiecărui strat” nu spune cum se măsoară pentru tabelele Delta.
- Nu există fișierul `prometheus.yml`, nici fragmentul de Compose, nici interogările PromQL pentru panouri.
- „Lag în creștere pentru mai mult de câteva minute” nu e o regulă: nu spune ce prag și ce perioadă de așteptare.
- Nu spune cum verifici că Prometheus chiar citește datele (pagina Targets).

**Cum ar trebui să arate:** Explică întâi ce e Prometheus și ce măsoară fiecare metrică, apoi pune pașii în ordinea în care se văd rezultatele: Compose, configurația, verificarea în Prometheus, scriptul care face vizibil lag-ul Spark, panourile, alertele. Testul cu jobul oprit trebuie descris cu ce vezi pe ecran în fiecare moment.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-314 · Mentenanța tabelelor Delta: compactare zilnică și curățare

**Probleme găsite:**

- OPTIMIZE, VACUUM, „fișiere mici” și time travel nu sunt explicate pentru cine n-a mai folosit Delta Lake.
- Nu spune unde rulezi `DESCRIBE DETAIL` și ce coloane citești din rezultat.
- „Alege retenția conștient” fără criteriile de alegere: legătura cu time travel (DE-317) și cu joburile de streaming oprite (DE-316).
- DAG-ul Airflow ar rula într-un container care nu are Java și Spark; pasul acesta lipsește complet.
- Nu avertizează că OPTIMIZE pe gold poate intra în conflict cu MERGE-ul jobului de streaming.
- Nu spune cum arată „înainte și după” și unde le notezi.

**Cum ar trebui să arate:** Întâi faci totul de mână pe un tabel (măsori, compactezi, măsori, verifici că datele sunt aceleași), apoi alegi retenția cu argumente scrise, apoi automatizezi. Pașii de automatizare trebuie să includă imaginea Airflow care poate rula Spark și DAG-ul complet, nu doar „pune pașii într-un DAG”.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-315 · Incident: EventStreams răspunde cu 403

**Probleme găsite:**

- „Reproduce: o cerere fără User-Agent” nu spune cum: ce comandă, ce răspuns ar trebui să vezi.
- Nu spune cum găsești cauza în cod (istoricul Git, actualizarea unei biblioteci) și nici cum arată un User-Agent corect după politica Wikimedia.
- „Un mock de server care verifică antetul” e jargon fără exemplu: ce bibliotecă, cum arată testul, cum dovedești că pică fără antet.
- Verificarea golurilor „pe minute în silver” nu spune cum găsești minutele lipsă (un minut fără evenimente nu apare deloc într-un `GROUP BY`).
- Postmortem și runbook apar pentru prima dată fără explicație și fără un model de fișier.
- Lipsește pasul de a nota orele (început, detectare, reparare) în timp ce lucrezi, deși cronologia postmortem-ului depinde de ele.

**Cum ar trebui să arate:** Tichetul trebuie să urmeze firul unui incident real: confirmi simptomul, reproduci cu o comandă exactă, găsești cauza, repari cu un test care pică dacă problema revine, recuperezi datele și dovedești că nu lipsește niciun minut. La final scrii postmortem-ul și pasul din runbook, cu un model de secțiuni.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-316 · Incident: producer-ul a stat oprit două ore

**Probleme găsite:**

- Nu spune cum afli exact intervalul lipsă și dacă mai e în fereastra de istoric a sursei.
- Parametrul `since` apare fără format și fără explicația de când îl folosești în locul checkpoint-ului.
- „Deduplicarea absoarbe suprapunerea” și „gold se recalculează” sunt afirmate, dar nu spune cum verifici că s-a întâmplat.
- `restart: unless-stopped` nu ajunge singur: Docker trebuie să pornească la boot, iar fișierul de checkpoint trebuie să fie pe un volum care supraviețuiește repornirii.
- Nu se menționează că joburile Spark pornite din terminal nu repornesc nici ele automat.
- Lipsește postmortem-ul, deși DE-321 îl cere legat din runbook.

**Cum ar trebui să arate:** Pașii trebuie să meargă de la diagnostic (ce interval lipsește, cât timp mai ai) la recuperare (checkpoint sau `since`, cu formatul exact), la verificare (minute fără goluri, zero duplicate, gold egal cu silver) și abia apoi la prevenire (repornire automată testată) și documentare.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-317 · Reprocesare după un bug în gold

**Probleme găsite:**

- replaceWhere, time travel și `versionAsOf` apar fără explicație.
- Nu spune cum stabilești intervalul afectat (de când a intrat bug-ul în producție).
- Testul pe „un DataFrame mic” nu are exemplu și nu spune că logica de agregare trebuie scoasă într-o funcție ca să poată fi testată.
- Nu avertizează că jobul gold de streaming trebuie oprit cât rescrii, altfel MERGE-ul lui poate intra în conflict cu rescrierea.
- Lipsește complet actualizarea tabelului din Postgres: dashboard-ul ar arăta în continuare valorile greșite.
- Nu spune cum găsești numărul versiunii N și cum dovedești că s-au schimbat doar rândurile din interval.

**Cum ar trebui să arate:** Pornește de la dovada bug-ului în date, apoi fă logica testabilă, scrie testul care pică, repară. Rescrierea trebuie descrisă cu ordinea sigură: oprești jobul, notezi versiunea, rescrii intervalul, compari cu time travel, repornești și actualizezi serving-ul. La final, un mesaj clar către echipă.

**Acum:** 9 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-318 · Schimbare de schemă la sursă: ce acceptăm și ce oprim

**Probleme găsite:**

- Evoluția de schemă, `mergeSchema` și diferența compatibil/incompatibil nu sunt explicate.
- Nu spune cum afli că a apărut un câmp nou: `from_json` ignoră pur și simplu câmpurile necunoscute, deci fără un pas special nu vezi nimic.
- „Validare și carantină pentru tipuri incompatibile” nu spune cum detectezi un tip schimbat după parsare (câmpul devine null).
- Panoul cu versiunile `$schema` are nevoie de date în Postgres; nu spune de unde vin.
- Testul cu „evenimente injectate” nu spune cum le construiești, cum le trimiți în topic și că trebuie să aibă `meta.id` nou, altfel deduplicarea le elimină.
- Nu avertizează că jobul gold, care citește silver ca stream, se oprește când schema silver se schimbă și trebuie repornit.

**Cum ar trebui să arate:** Întâi scrii regula (ce e compatibil, ce nu), apoi faci schimbările vizibile în silver și pe un panou, apoi tratezi cele două cazuri în cod. Testul trebuie descris complet: topic de test, evenimente construite dintr-un eveniment real, comanda de trimitere și ce trebuie să apară în silver, în carantină și în alertă.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 4 termeni noi explicați.

### DE-319 · Test de încărcare prin reluarea istoricului

**Probleme găsite:**

- Nu spune ce anume măsori: debitul producer-ului (limitat de rețea și de serviciu) și debitul Spark sunt lucruri diferite și trebuie separate.
- „Latența p95” într-o reluare de istoric nu are sens ca timp de la eveniment la dashboard (evenimentele au deja ore); nu spune ce latență se măsoară.
- Nu spune cum citești la final debitul și duratele batch-urilor, nici unde le găsești în Spark UI.
- Fiecare rulare ar reciti istoricul de la Wikimedia, contrar avertismentului din capcană; lipsește ideea de a umple topicul o singură dată și de a-l refolosi.
- „Schimbă o setare odată” fără să spună că `spark.sql.shuffle.partitions` nu se poate schimba pe un checkpoint existent și că fiecare rulare are nevoie de căi noi.
- Nu spune cum arată tabelul din `docs/capacity.md`.

**Cum ar trebui să arate:** Separă clar cele două faze: umplerea unui topic de test o singură dată, cu grijă față de serviciul public, apoi rulări repetate ale procesării pe datele din Kafka. Dă un script care măsoară singur debitul și p95 a duratei batch-urilor, un model de tabel și regula „o singură schimbare pe rulare, cu checkpoint nou”.

**Acum:** 7 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-320 · Opțional: infrastructura în cloud ca cod, cu Terraform, buget și fără chei în GitHub

**Probleme găsite:**

- Terraform, infrastructura ca cod, starea Terraform (state), rolul IAM și OIDC apar fără nicio explicație, deși cititorul nu le-a folosit niciodată.
- „Creează contul AWS, activează MFA” nu spune că după MFA nu mai lucrezi cu utilizatorul root și nici cum se autentifică AWS CLI pe laptop fără chei permanente.
- Lipsește complet starea Terraform: dacă rămâne doar pe laptop, `terraform plan` din CI nu o vede și propune să creeze totul de la zero. Nu spune unde se păstrează starea și că fișierele de stare nu intră în Git.
- „`infra/main.tf` cu bucket-ul și setările de securitate” nu arată cum arată resursele: în provider-ul AWS actual, versionarea, criptarea și blocarea accesului public sunt resurse separate.
- „Rolul IAM pentru OIDC” nu spune ce permisiuni primește rolul, cum îl legi de un singur repo și unde pui ARN-ul rolului în GitHub.
- Nu spune ordinea: rolul trebuie să existe înainte ca workflow-ul să poată rula, deci primul `apply` e local.
- „`terraform destroy` la final” nu spune că un bucket cu fișiere nu se poate șterge fără `force_destroy`, nici cum verifici că în cont n-a mai rămas nimic (inclusiv bucket-ul de stare).

**Cum ar trebui să arate:** Tichetul ar trebui să meargă în ordinea în care apar riscurile: întâi siguranța contului (MFA, buget), apoi uneltele și autentificarea fără chei, apoi locul stării Terraform, abia apoi codul pentru bucket, rolul OIDC și workflow-ul. Fiecare fișier Terraform trebuie dat ca schelet complet, cu comanda de verificare și ce trebuie să vezi, iar finalul trebuie să arate cum dovedești că după `destroy` contul e gol.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.

### DE-321 · Predarea: README, runbook pentru fiecare alertă, catalog de date și un incident simulat

**Probleme găsite:**

- „Pornirea în 3 comenzi” nu spune care sunt cele trei comenzi; până acum joburile Spark se porneau de mână, fiecare în terminalul lui, deci trei comenzi nu ajung fără un script.
- Nu dă un model de runbook: cele patru întrebări (ce înseamnă, cum verifici, cum repari, când escaladezi) apar doar în criterii, fără exemplu, și nu se spune pentru ce alerte anume.
- „Adaugă link-ul spre runbook în descrierea alertei” nu spune unde în Grafana: regulile de alertă au un câmp dedicat, Runbook URL.
- Catalogul cere „prospețime” și „granularitate” fără să explice ce înseamnă și de unde iei valorile.
- „Simulează un incident și cronometrează” nu spune cine provoacă incidentul, ce scenariu, ce ore notezi și ce faci cu ce ai învățat.
- Lipsește verificarea că repo-ul nu conține secrete înainte să-l faci public și să-l fixezi pe profil.

**Cum ar trebui să arate:** Tichetul ar trebui să înceapă cu un inventar (ce alerte și ce tabele există), apoi să dea câte un model complet pentru README, runbook și catalog. Testul real e simularea: altcineva provoacă o defecțiune, iar tu sau un coleg o rezolvați doar din alertă și runbook, cu orele notate și cu runbook-ul corectat după aceea.

**Acum:** 8 pași, fiecare cu locul unde lucrezi, explicație și rezultatul așteptat; 5 termeni noi explicați.
