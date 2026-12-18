"""One-off migration: moves landing/index.html from legacy variables and raw values to Nido design tokens.
Kept in the repo as a record of the mapping (see design-system/README.md)."""
import re, sys
p = sys.argv[1]; s = open(p).read()
a = s.index('<style>'); b = s.index('</style>', a)
css, rest_head, rest = s[a:b], s[:a], s[b:]

# 1. drop the legacy :root block and the components now provided by components.css
css = re.sub(r':root\{\n.*?\n\}\n', '', css, count=1, flags=re.S)
for sel in [r'(?<=[\n}])\.eb\{[^}]*\}\n?', r'(?<=[\n}])\.eb i\{[^}]*\}\n?', r'(?<=[\n}])\.eb svg\{[^}]*\}\n?',
            r'(?<=[\n}])\.btn\{[^}]*\}\n?', r'(?<=[\n}])\.btn\.pri\{[^}]*\}\.btn\.pri:hover\{[^}]*\}\n?', r'(?<=[\n}])\.btn\.out\{[^}]*\}\.btn\.out:hover\{[^}]*\}\n?',
            r'(?<=[\n}])\.btn\.sm\{[^}]*\}\n?', r'(?<=[\n}])\.btn:active\{[^}]*\}\n?', r'(?<=[\n}])\.chip\{[^}]*\}\n?', r'(?<=[\n}])\.chip\.st\{[^}]*\}[^\n]*\n?',
            r'(?<=[\n}]):focus-visible\{[^}]*\}\n?']:
    css, n = re.subn(sel, '', css, count=1)
    if not n: print('not found', sel)

# 2. colour variables, by property
def col(m):
    prop, before, var = m.group(1), m.group(2), m.group(3)
    icon = False
    return f'{prop}:{before}var({var})'
ctx_map = {
  'tx': '--ds-text', 'tx2': '--ds-text-subtle', 'tx3': '--ds-text-subtlest', 'line': '--ds-border',
  'pt': '--ds-text-brand', 'pb': '--ds-background-brand-bold', 'pbh': '--ds-background-brand-bold-hovered',
  'p2': '--ds-text-accent-blue-bolder', 'tint': '--ds-background-brand-subtlest', 'panel': '--ds-surface-sunken',
  'card': '--ds-shadow-raised', 'shadow': '--ds-shadow-overlay', 'warm': '--ds-background-warning', 'warmtx': '--ds-text-warning',
  's1': '--ds-surface-sunken', 's2': '--ds-background-neutral', 's3': '--ds-background-neutral-hovered',
  'ps': '--ds-border-brand-subtle', 'wire': '--nido-illustration-line', 'dot': '--nido-illustration-dot',
  'ease': '--ds-motion-ease', 'fh': '--ds-font-family-heading', 'fb': '--ds-font-family-body',
  'pad': '--nido-layout-gutter', 'sv': '--nido-layout-section',
}
def brand(rule_sel, prop):
    if prop in ('background', 'background-color'): return '--ds-background-accent-blue-bolder'
    if prop in ('fill',): return '--ds-icon-brand'
    if prop in ('border', 'border-color', 'outline', 'box-shadow', 'stroke'): return '--ds-border-brand'
    if prop == 'color':
        return '--ds-icon-brand' if re.search(r'(\bi\b|svg|::before|\.g0|-oki)', rule_sel) else '--ds-text-accent-blue'
    return '--ds-text-accent-blue'
def pc(prop):
    return '--ds-background-accent-blue-subtler' if prop.startswith('background') else '--ds-border-brand-subtle'

def fix_rule(m):
    sel, body = m.group(1), m.group(2)
    def decl(d):
        if ':' not in d: return d
        prop, val = d.split(':', 1); pr = prop.strip()
        val = re.sub(r'var\(--p\)', lambda _: f'var({brand(sel, pr)})', val)
        val = re.sub(r'var\(--pc\)', lambda _: f'var({pc(pr)})', val)
        val = re.sub(r'var\(--([a-z0-9]+)\)', lambda k: f'var({ctx_map[k.group(1)]})' if k.group(1) in ctx_map else k.group(0), val)
        if pr == 'border-radius':
            R = {'999px': 'full', '32px': 'xxlarge', '34px': 'xxlarge', '24px': 'xlarge', '22px': 'xlarge', '20px': 'xlarge', '18px': 'large', '16px': 'large', '14px': 'medium', '12px': 'medium', '10px': 'medium', '8px': 'small', '4px': 'xsmall'}
            val = ' '.join(f'var(--ds-radius-{R[v]})' if v in R else v for v in val.split(' '))
        if re.fullmatch(r'(padding|margin|gap|row-gap|column-gap|margin-top|margin-bottom|padding-top|padding-bottom|padding-left|padding-right)', pr):
            S = {'2px': '025', '4px': '050', '6px': '075', '8px': '100', '12px': '150', '16px': '200', '20px': '250', '24px': '300', '32px': '400', '40px': '500', '48px': '600', '64px': '800', '80px': '1000'}
            if not re.match(r'\s*\.(ui|pane|pr|box|nv|cr|bk|dh|hc|arr|stack|orbit|mono|node|hub|frag|flow|phone|task|rows|trk|trl|phn|inv|units|side|cal|dm)', sel):
                SN = {'10px': '150', '14px': '150', '18px': '200', '22px': '250', '28px': '300', '56px': '600', '72px': '800', '88px': '1000'}
                S = {**S, **SN}
            val = ' '.join(f'var(--ds-space-{S[v]})' if v in S else v for v in val.split(' '))
        return prop + ':' + val
    return sel + '{' + ';'.join(decl(d) for d in body.split(';')) + '}'
css = re.sub(r'([^{}]+)\{([^{}]*)\}', fix_rule, css)

# 3. type styles → typography tokens
T = {
 r'\.display\{[^}]*\}': '.display{font:var(--ds-font-heading-xxlarge);letter-spacing:var(--ds-letter-spacing-display)}',
 r'\.title\{[^}]*\}': '.title{font:var(--ds-font-heading-xlarge);letter-spacing:-.03em}',
 r'\.sub\{[^}]*\}': '.sub{font:var(--ds-font-heading-medium);letter-spacing:var(--ds-letter-spacing-heading)}',
 r'\.block\{[^}]*\}': '.block{font:var(--ds-font-heading-small);letter-spacing:-.005em}',
 r'\.lead\{[^}]*\}': '.lead{font:var(--ds-font-body-large);color:var(--ds-text-subtle)}',
 r'\.small\{[^}]*\}': '.small{font:var(--ds-font-body-small)}',
}
for k, v in T.items(): css = re.sub(k, v, css, count=1)
css = css.replace('#b42318', 'var(--ds-text-danger)').replace('rgba(15,23,42,.42)', 'var(--ds-blanket)')
css = css.replace('linear-gradient(180deg,#F8FAFD 0%,#EEF2F9 100%)', 'var(--nido-surface-gradient)').replace('linear-gradient(180deg,#F8FAFD 0%,#EDF1F8 100%)', 'var(--nido-surface-gradient)')
css = css.replace('max-width:calc(1280px + 2 * var(--nido-layout-gutter))', 'max-width:calc(var(--nido-layout-max) + 2 * var(--nido-layout-gutter))')
# media-query overrides of the old layout variables
css = css.replace(':root{--pad:16px;--sv:72px}', ':root{--nido-layout-gutter:var(--ds-space-200);--nido-layout-section:72px}').replace(':root{--sv:96px}', ':root{--nido-layout-section:96px}')

# 4. markup/script: inline styles that used legacy variables
rest = re.sub(r'var\(--tx2\)', 'var(--ds-text-subtle)', rest)
rest = re.sub(r'var\(--tx3\)', 'var(--ds-text-subtlest)', rest)
rest = re.sub(r'var\(--p\)', 'var(--ds-text-accent-blue)', rest)
links = '<link rel="stylesheet" href="ds/tokens.css">\n<link rel="stylesheet" href="ds/components.css">\n'
s = rest_head[:a] + links + css + rest
open(p, 'w').write(s)
left = re.findall(r'var\(--(?!ds-|nido-)[a-z0-9]+\)', s)
print('legacy vars left:', sorted(set(left)))
