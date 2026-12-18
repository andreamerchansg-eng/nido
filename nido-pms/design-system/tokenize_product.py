"""One-off migration: moves the product UI CSS (nido-ui.css and the <style> of the demo and walkthrough pages)
from local variables and raw hex values to Nido design tokens (product scope, .nx).
Run: python3 design-system/tokenize_product.py <file> [<file> ...]"""
import re, sys

# local variable -> token, by the kind of property that uses it
VARS = {
    'ink':   {'*': '--ds-text'},
    'ink2':  {'*': '--nido-text-emphasis'},
    'mut':   {'*': '--ds-text-subtlest'},
    'sub':   {'*': '--ds-icon-subtle'},
    'line':  {'*': '--ds-border'},
    'hair':  {'*': '--nido-border-hairline'},
    'page':  {'*': '--ds-surface-sunken'},
    'soft':  {'*': '--ds-background-neutral'},
    'ind':   {'bg': '--ds-background-brand-bold', 'text': '--ds-text-brand', 'border': '--ds-border-brand', 'icon': '--ds-icon-brand'},
    'ind2':  {'*': '--ds-background-brand-bold-hovered'},
    'ind-bg': {'*': '--ds-background-selected'},
    'step':  {'*': '--nido-step'},
    'grn':   {'bg': '--ds-text-success', 'text': '--ds-text-success', 'border': '--ds-text-success', 'icon': '--ds-icon-success'},
    'grn-bg': {'*': '--ds-background-success'},
    'grn-ln': {'*': '--ds-border-success'},
    'amb':   {'*': '--ds-text-warning'},
    'amb-bg': {'*': '--ds-background-warning'},
}
# raw hex -> token, by property kind
HEX = {
    '#FFF':    {'bg': '--ds-surface', 'text': '--ds-text-inverse', 'border': '--ds-surface', 'icon': '--ds-text-inverse'},
    '#0B0F19': {'text': '--ds-text', 'bg': '--ds-text', 'icon': '--ds-text'},
    '#344054': {'*': '--nido-text-emphasis'},
    '#475467': {'*': '--ds-text-subtle'},
    '#667085': {'*': '--ds-text-subtlest'},
    '#98A2B3': {'*': '--ds-icon-subtle'},
    '#ECEDF1': {'*': '--ds-border'},
    '#E2E4E9': {'*': '--ds-border-input'},
    '#D0D5DD': {'*': '--ds-border-bold'},
    '#FAFAFB': {'*': '--ds-surface-sunken'},
    '#F4F5F7': {'*': '--ds-background-neutral'},
    '#EEF0F3': {'*': '--ds-background-neutral-hovered'},
    '#5563E6': {'bg': '--ds-background-brand-bold', 'text': '--ds-text-brand', 'border': '--ds-border-brand', 'icon': '--ds-icon-brand'},
    '#4350D1': {'*': '--ds-background-brand-bold-hovered'},
    '#3D4BC9': {'*': '--ds-background-brand-bold-pressed'},
    '#EEF0FD': {'*': '--ds-background-selected'},
    '#12805C': {'*': '--ds-text-success'},
    '#EAF8F1': {'*': '--ds-background-success'},
    '#9ED9BE': {'*': '--ds-border-success'},
    '#B54708': {'*': '--ds-text-warning'},
    '#FFF6E5': {'*': '--ds-background-warning'},
    '#5B87F1': {'*': '--nido-step'},
    '#0F172A': {'*': '--ds-background-neutral-bold'},
}
def kind(prop):
    if prop in ('color', 'caret-color', '-webkit-text-fill-color'): return 'text'
    if prop.startswith('background') or prop == 'accent-color': return 'bg'
    if prop in ('fill', 'stroke'): return 'icon'
    return 'border'  # border*, outline*, box-shadow, text-decoration-color …
def pick(table, k):
    return table.get(k) or table.get('*') or table.get('border') or next(iter(table.values()))

def decl(m):
    prop, val = m.group(1), m.group(2)
    if prop.startswith('--'): return m.group(0)
    k = kind(prop)
    val = re.sub(r'var\(--([a-z0-9-]+)\)', lambda v: f'var({pick(VARS[v.group(1)], k)})' if v.group(1) in VARS else v.group(0), val)
    def hx(h):
        key = h.group(0).upper()
        key = '#FFF' if key in ('#FFF', '#FFFFFF') else key
        return f'var({pick(HEX[key], k)})' if key in HEX else h.group(0)
    val = re.sub(r'#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b', hx, val)
    return f'{prop}:{val}'

def css(text):
    # drop the local palette from .nx (now in design-system/tokens.css, product scope)
    text = re.sub(r'\.nx\{--ink:[^}]*?--amb-bg:#[0-9A-Fa-f]+;\s*', '.nx{', text)
    return re.sub(r'(?<=[{;\s])(-?-?[a-z-]+)\s*:\s*([^;{}]+)', decl, text)

for p in sys.argv[1:]:
    s = open(p).read()
    if p.endswith('.css'): s = css(s)
    else: s = re.sub(r'(<style>)(.*?)(</style>)', lambda m: m.group(1) + css(m.group(2)) + m.group(3), s, flags=re.S)
    open(p, 'w').write(s)
    left = sorted(set(re.findall(r'var\(--(?:ink2?|mut|sub|line|hair|page|soft|ind2?|ind-bg|step|grn(?:-bg|-ln)?|amb(?:-bg)?)\)', s)))
    print(p, 'legacy left:', left, '| hex left:', len(re.findall(r'#[0-9A-Fa-f]{3,8}\b', re.sub(r'<svg.*?</svg>', '', s, flags=re.S))))
