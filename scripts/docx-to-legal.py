"""Convert a Suwela legal .docx into a typed TS content module for the website.

usage: python -I scripts/docx-to-legal.py <in.docx> <out.ts> <ExportName>
Skips the first two paragraphs (doc title + "date · @author" byline).
"""
import sys, json, zipfile, xml.etree.ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
src, out, name = sys.argv[1:4]
root = ET.fromstring(zipfile.ZipFile(src).read('word/document.xml'))
body = root.find(W + 'body')


def is_bold(r):
    rpr = r.find(W + 'rPr')
    if rpr is None:
        return False
    b = rpr.find(W + 'b')
    return b is not None and b.get(W + 'val', 'true') not in ('0', 'false')


def runs(p):
    segs = []
    for r in p.iter(W + 'r'):
        t = ''
        for x in r:
            if x.tag == W + 't':
                t += x.text or ''
            elif x.tag == W + 'tab':
                t += ' '
            elif x.tag == W + 'br':
                t += '\n'
        if not t:
            continue
        b = is_bold(r)
        if segs and segs[-1][1] == b:
            segs[-1][0] += t
        else:
            segs.append([t, b])
    # whitespace-only bold runs read better as plain text
    return [{'t': t, 'b': True} if b and t.strip() else {'t': t} for t, b in segs]


def plain(segs):
    return ''.join(s['t'] for s in segs).strip()


def style(p):
    ps = p.find(W + 'pPr')
    if ps is None:
        return '', False
    s = ps.find(W + 'pStyle')
    return (s.get(W + 'val') if s is not None else ''), ps.find(W + 'numPr') is not None


blocks = []
paras = 0
for el in body:
    if el.tag == W + 'p':
        segs = runs(el)
        if not plain(segs):
            continue
        paras += 1
        if paras <= 2:
            continue  # title + byline
        st, numbered = style(el)
        if st.startswith('Heading'):
            blocks.append({'type': 'heading', 'text': plain(segs)})
        elif st == 'Quote':
            blocks.append({'type': 'callout', 'runs': segs})
        elif numbered or st == 'ListParagraph':
            if blocks and blocks[-1]['type'] == 'list':
                blocks[-1]['items'].append(segs)
            else:
                blocks.append({'type': 'list', 'items': [segs]})
        else:
            blocks.append({'type': 'paragraph', 'runs': segs})
    elif el.tag == W + 'tbl':
        rows = []
        for tr in el.findall(W + 'tr'):
            cells = []
            for tc in tr.findall(W + 'tc'):
                segs = []
                for p in tc.findall(W + 'p'):
                    r = runs(p)
                    if plain(r):
                        if segs:
                            segs.append({'t': '\n'})
                        segs.extend(r)
                cells.append(segs)
            rows.append(cells)
        blocks.append({'type': 'table', 'header': [plain(c) for c in rows[0]], 'rows': rows[1:]})

with open(out, 'w', encoding='utf-8', newline='\n') as f:
    f.write('// GENERATED from "%s" — do not edit by hand.\n' % src.replace('\\', '/').split('/')[-1])
    f.write('// To update: edit the Word document and re-run: python scripts/docx-to-legal.py.\n')
    f.write("import type { LegalBlock } from './types';\n\n")
    f.write('const %s: LegalBlock[] = %s;\n\nexport default %s;\n' % (name, json.dumps(blocks, ensure_ascii=False, indent=2), name))
print(out, len(blocks), 'blocks')
