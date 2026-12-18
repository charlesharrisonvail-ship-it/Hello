"""Harrison Development skin for Dx City, served at harrisondev.org/dx-city/.

Applied on top of the public edition (edition_icd.py). HD's own rules: dark
charcoal, neon yellow #DFFF1A, Space Grotesk light headings and Inter body
(self-hosted, no third-party requests), quiet luxury, a rights line, no links
to Epique or EpiVail sites.
"""
URL = "https://harrisondev.org/dx-city/"

FONTS_LINK_START = '<link rel="preconnect" href="https://fonts.googleapis.com">'

CSS = """<style>
@font-face{font-family:"Space Grotesk";src:url(/assets/fonts/space-grotesk-latin-wght-normal.woff2) format("woff2");font-weight:300 700;font-display:swap}
@font-face{font-family:Inter;src:url(/assets/fonts/inter-latin-wght-normal.woff2) format("woff2");font-weight:100 900;font-display:swap}
:root{color-scheme:dark;--bg:#14181C;--field:#1A2026;--panel:#1A2026;--ink:#EEF1F3;--mute:#A9B1B7;--line:rgba(238,241,243,.14);--plate:#262D34;--neon:#DFFF1A}
body{font-family:Inter,system-ui,sans-serif}
h1,h2,h3,.num b{font-family:"Space Grotesk",Inter,sans-serif;font-weight:300;letter-spacing:-.01em}
h1{font-size:clamp(34px,5.2vw,56px);line-height:1.04}h2{font-weight:400}
.top .eyebrow{color:var(--neon);text-transform:uppercase;letter-spacing:.2em;font-size:12px;font-weight:500}
:focus-visible{outline-color:var(--neon)}
.btn.pri{background:var(--neon);color:#0E1114;border-color:var(--neon)}
#res button[aria-current=true]{border-color:var(--neon)}
.hdbar{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-block:18px 6px}
.hdbar .brand{display:flex;align-items:center;gap:12px;text-decoration:none;color:var(--ink);min-width:0}.hdbar .brand img{width:64px;height:auto;flex:none}.hdbar .brand span{display:flex;flex-direction:column;line-height:1.25}.hdbar .brand b{font-weight:500;font-size:12px;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.hdbar .brand small{font-size:12px;color:var(--mute);white-space:nowrap}
.hero{background:none!important}
.tabs{background:#0F1317}.tabs [aria-selected=true]{background:#2A323A}.wo button[aria-current=true]{border-color:var(--neon);box-shadow:inset 0 0 0 1px var(--neon)}
.hdbar a.back{color:var(--mute);font-size:14px;text-decoration:none}
@media(hover:hover) and (pointer:fine){.hdbar a.back:hover{color:var(--ink)}}
.hdfoot{border-top:1px solid var(--line);padding-block:28px 40px;color:var(--mute);font-size:14px}
.hdfoot a{color:var(--mute)}
@media(max-width:600px){.hdbar a.back,.hdbar .brand small{display:none}.hdbar .brand img{width:44px}}
@media print{.hdbar,.hdfoot{display:none!important}}
</style>"""

HEADER = """<div class="w hdbar"><a class="brand" href="/" aria-label="Harrison Development, home"><img src="/assets/brand/hd-logo-mark-light-transparent.png" alt="" width="105" height="53"><span><b>Harrison Development</b><small>Development Advisory &amp; Project Sales</small></span></a><a class="back" href="/">harrisondev.org</a></div>
"""

FOOTER = """<footer class="w hdfoot"><p>© 2026 Harrison Development. All rights reserved. Dx City, its 3D design and its code are Harrison Development’s; the ICD-10-CM codes and titles themselves are public domain. <a href="/privacy.html">Privacy</a></p></footer>
"""
