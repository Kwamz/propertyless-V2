import json, gzip, base64, os, glob, shutil
OUT = '/Users/kwamea/Documents/propertylens/vendor/ofm'
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT + '/tiles'); os.makedirs(OUT + '/sprite')
b64 = lambda path: base64.b64encode(gzip.compress(open(path, 'rb').read(), 9, mtime=0)).decode()
def key(z, x, y):
    if z < 5: return None
    if z <= 8: return f't{z}'
    if z <= 12: return f't9-{x >> (z-9)}-{y >> (z-9)}'
    return f't11-{x >> (z-11)}-{y >> (z-11)}'
packs = {}
for p in glob.glob('raw/*/*/*.pbf'):
    z, x, y = map(int, p[4:-4].split('/'))
    k = key(z, x, y)
    if k: packs.setdefault(k, {})[f'{z}/{x}/{y}'] = b64(p)
for k, d in packs.items():
    with open(f'{OUT}/tiles/{k}.json', 'w') as f: json.dump(d, f, separators=(',', ':'), sort_keys=True)
g = {os.path.basename(p)[:-4].replace('|', '/'): b64(p) for p in glob.glob('gl/*.pbf')}
json.dump(g, open(f'{OUT}/glyphs.json', 'w'), separators=(',', ':'), sort_keys=True)
for p in glob.glob('sp/*'): shutil.copy(p, f'{OUT}/sprite/')
s = json.load(open('positron.json'))
s['sources'].pop('ne2_shaded')
s['layers'] = [l for l in s['layers'] if l.get('source') != 'ne2_shaded']
s['sources']['openmaptiles'] = {'type': 'vector', 'tiles': ['ofm://t/{z}/{x}/{y}'], 'minzoom': 0, 'maxzoom': 14, 'bounds': [-3.4, 4.6, 1.3, 11.3]}
s['glyphs'] = 'ofm://g/{fontstack}/{range}'
s['sprite'] = 'SPRITE'
json.dump(s, open(f'{OUT}/style.json', 'w'), separators=(',', ':'))
open(f'{OUT}/README.md', 'w').write('''# Bundled OpenFreeMap map

Map data for the artifact build, which cannot reach tiles.openfreemap.org (its page blocks outside requests).

- Style: OpenFreeMap Positron (https://openfreemap.org), with the Natural Earth raster layer removed.
- Tiles: OpenFreeMap planet build 20261214_190122_pt, OpenMapTiles schema. Zooms 5-8 for Ghana, 9-14 for Greater Accra (Accra, Tema, Kasoa) and Kumasi. MapLibre overzooms 14 for closer views.
- Packing: each tiles/*.json maps "z/x/y" to a gzipped, base64 vector tile. t5..t8 hold one zoom each; t9-X-Y holds zooms 9-12 under that zoom-9 tile; t11-X-Y holds zooms 13-14 under that zoom-11 tile (grouped this way to keep the folder to a few dozen files). glyphs.json does the same for the Noto Sans font ranges.
- Data © OpenMapTiles, © OpenStreetMap contributors (ODbL). Rebuild with the scratch build script if the area grows.
''')
tot = sum(os.path.getsize(p) for p in glob.glob(OUT + '/**/*', recursive=True) if os.path.isfile(p))
print(len(packs), 'packs', round(tot / 1e6, 1), 'MB', max((os.path.getsize(p), p) for p in glob.glob(OUT + '/tiles/*')))
