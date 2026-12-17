#!/usr/bin/env python3
"""Construiește index.html și Dashivo-DataEngineerDoingTasks_V3.html (self-contained) din src/ + content/. Rulează: python3 scripts/build.py"""
import json, base64, pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent
rd = lambda p: (R / p).read_text(encoding='utf-8')
VERSION = 'V3.1'
def load(lang):
    d = json.load(open(R / f'content/data.{lang}.json', encoding='utf-8'))
    d['extras'] = json.load(open(R / f'content/extras.{lang}.json', encoding='utf-8'))
    return d
data = {lang: load(lang) for lang in ('ro', 'en')}   # content per language; ids are identical, so progress is shared
css = '\n'.join(rd(f'src/{f}') for f in ['fonts.css', 'dashivo/styles.css', 'dashivo/themes.css', 'dashivo/shell.css', 'app.css', 'dashivo/standard.css'])
b64 = lambda p: 'data:image/png;base64,' + base64.b64encode((R / p).read_bytes()).decode()
dj = lambda o: json.dumps(o, ensure_ascii=False).replace('</', '<\\/').replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')
js = "(() => {\n'use strict';\nconst DATA = %s;\nconst LOGO_SRC = %s;\nconst LOGO_WHITE = %s;\n%s\nApp.boot();\n})();" % (
    dj(data), dj(b64('src/dashivo/assets/logo.png')), dj(b64('src/dashivo/assets/logo-white.png')),
    '\n'.join(rd(f) for f in ['src/ui.js', 'src/i18n.js', 'src/dashivo/themes.js', 'src/app.js']))
js = re.sub(r'</script', r'<\\/script', js, flags=re.I)
mark = b64('src/dashivo/assets/mark.png')
html = f'''<!doctype html>
<html lang="ro" data-theme="dashivo"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#c8000a"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="description" content="Dashivo Data Engineer Doing Tasks {VERSION}: trei proiecte ca în job (Junior, Mid, Senior), pe tichete, cu date publice reale."><title>Data Engineer</title><link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTUiIGZpbGw9IiNjODAwMGEiLz48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNC41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxlbGxpcHNlIGN4PSIzMiIgY3k9IjE5IiByeD0iMTYiIHJ5PSI2Ii8+PHBhdGggZD0iTTE2IDE5djI2YzAgMy4zIDcuMiA2IDE2IDZzMTYtMi43IDE2LTZWMTlNMTYgMzJjMCAzLjMgNy4yIDYgMTYgNnMxNi0yLjcgMTYtNiIvPjwvZz48L3N2Zz4="><link rel="apple-touch-icon" href="{mark}"><style>{css}</style></head><body>
<a class="skip-link" href="#view">Sari la conținut</a>
<div class="app"><div class="back" id="back"></div><aside class="side" id="side" aria-label="Navigare principală"></aside><div class="main"><header class="top" id="top"></header><main class="page" id="view" tabindex="-1"></main></div></div>
<noscript>Activează JavaScript pentru a vedea proiectele.</noscript>
<script>{js}</script></body></html>'''
for name in ['index.html', f'Dashivo-DataEngineerDoingTasks_{VERSION}.html']:
    (R / name).write_text(html, encoding='utf-8')
(R / '.nojekyll').write_text('')
print('built', round(len(html) / 1024), 'KB')
