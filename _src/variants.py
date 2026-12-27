"""Build 4 tallit variants from 5-tallit: same markup and content, CSS override per variant."""
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src = (root / "5-tallit/index.html").read_text()

VARIANTS = [
    ("5a-nacht", "Ночной таллит", "Тёмно-синий, белые и золотые полосы. Вечернее, торжественное.",
     "linear-gradient(180deg,#0d1b38 0 25%,#eef2fa 25% 45%,#0d1b38 45% 55%,#c9a24a 55% 60%,#0d1b38 60%)", """
:root{--bg:#0d1b38;--surface:#142750;--paper:#102043;--ink:#f3f6fc;--soft:#b3c0da;--line:#2c4373;
  --accent:#d9b45c;--accent2:#f0d9a0;--on-accent:#0d1b38;--tint:#1c325f;--dark:#081229;--head-bg:rgba(13,27,56,.94)}
.hero{background:#0d1b38}
.stripes i{background:#e9eefa}
.stripes i:nth-child(3),.stripes i:nth-child(4){background:#d9b45c}
.fringe i{background:linear-gradient(#e9eefa,#8796b8 70%,transparent)}
.tile{border-color:#2c4373}
"""),
    ("5b-seiten", "Полосы по краям", "Как накинутый таллит: вертикальные полосы слева и справа, цицит внизу.",
     "linear-gradient(90deg,#fff 0 8%,#1d4b9a 8% 20%,#fff 20% 23%,#1d4b9a 23% 26%,#fff 26% 74%,#1d4b9a 74% 77%,#fff 77% 80%,#1d4b9a 80% 92%,#fff 92%)", """
.hero{position:relative}
.stripes{position:absolute;top:0;bottom:56px;height:auto;left:0;width:clamp(20px,9vw,130px)}
.stripes.b{left:auto;right:0;transform:scaleX(-1)}
.stripes i{top:0!important;bottom:0;height:auto!important;right:auto}
.stripes i:nth-child(1){left:14%;width:34%}.stripes i:nth-child(2){left:58%;width:11%}
.stripes i:nth-child(3){left:77%;width:7%}.stripes i:nth-child(4){left:4%;width:4%}
.hero-in{padding:clamp(56px,8vw,110px) max(11vw,40px)}
"""),
    ("5c-wolle", "Шерсть и чёрные полосы", "Классический таллит: тёплая шерсть, чёрные полосы, серебро.",
     "linear-gradient(180deg,#f7f1e3 0 18%,#1c1a17 18% 40%,#f7f1e3 40% 46%,#1c1a17 46% 52%,#f7f1e3 52% 66%,#1c1a17 66% 72%,#f7f1e3 72%)", """
:root{--bg:#f7f1e3;--surface:#fcf8ee;--paper:#efe7d3;--ink:#1c1a17;--soft:#5a5348;--line:#ddd2ba;
  --accent:#1c1a17;--accent2:#8d8f94;--on-accent:#f7f1e3;--tint:#ebe2cc;--dark:#1c1a17;--on-dark:#f7f1e3;--dark-soft:#c4bba8;--dark-line:#44403a;--head-bg:rgba(247,241,227,.94)}
.hero{background:repeating-linear-gradient(90deg,transparent 0 3px,rgba(120,100,60,.05) 3px 4px),#f7f1e3}
.stripes{height:clamp(70px,11vw,140px)}
.fringe i,.fringe i:nth-child(8n+4){background:linear-gradient(#8a7f68,#c9bfa6 70%,transparent)}
.verse cite{color:#c6c8cd}
.tile{border-color:#d3c6a8}
.s-thumb{background:linear-gradient(180deg,#f7f1e3 0 30%,#1c1a17 30% 52%,#f7f1e3 52% 58%,#1c1a17 58% 64%,#efe7d3 64%);color:#1c1a17}
"""),
    ("5d-atara", "Атара с благословением", "Вышитая лента-воротник с благословением на иврите, синий и золото.",
     "linear-gradient(180deg,#fff 0 28%,#c9a24a 28% 31%,#13284f 31% 69%,#c9a24a 69% 72%,#fff 72%)", """
.stripes{height:auto;min-height:clamp(64px,8vw,96px);display:grid;place-items:center;background:var(--dark);border-block:5px double var(--accent2)}
.stripes i{display:none}
.stripes::after{content:"בָּרוּךְ אַתָּה יְיָ · לְהִתְעַטֵּף בַּצִּיצִית";direction:rtl;font:700 clamp(19px,3vw,34px)/1.6 "Frank Ruhl Libre",serif;color:#e4c57a;padding:0 16px;text-align:center}
.stripes.b{transform:none;min-height:28px}
.stripes.b::after{content:""}
.hero{margin:clamp(8px,2vw,24px);border:1px solid var(--accent2);outline:5px solid var(--tint)}
"""),
]

for slug, _, _, _, css in VARIANTS:
    assert "</style>" in src
    (root / slug).mkdir(exist_ok=True)
    (root / slug / "index.html").write_text(src.replace("</style>", css.lstrip("\n") + "</style>", 1))

# Chooser page: reuse the head and card styles of the main index.
index = (root / "index.html").read_text()
head = index.split("<body>")[0].replace("YAD EL · 5 демо сайта", "YAD EL · варианты Таллит")
original = ("5-tallit", "Исходный", "Тот, что понравился: белый, синие полосы, золото.",
            "linear-gradient(180deg,#fff 0 20%,#1d4b9a 20% 45%,#fff 45% 55%,#1d4b9a 55% 65%,#fff 65%)")
cards = "\n".join(
    f'    <a class="card" href="{slug}/index.html"><div class="sw" style="background:{bg}"></div>'
    f'<div class="txt"><b>{n}. {name}</b><span>{text}</span></div></a>'
    for n, (slug, name, text, bg, *_) in enumerate([original, *VARIANTS], 1))
(root / "tallit.html").write_text(f"""{head}<body>
<div class="wrap">
  <div class="he">יד אל</div>
  <h1>YAD EL: варианты «Таллит»</h1>
  <p>Исходный вариант и четыре новых. Разделы и тексты одинаковые, отличается оформление.</p>
  <div class="grid">
{cards}
  </div>
  <footer>Тексты, даты и цифры — пример для демо.</footer>
</div>
</body>
</html>
""")
print("ok")
