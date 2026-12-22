#!/usr/bin/env python3
"""Rebuild subjects/roam/facts.json from a checkout of factbook/factbook.json.

Usage: python3 build/roam-facts.py /path/to/factbook.json
The source is the CIA World Factbook (public domain), discontinued in February 2026.
"""
import glob, html, json, re, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src = Path(sys.argv[1])
countries = json.loads((root / 'subjects/roam/countries.json').read_text(encoding='utf-8'))


def clean(text):
    text = html.unescape(re.sub(r'<[^>]+>', ' ', text or ''))
    return re.sub(r'\s+', ' ', text).strip()


def get(d, *keys):
    for k in keys:
        d = d.get(k, {}) if isinstance(d, dict) else {}
    return clean(d.get('text', '')) if isinstance(d, dict) else ''


def sentences(text, limit=420):
    """First whole sentences up to `limit` characters."""
    parts = re.split(r'(?<=[a-z0-9\)]{2}\.)(?<!St\.)(?<!Mt\.) (?=[A-Z])', text)
    out = ''
    for p in parts:
        if len(out) + len(p) > limit:
            break
        out = (out + ' ' + p).strip()
    return out


by_code, by_name = {}, {}
for f in sorted(glob.glob(str(src / '*' / '*.json'))):
    if '/meta/' in f:
        continue
    d = json.loads(Path(f).read_text(encoding='utf-8'))
    code = re.match(r'\.([a-z]{2})\b', get(d, 'Communications', 'Internet country code'))
    if code:
        by_code.setdefault(code.group(1), d)
    for k in ('conventional short form', 'conventional long form'):
        name = get(d, 'Government', 'Country name', k)
        if name and name != 'none':
            by_name.setdefault(name.lower(), d)

def profile(d):
    note = get(d, 'Geography', 'Geography - note')
    note = re.split(r'\bnote \d+:', note)
    note = next((n.strip(' ;') for n in note if n.strip(' ;')), '')
    f = {
        'people': get(d, 'People and Society', 'Population', 'total') or get(d, 'People and Society', 'Population'),
        'land': get(d, 'Geography', 'Terrain'),
        'weather': get(d, 'Geography', 'Climate'),
        'peak': get(d, 'Geography', 'Elevation', 'highest point'),
        'grows': get(d, 'Economy', 'Agricultural products'),
        'sells': get(d, 'Economy', 'Exports - commodities'),
        'know': sentences(note),
        'history': sentences(get(d, 'Introduction', 'Background')),
    }
    return {k: v for k, v in f.items() if v and v.lower() not in ('na', 'none')}


facts, missing = {}, []
for c in countries:
    iso = c['cca2'].lower()
    d = by_name.get(c['name']['common'].lower()) or by_code.get({'gb': 'uk'}.get(iso, iso))
    if c['cca3'] == 'PSE':
        # The Factbook has no record for Palestine as a whole, only one for each territory.
        parts = [(label, profile(json.loads((src / 'middle-east' / name).read_text(encoding='utf-8'))))
                 for label, name in (('Gaza Strip', 'gz.json'), ('West Bank', 'we.json'))]
        f = {k: '. '.join(f'{label}: {p[k]}' for label, p in parts if k in p)
             for k in ('people', 'land', 'weather', 'peak', 'grows', 'sells')}
        f = {k: v for k, v in f.items() if v}
    elif d:
        f = profile(d)
    else:
        missing.append(c['name']['common'])
        continue
    if f:
        facts[c['cca3']] = f

(root / 'subjects/roam/facts.json').write_text(json.dumps(facts, ensure_ascii=False, separators=(',', ':'), sort_keys=True), encoding='utf-8')
print(len(facts), 'countries with facts; none for:', ', '.join(missing))
