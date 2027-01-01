#!/usr/bin/env python3
"""Writes site/data/apps.js, the real data behind the "try it here" parts of the app pages.

  python3 tools/build-apps.py --wurda PATH/wurda --gem-pro PACK.wpk --non PACK.wpk --lore PATH/wurda-rune-lore

- tree:  the descendants of *hurną, from the Proto-Germanic pack (`wurda entry`).
- norse: twelve Old Norse words with their first meaning from the Old Norse pack and their
         runes in three rune rows (`wurda write`).
- runes: the sixteen stanzas of the Icelandic Rune Poem with rune, name, meaning and the
         English translation, from wurda-rune-lore (needs PyYAML).
Run it again after a release of wurda, of the packs or of wurda-rune-lore.
"""
import argparse, json, pathlib, subprocess

p = argparse.ArgumentParser()
for a in ('wurda', 'gem-pro', 'non', 'lore', 'names'): p.add_argument('--' + a, required=a != 'names')
args = p.parse_args()
here = pathlib.Path(__file__).resolve().parent.parent


def wurda(*a):
    out = subprocess.run([args.wurda, '--json', *a], capture_output=True, text=True, check=True).stdout
    d = json.loads(out)
    assert d['ok'], a
    return d['result']


# Language names as the command line prints them (src/language-names.tsv of the wurda crate)
names = {}
if args.names:
    for line in pathlib.Path(args.names).read_text().splitlines():
        if '\t' in line: k, v = line.split('\t')[:2]; names[k] = v

found = wurda('--pack', args.gem_pro, 'entry', 'gem-pro/hurna-1')['found']
langs = set()


def node(n):
    langs.add(n['lang'])
    return [names.get(n['lang'], n['lang']), n['term'], n.get('roman') or '', [node(c) for c in n.get('children') or []]]


tree = [node(n) for n in found['etymology']['descendants']]

words = ['konungr', 'ulfr', 'skip', 'sverð', 'steinn', 'hestr', 'hrafn', 'sær', 'gull', 'eldr', 'vetr', 'skjǫldr']
ask = ['king', 'wolf', 'ship', 'sword', 'stone', 'horse', 'raven', 'sea', 'gold', 'fire', 'winter', 'shield']
rows = ['non.younger-futhark.long-branch', 'non.younger-futhark.short-twig', 'non.medieval-runes']  # staveless has no code points of its own
norse = []
for w, q in zip(words, ask):
    hit = next(h for h in wurda('--pack', args.non, '--lang', 'non', 'search', q)['hits'] if h['lemma'] == w)
    e = wurda('--pack', args.non, '--lang', 'non', 'entry', hit['entry_id'])['found']
    written = []
    for r in rows:
        x = wurda('--lang', 'non', '--pairing', r, 'write', w)
        written.append([x['text'], x['transliteration']])
    norse.append({'ask': q, 'word': w, 'id': e['id'], 'kind': ', '.join(v for v in (e['pos'], e.get('gender')) if v),
                  'gloss': hit['gloss_preview'].rstrip('.'), 'runes': written})

import yaml
lore = pathlib.Path(args.lore)
poem = yaml.safe_load((lore / 'poems/icelandic.yaml').read_text())
mean = yaml.safe_load((lore / 'meanings/younger-futhark.yaml').read_text())['entries']
row = 'ᚠᚢᚦᚬᚱᚴᚼᚾᛁᛅᛋᛏᛒᛘᛚᛦ'
runes = []
for i, s in enumerate(poem['stanzas']):
    en = s['translations']['en']
    assert en['status'] == 'reviewed_wurda_translation'
    runes.append({'rune': row[i], 'name': s['runes'][0]['rune_name_in_source'], 'means': mean[i]['meanings']['en']['gloss'],
                  'disputed': mean[i]['status'] == 'disputed', 'text': s['text']['normalised'], 'en': en['text'], 'unsure': bool(en.get('uncertain'))})

out = {'tree': tree, 'treeLangs': len(langs), 'norse': norse, 'runes': runes}
(here / 'site/data/apps.js').write_text('// Written by tools/build-apps.py. Do not edit by hand.\nconst appsData = '
                                        + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(langs), 'languages in the tree;', len(norse), 'Old Norse words;', len(runes), 'stanzas')
