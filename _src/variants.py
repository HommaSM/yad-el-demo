"""Build 4 tallit variants from 5-tallit: same content, own hero layout and CSS per variant."""
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src = (root / "5-tallit/index.html").read_text()
start = src.index('  <div class="hero">')
end = src.index('  <div class="band tiles-band">')
old = src[start:end]
part = lambda pattern: re.search(pattern, old, re.S).group(0)

stripes = '<div class="stripes" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'
fringe = part(r'<div class="fringe".*?</div>')
he = '<div class="he-big" aria-hidden="true">יד אל</div>'
kicker = part(r'<span class="kicker".*?</span>').replace(' style="display:block;margin-top:12px"', '')
h1 = part(r'<h1 .*?</h1>')
sub = part(r'<p class="sub".*?</p>')
ctas = part(r'<div class="ctas">.*?</div>')
when = ('<div class="when"><h2 data-i18n="nav.meet">Gottesdienste</h2><ul class="rows" data-list="schedule"></ul>'
        '<p class="sample" data-i18n="sample"></p></div>')
verse = '<figure class="say"><blockquote data-i18n="hero.verse"></blockquote><figcaption data-i18n="hero.ref"></figcaption></figure>'
text = f'<div class="t">{kicker}{h1}{sub}{ctas}</div>'

# Shared by all four: one small radius, no pills, lighter weights, left-aligned hero.
BASE = """
:root{--r:4px;--br:4px}
.hero{text-align:left}
.hero .wrap{padding-top:clamp(40px,6vw,88px);padding-bottom:clamp(40px,6vw,88px)}
.hero h1{margin:12px 0 20px;max-width:14ch;line-height:1.02;font-weight:600;text-wrap:balance}
.hero .sub{margin:0;max-width:46ch}
.hero .ctas{justify-content:flex-start}
.kicker{font-weight:500}
.btn,.don-box .btn{font-weight:500}
.langs,.langs button,.chips button,.seg,.seg button,.amts button,input,textarea,.don-box,.dark,.s-card,.photo,.map,.ok{border-radius:4px}
.when h2{font-size:22px;margin:0 0 4px}
.when .row{grid-template-columns:1fr auto;gap:2px 16px}
.when .r-what{grid-column:1/-1;color:var(--soft)}
.when .r-time{font-variant-numeric:tabular-nums}
.say{margin:0}.say blockquote{margin:0;font:500 clamp(24px,2.6vw,34px)/1.3 var(--fh)}
.say figcaption{margin-top:12px;color:var(--soft);font-size:15px}
.split{display:grid;gap:clamp(32px,6vw,96px);grid-template-columns:minmax(0,7fr) minmax(0,4fr);align-items:end}
@media(max-width:860px){.split{grid-template-columns:minmax(0,1fr)}}
"""

VARIANTS = [
    ("5a-nacht", "Ночной таллит", "Заголовок слева, расписание собраний сразу на первом экране.",
     "linear-gradient(180deg,#0d1b38 0 25%,#eef2fa 25% 45%,#0d1b38 45% 55%,#c9a24a 55% 60%,#0d1b38 60%)",
     f'{stripes}<div class="wrap split">{text}{when}</div>{fringe}', """
:root{--bg:#0d1b38;--surface:#142750;--paper:#102043;--ink:#f3f6fc;--soft:#b3c0da;--line:#2c4373;
  --accent:#d9b45c;--accent2:#f0d9a0;--on-accent:#0d1b38;--tint:#1c325f;--dark:#081229;--head-bg:rgba(13,27,56,.96)}
.hero{background:#0d1b38}
.stripes{height:clamp(28px,4vw,48px)}
.stripes i{background:#e9eefa}
.stripes i:nth-child(3),.stripes i:nth-child(4){background:#d9b45c}
.fringe i{background:linear-gradient(#e9eefa,#8796b8 70%,transparent)}
.tile{border-color:#2c4373}
"""),
    ("5b-seiten", "Полоса сбоку", "Широкая полоса таллита с названием слева, текст справа.",
     "linear-gradient(90deg,#1d4b9a 0 30%,#fff 30% 33%,#c9a24a 33% 35%,#fff 35%)",
     f'<div class="drape">{stripes}{he}</div><div class="wrap">{text}</div>{fringe}', """
.hero{display:grid;grid-template-columns:clamp(96px,30vw,440px) minmax(0,1fr)}
.drape{position:relative;background:var(--accent);display:grid;place-items:center}
.drape .stripes{position:absolute;inset:0;height:auto}
.stripes i{top:0!important;bottom:0;height:auto!important;background:#fff}
.stripes i:nth-child(1){left:8%;width:6%}.stripes i:nth-child(2){left:18%;width:2%}
.stripes i:nth-child(3){left:auto;right:8%;width:2%;background:var(--accent2)}.stripes i:nth-child(4){left:auto;right:13%;width:1%}
.drape .he-big{position:relative;color:#fff;writing-mode:vertical-rl;white-space:nowrap;font-size:clamp(44px,8vw,112px)}
.hero .wrap{width:100%;align-self:center}
.hero h1{font-size:clamp(36px,6vw,88px)}
.fringe{grid-column:1/-1}
@media(max-width:600px){.hero{grid-template-columns:72px minmax(0,1fr)}}
"""),
    ("5c-wolle", "Шерсть и чёрные полосы", "Крупный заголовок, чёрная полоса с названием, под ней текст и расписание.",
     "linear-gradient(180deg,#f7f1e3 0 40%,#1c1a17 40% 70%,#f7f1e3 70% 76%,#1c1a17 76% 80%,#f7f1e3 80%)",
     f'<div class="wrap top">{kicker}{h1}</div><div class="drape">{stripes}{he}</div>'
     f'<div class="wrap split"><div class="t">{sub}{ctas}</div>{when}</div>{fringe}', """
:root{--bg:#f7f1e3;--surface:#fcf8ee;--paper:#efe7d3;--ink:#1c1a17;--soft:#5a5348;--line:#cfc3a6;
  --accent:#1c1a17;--accent2:#8d8f94;--on-accent:#f7f1e3;--tint:#ebe2cc;--dark:#1c1a17;--on-dark:#f7f1e3;--dark-soft:#c4bba8;--dark-line:#44403a;--head-bg:rgba(247,241,227,.96)}
.hero{background:#f7f1e3}
.hero .wrap.top{padding-bottom:32px}
.hero h1{font-size:clamp(44px,7.5vw,112px);max-width:17ch;margin-bottom:0}
.drape{position:relative;height:clamp(120px,16vw,220px);display:flex;align-items:center;justify-content:flex-end;padding:0 max(5vw,16px)}
.drape .stripes{position:absolute;inset:0;height:auto}
.drape .he-big{position:relative;color:#f7f1e3}
.stripes i:nth-child(1){top:12%;height:76%}.stripes i:nth-child(2){top:0;height:5%}.stripes i:nth-child(3){top:95%;height:5%;background:var(--accent)}.stripes i:nth-child(4){display:none}
.split{align-items:start}
.fringe i,.fringe i:nth-child(8n+4){background:linear-gradient(#8a7f68,#c9bfa6 70%,transparent)}
.verse cite{color:#c6c8cd}
.s-thumb{background:linear-gradient(180deg,#f7f1e3 0 30%,#1c1a17 30% 52%,#f7f1e3 52% 58%,#1c1a17 58% 64%,#efe7d3 64%);color:#1c1a17}
"""),
    ("5d-atara", "Атара с благословением", "Лента-воротник с благословением, ниже заголовок и стих.",
     "linear-gradient(180deg,#fff 0 28%,#c9a24a 28% 31%,#13284f 31% 69%,#c9a24a 69% 72%,#fff 72%)",
     f'{stripes}<div class="wrap split">{text}{verse}</div>{fringe}', """
.stripes{height:auto;min-height:clamp(64px,8vw,96px);display:grid;place-items:center;background:var(--dark);border-block:5px double var(--accent2)}
.stripes i{display:none}
.stripes::after{content:"בָּרוּךְ אַתָּה יְיָ · לְהִתְעַטֵּף בַּצִּיצִית";direction:rtl;font:700 clamp(19px,3vw,34px)/1.6 "Frank Ruhl Libre",serif;color:#e4c57a;padding:0 16px;text-align:center}
.say{border-left:2px solid var(--accent2);padding-left:24px}
.verse{display:none}
"""),
]

for slug, _, _, _, hero, css in VARIANTS:
    page = src[:start] + f'  <div class="hero">{hero}</div>\n' + src[end:]
    (root / slug).mkdir(exist_ok=True)
    (root / slug / "index.html").write_text(page.replace("</style>", (BASE + css).lstrip("\n") + "</style>", 1))

chooser = (root / "tallit.html").read_text()
for slug, name, desc, bg, *_ in VARIANTS:
    chooser, n = re.subn(rf'(href="{slug}/index.html"><div class="sw" style="background:)[^"]*("></div><div class="txt"><b>\d\. )[^<]*</b><span>[^<]*',
                         lambda m: f'{m[1]}{bg}{m[2]}{name}</b><span>{desc}', chooser)
    assert n == 1, slug
(root / "tallit.html").write_text(chooser)
print("ok")
