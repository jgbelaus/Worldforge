#!/usr/bin/env python3
"""Optional build-time CC0 photographic material textures. No runtime downloads."""
from pathlib import Path
import hashlib, json, urllib.request
ROOT = Path(__file__).resolve().parents[1] / 'www'
ASSETS = {'forest':'forest_floor','stone':'stone_floor','metal':'metal_plate'}
LIMIT = 3_000_000

def get(url, limit):
    req = urllib.request.Request(url, headers={'User-Agent':'Worldforge/0.8.0 (CC0 texture installer)'})
    with urllib.request.urlopen(req, timeout=12) as response:
        data = response.read(limit+1)
    if len(data)>limit: raise ValueError('Asset exceeds size limit')
    return data

def install(kind, asset):
    meta = json.loads(get('https://api.polyhaven.com/files/'+asset, 1_000_000))
    info = meta['diff']['1k']['jpg']
    url=info['url']
    if not url.startswith('https://dl.polyhaven.org/'): raise ValueError('Untrusted texture URL')
    raw=get(url,LIMIT)
    if not raw.startswith(b'\xff\xd8') or not raw.endswith(b'\xff\xd9'): raise ValueError('Not a complete JPEG')
    if info.get('md5') and hashlib.md5(raw).hexdigest().lower()!=info['md5'].lower(): raise ValueError('Checksum mismatch')
    out=ROOT / f'terrain-{kind}.jpg'
    temp=out.with_suffix('.tmp'); temp.write_bytes(raw);temp.replace(out)
    print(f'{out.name}: {len(raw)} bytes (CC0)')

if __name__=='__main__':
    for kind,asset in ASSETS.items():
        try: install(kind,asset)
        except Exception as exc: print(f'{kind}: using bundled SVG fallback ({exc})')
