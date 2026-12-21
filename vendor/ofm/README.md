# Bundled OpenFreeMap map

Map data for the artifact build, which cannot reach tiles.openfreemap.org (its page blocks outside requests).

- Style: OpenFreeMap Positron (https://openfreemap.org), with the Natural Earth raster layer removed.
- Tiles: OpenFreeMap planet build 20261214_190122_pt, OpenMapTiles schema. Zooms 5-8 for Ghana, 9-14 for Greater Accra (Accra, Tema, Kasoa) and Kumasi. MapLibre overzooms 14 for closer views.
- Packing: each tiles/*.json maps "z/x/y" to a gzipped, base64 vector tile. t5..t8 hold one zoom each; t9-X-Y holds zooms 9-12 under that zoom-9 tile; t11-X-Y holds zooms 13-14 under that zoom-11 tile (grouped this way to keep the folder to a few dozen files). glyphs.json does the same for the Noto Sans font ranges.
- Data © OpenMapTiles, © OpenStreetMap contributors (ODbL). To cover more area: edit the boxes in build/tiles.py, download the listed tiles into raw/ (plus glyphs into gl/, sprites into sp/ and the positron style), then run build/build.py from that folder.
