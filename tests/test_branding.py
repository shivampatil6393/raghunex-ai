"""Run with python -I -m unittest discover -s tests -v (standard library only)."""
import json
import struct
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://shivampatil6393.github.io/raghunex-ai/'
PAGES = ['index.html', 'shivamnex.html', 'fruitvision/index.html', 'thanks.html']

class Tags(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.tags = []
        self.json_scripts = []
        self.in_json = False
        self.feed(text)
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.append((tag, attrs))
        if tag == 'script':
            self.in_json = attrs.get('type') == 'application/ld+json'
    def handle_endtag(self, tag):
        if tag == 'script':
            self.in_json = False
    def handle_data(self, data):
        if self.in_json:
            self.json_scripts.append(json.loads(data))

def png_size(path):
    data = path.read_bytes()
    assert data[:8] == b'\x89PNG\r\n\x1a\n'
    return struct.unpack('>II', data[16:24])

class BrandingTests(unittest.TestCase):
    def test_png_dimensions(self):
        for size in (48, 96, 192, 512):
            self.assertEqual(png_size(ROOT / f'favicon-{size}x{size}.png'), (size, size))
        self.assertEqual(png_size(ROOT / 'favicon.png'), (96, 96))
        self.assertEqual(png_size(ROOT / 'apple-touch-icon.png'), (180, 180))
        self.assertEqual(png_size(ROOT / 'social.png'), (1200, 630))
        w, h = png_size(ROOT / 'assets/raghunex-logo.png')
        self.assertEqual(w, h)
        self.assertGreaterEqual(w, 512)
    def test_multisize_ico(self):
        data = (ROOT / 'favicon.ico').read_bytes()
        reserved, kind, count = struct.unpack('<HHH', data[:6])
        self.assertEqual((reserved, kind), (0, 1))
        sizes = set()
        for i in range(count):
            w, h, _, _, _, _, length, offset = struct.unpack('<BBBBHHII', data[6+i*16:22+i*16])
            sizes.add((w or 256, h or 256))
            self.assertLessEqual(offset + length, len(data))
        self.assertTrue({(16,16),(32,32),(48,48),(96,96),(192,192)} <= sizes)
    def test_all_pages_have_consistent_icons_and_social_image(self):
        for page in PAGES:
            with self.subTest(page=page):
                tags = Tags((ROOT / page).read_text(encoding='utf-8')).tags
                icons = [a for t, a in tags if t == 'link' and a.get('rel') in ('icon','apple-touch-icon')]
                self.assertEqual(len(icons), 6)
                self.assertEqual({a['sizes'] for a in icons}, {'any','48x48','96x96','192x192','512x512','180x180'})
                for icon in icons:
                    self.assertTrue(icon['href'].startswith('/raghunex-ai/'))
                    self.assertTrue((ROOT / icon['href'].removeprefix('/raghunex-ai/')).is_file())
                for key in ('og:image', 'twitter:image'):
                    meta = next(a for t, a in tags if t == 'meta' and (a.get('property') == key or a.get('name') == key))
                    self.assertEqual(meta['content'], BASE + 'social.png')
    def test_organization_and_navbar_logo(self):
        parser = Tags((ROOT / 'index.html').read_text(encoding='utf-8'))
        org = next(item for item in parser.json_scripts[0]['@graph'] if item['@type'] == 'Organization')
        self.assertEqual(org['logo'], BASE + 'assets/raghunex-logo.png')
        logos = [a for t, a in parser.tags if t == 'img' and 'official-logo' in a.get('class','')]
        self.assertEqual(len(logos), 3)
        for logo in logos:
            self.assertEqual(logo['src'], '/raghunex-ai/assets/raghunex-logo.png')
            self.assertIn('alt', logo)
    def test_crawling_allowed(self):
        self.assertIn('Allow: /', (ROOT / 'robots.txt').read_text())
        self.assertNotIn('Disallow: /', (ROOT / 'robots.txt').read_text())

if __name__ == '__main__':
    unittest.main()
