# -*- coding: utf-8 -*-
"""Снимки для README. Запуск из папки витрины: python -I docs/_shots.py"""
import os, json, threading, http.server, socketserver, functools
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
PORT = 8846
h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.TCPServer(("127.0.0.1", PORT), h)
srv.RequestHandlerClass.log_message = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
KILL = "*{transition:none!important;animation:none!important}.reveal{opacity:1!important;transform:none!important}"
SHOTS = [('home.png', 'en', 'light', None), ('hours-dark.png', 'uk', 'dark', '#place')]
with sync_playwright() as p:
    br = p.chromium.launch()
    for name, lang, theme, sel in SHOTS:
        ctx = br.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=2)
        ctx.add_init_script("localStorage.setItem('ombra.lang',%s);localStorage.setItem('ombra.theme',%s)"
                            % (json.dumps(lang), json.dumps(theme)))
        pg = ctx.new_page(); pg.goto('http://127.0.0.1:%d/' % PORT, wait_until='networkidle')
        pg.add_style_tag(content=KILL); pg.wait_for_timeout(500)
        if sel:
            pg.evaluate("s=>document.querySelector(s).scrollIntoView({behavior:'instant',block:'start'})", sel)
            pg.wait_for_timeout(600); pg.evaluate("window.scrollBy(0,-70)")
        pg.wait_for_timeout(500)
        out = os.path.join(ROOT, 'docs', name)
        pg.screenshot(path=out)
        Image.open(out).resize((1280, 720), Image.LANCZOS).save(out)
        print('снято', name)
        ctx.close()
    br.close()
srv.shutdown()
