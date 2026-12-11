"""Dark mode helper (fix list #20).

Rewrites hard-coded colours in CSS as var(--token, original). Light mode is unchanged, because the tokens
are only defined for dark mode (src/styles/theme.css); dark mode picks up the token.

  python3 scripts/themeify.py          rewrite the site's CSS files and .astro <style> blocks in place
  from themeify import themeify        used by scripts/port-homepage.py for src/styles/home.css

Safe to run again: a colour already inside var(...) is left alone. A colour with no mapping is reported,
so a new hard-coded colour either gets a row in MAP (and a dark value in theme.css) or a deliberate pass.
"""
import re, glob, os, sys, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def kind(prop):
    if prop.startswith('background') or prop == 'fill': return 'bg'
    if prop == 'color': return 'text'
    if prop.startswith(('border', 'outline')) or prop == 'stroke': return 'line'
    if prop == 'box-shadow': return 'shadow'
    return prop

# (kind, light colour) -> dark-mode token
MAP = {
    ('bg', '#fff'): 'surface', ('bg', '#ffffff'): 'surface', ('text', '#fff'): 'on-navy', ('text', '#000'): 'ink',
    ('bg', '#f9f7fb'): 'tint', ('bg', '#fbfafd'): 'tint', ('bg', '#fcfbfd'): 'tint', ('bg', '#f7f5fa'): 'tint', ('bg', '#fbfaf8'): 'tint',
    ('bg', '#f5f2fa'): 'soft', ('bg', '#eeeaf3'): 'track', ('bg', '#dcd8e4'): 'track',
    ('bg', '#fbfaff'): 'stage-1', ('bg', '#f6f3fb'): 'stage-2', ('bg', '#f1edf8'): 'stage-3',
    ('line', '#f0edea'): 'hair', ('line', '#e9e5e0'): 'line',
    ('line', '#cbc6ce'): 'line-strong', ('line', '#d9d0e8'): 'line-strong', ('line', '#cbbfdc'): 'line-strong',
    ('line', '#8f8a96'): 'field', ('line', '#c0394f'): 'danger-field', ('line', '#e3c3c8'): 'danger-line',
    ('line', '#6b509c'): 'violet', ('line', '#b0283f'): 'danger', ('line', '#a3263a'): 'danger-strong',
    ('text', '#02183d'): 'navy', ('text', '#6b509c'): 'violet', ('text', '#5f6774'): 'muted',
    ('text', '#6e7380'): 'faint', ('text', '#7b808b'): 'faint-2', ('text', '#7d7f88'): 'faint-2',
    ('text', '#aab0b9'): 'dim', ('text', '#b8bcc4'): 'dim', ('text', '#c0c3ca'): 'dim',
    ('text', '#3d4552'): 'ink-2', ('text', '#2b3547'): 'ink-2',
    ('text', '#b0283f'): 'danger', ('text', '#a3263a'): 'danger', ('text', '#a3344e'): 'danger', ('text', '#7d1d2e'): 'danger-ink',
    ('text', '#1f7a4d'): 'ok',
    ('bg', '#a3263a'): 'danger-strong', ('bg', '#fdf3f5'): 'danger-soft',
    ('bg', '#fbeceb'): 'c-red-soft', ('bg', '#e9f0fb'): 'c-blue-soft', ('bg', '#e8f4ed'): 'c-green-soft', ('bg', '#fcefe4'): 'c-orange-soft',
    ('bg', '#8f86a8'): 'lobe-dark', ('line', '#5d5478'): 'lobe-line', ('bg', '#f3f1ee'): 'mol-grey',
}
# rgba(light r,g,b, a) -> rgba(var(--token, r,g,b), a)
RGB = {'2,24,61': 'shade', '255,255,255': 'bg-rgb', '107,80,156': 'violet-rgb'}
SKIP = ('google.css',)          # Google's button has its own light/dark colours (theme.css)
KEEP = {('box-shadow', 'rgba(0,0,0,.2)')}

COLOUR = r'#[0-9a-fA-F]{3,8}\b|rgba?\([^()]*\)'
unmapped = collections.Counter()

def themeify(css):
    def decl(m):
        prop, val = m.group(1), m.group(2)
        if prop.startswith('--'): return m.group(0)          # token definitions stay as they are
        k = kind(prop)
        def one(cm):
            col = cm.group(0)
            if col.startswith('var('): return col
            lc = col.lower().replace(' ', '')
            if lc.startswith('rgb'):
                for rgb, tok in RGB.items():
                    if lc.startswith('rgba(' + rgb + ','): return 'rgba(var(--%s,%s),%s' % (tok, rgb, lc[len('rgba(' + rgb + ','):])
                if (prop, lc) not in KEEP: unmapped[(prop, lc)] += 1
                return col
            tok = MAP.get((k, lc))
            if not tok: unmapped[(prop, lc)] += 1; return col
            return 'var(--%s,%s)' % (tok, col)
        return prop + ':' + re.sub(r'var\([^()]*(?:\([^()]*\)[^()]*)*\)|' + COLOUR, one, val)
    return re.sub(r'(?<![\w-])([a-z-]+)\s*:\s*([^;{}]*)',
                  lambda m: decl(m) if re.search(COLOUR, m.group(2)) else m.group(0), css)

def files():
    out = glob.glob(ROOT + '/src/styles/*.css') + [ROOT + '/public/mechanisms/engine/engine.css']
    out += glob.glob(ROOT + '/src/**/*.astro', recursive=True)
    return [f for f in out if not f.endswith(SKIP + ('home.css', 'theme.css'))]   # home.css comes from port-homepage.py

if __name__ == '__main__':
    for f in files():
        s = open(f, encoding='utf-8').read()
        if f.endswith('.astro'):
            out = re.sub(r'(<style[^>]*>)(.*?)(</style>)', lambda m: m.group(1) + themeify(m.group(2)) + m.group(3), s, flags=re.S)
        else:
            out = themeify(s)
        if out != s:
            open(f, 'w', encoding='utf-8').write(out)
            print('themeified', os.path.relpath(f, ROOT))
    for (p, c), n in unmapped.most_common(): print('no dark token for', p, c, 'x', n)
