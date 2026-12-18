"""Builds the self-contained pages from src/: the walkthrough (recorrido), the hero demo (app-demo) and the hero composition.
Run: python3 product-ui/build.py   (from the nido-pms folder)"""
from pathlib import Path
B = Path(__file__).parent; S = B / 'src'
tokens = (B.parent / 'design-system' / 'tokens.css').read_text()
css = tokens + '\n' + (S / 'nido-ui.css').read_text(); js = (S / 'nido-ui.js').read_text()
inl = lambda t: t.replace('/*NIDO_UI_CSS*/', css).replace('/*NIDO_UI_JS*/', js)
(B.parent / 'landing' / 'recorrido.html').write_text(inl((S / 'showcase.html').read_text()))
(B.parent / 'landing' / 'app-demo.html').write_text(inl((S / 'demo.html').read_text()))
(B.parent / 'hero-visual' / 'nido-hero.html').write_text((S / 'hero.html').read_text()
  .replace('<link rel="stylesheet" href="nido-ui.css">', '<style>' + css + '</style>')
  .replace('<script src="nido-ui.js"></script>', '<script>' + js + '</script>'))
# design system files are served next to the pages
import shutil
(B.parent / 'landing' / 'ds').mkdir(exist_ok=True)
for f in ('tokens.css', 'components.css'):
    shutil.copy(B.parent / 'design-system' / f, B.parent / 'landing' / 'ds' / f)
print('ok')
