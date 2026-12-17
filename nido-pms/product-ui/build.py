"""Builds the self-contained pages from src/: recorrido (walkthrough) and hero composition.
Run: python3 product-ui/build.py   (from the nido-pms folder)"""
from pathlib import Path
B = Path(__file__).parent; S = B / 'src'
css = (S / 'nido-ui.css').read_text(); js = (S / 'nido-ui.js').read_text()
(B.parent / 'landing' / 'recorrido.html').write_text((S / 'showcase.html').read_text().replace('/*NIDO_UI_CSS*/', css).replace('/*NIDO_UI_JS*/', js))
(B.parent / 'hero-visual' / 'nido-hero.html').write_text((S / 'hero.html').read_text()
  .replace('<link rel="stylesheet" href="nido-ui.css">', '<style>' + css + '</style>')
  .replace('<script src="nido-ui.js"></script>', '<script>' + js + '</script>'))
print('ok')
