# Dashivo Data Engineer · Doing Tasks

Trei proiecte cap-coadă pentru un Data Engineer (Junior → Mid → Senior), explicate pas cu pas, în stilul Dashivo. Fiecare pas are **Ce faci**, **De ce** și **Verificare**; îl bifezi doar când verificarea trece. Progresul se salvează în browser.

- `Dashivo-DataEngineerDoingTasks_V1.1.html` - aplicația într-un singur fișier (se deschide direct în browser); `index.html` e aceeași pagină, pentru GitHub Pages
- `content/data.json` - conținutul: scenarii, analogii, arhitecturi, pași, criterii „Gata când”, idei-cheie, concepții greșite, explorare, surse
- `src/dashivo/` - sistemul vizual Dashivo, copiat nemodificat din celelalte proiecte (teme, logo, shell)
- `src/app.js`, `src/app.css` - paginile și calculele (progres, ore rămase, estimări)
- Reconstruire după modificări: `python3 scripts/build.py`

## Proiectele

1. **Junior** - pipeline ETL pentru cursul valutar BNR (Python, PostgreSQL, Docker, cron, Metabase)
2. **Mid** - data warehouse Medallion cu dbt și Airflow, pe datele Olist
3. **Senior** - platformă de streaming pentru FPY (Kafka, Spark Structured Streaming, Delta Lake, Grafana)

## Versiuni

- **V1** (2026-12-14): primele trei proiecte, 55 de pași bifabili, diagrame, criterii „Gata când”, estimări din ore rămase și ritm, 3 teme Dashivo.
- **V1.1** (2026-12-15): la fiecare pas apar subpași practici bifabili (comenzi concrete, salvați în browser) și linkuri către tot ce îți trebuie: pagini de instalare, documentație, tutoriale, surse. Pregătirea mediului are și ea linkuri.
