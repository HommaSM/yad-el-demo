"""Build 6-yadel: the flagship tallit demo from 5-tallit plus the client's own logo, drawing and hall photo."""
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src = (root / "5-tallit/index.html").read_text()

block = lambda pattern: re.search(pattern, src, re.S).group(0)
stripes = '<div class="stripes" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'
fringe = block(r'<div class="fringe".*?</div>')
h1 = block(r'<h1 data-i18n="hero.title">.*?</h1>')
kicker = '<span class="kicker" data-i18n="hero.kicker">Messianische Gemeinde in Stuttgart</span>'
latest = block(r'<div class="band" style="padding-top:0">\s*<div class="wrap">\s*<div class="head-row"><h2 data-i18n="sermons.latestT">.*?data-list="latest"></div>\s*</div>\s*</div>')
news = block(r'<div class="band" style="padding-top:0">\s*<div class="wrap">\s*<div class="head-row"><h2 data-i18n="news.title">.*?data-list="news"></div>\s*</div>\s*</div>')

home = f'''<section data-page="home">
  <div class="hero">
    {stripes}
    <div class="stage">
      <img class="side" src="img/hall-l.jpg" alt="" width="180" height="358">
      <div class="hero-in">
        <img class="he-big" src="img/logo.png" alt="יד אל · YAD EL" width="900" height="425">
        {kicker}
        {h1}
        <div class="ctas">
          <a class="btn fill" href="#meet" data-i18n="hero.cta">Gottesdienst besuchen</a>
          <a class="btn" href="#sermons" data-own="live">Live ansehen</a>
        </div>
      </div>
      <img class="side" src="img/hall-r.jpg" alt="" width="180" height="358">
    </div>
    <img class="hall" src="img/hall-band.jpg" alt="" width="636" height="106">
    <div class="stripes b" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    {fringe}
  </div>

  <div class="band visit">
    <div class="wrap two">
      <div>
        <p class="soon" id="soon" aria-live="polite"></p>
        <p class="when-next" id="next"></p>
        <p class="lead" data-i18n="meet.lead"></p>
        <p data-i18n="meet.where"></p>
        <a class="btn gold" href="#contact" data-i18n="meet.route">Route planen</a>
      </div>
      <div><ul class="rows" id="week" data-list="schedule"></ul><p class="sample" data-i18n="sample"></p></div>
    </div>
  </div>

  <div class="band who">
    <div class="wrap">
      <img class="hands" src="img/hands.png" alt="" width="1400" height="933" loading="lazy">
      <h2 data-i18n="about.title">Wer wir sind</h2>
      <p class="intro" data-i18n="hero.sub"></p>
      <figure><blockquote data-i18n="hero.verse"></blockquote><figcaption data-i18n="hero.ref"></figcaption></figure>
      <h3 data-i18n="about.togetherT"></h3>
      <ul class="ticks" data-list="together"></ul>
    </div>
  </div>

  {latest}
  <div class="band give">
    <div class="wrap two">
      <div><h2 data-i18n="don.title">Spenden</h2><p class="lead" data-i18n="don.lead"></p><a class="btn fill" href="#donate" data-i18n="nav.donate">Spenden</a></div>
      <div><h3 data-i18n="don.whereT"></h3><ul class="bars" data-list="where"></ul><p class="sample" data-i18n="sample"></p></div>
    </div>
  </div>
  {news}
</section>

'''

css = '''
/* flagship: client's gold and hall, tallit blue */
:root{--r:6px;--br:4px;--gold:#aa6d18}
.btn{font-weight:500}
.hero h1,.who h2{font-weight:600;text-wrap:balance}
.logo img{display:block;height:44px;width:auto}
.stripes{height:clamp(28px,4vw,48px)}
.stage{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.6fr) minmax(0,1fr);align-items:stretch;max-width:1240px;margin:0 auto}
.side{width:100%;height:100%;min-height:0;object-fit:cover;contain:size}
.hero-in{padding:clamp(24px,4vw,48px) 24px}
.he-big{display:block;width:min(440px,90%);height:auto;margin:0 auto 16px}
.hero h1{font-size:clamp(34px,4.4vw,60px);margin:8px auto 0}
.hall{display:none;width:100%;height:auto}
@media(max-width:860px){.stage{grid-template-columns:minmax(0,1fr)}.side{display:none}.hall{display:block}}
.visit{background:var(--dark);color:var(--on-dark)}
.visit .lead,.visit .sample{color:var(--dark-soft)}
.visit .row{border-color:var(--dark-line);grid-template-columns:1fr auto;gap:4px 16px}
.visit .r-what{grid-column:1/-1;color:var(--dark-soft)}
.visit .r-time{color:#e4b462}
.visit .row.is-next{border-bottom:2px solid #e4b462}
.visit .row.is-next .r-what{color:var(--on-dark)}
.soon{margin:0;color:#e4b462;font-size:18px}.soon::first-letter{text-transform:uppercase}
.when-next{margin:4px 0 24px;font:600 clamp(34px,5vw,64px)/1.1 var(--fh);font-variant-numeric:tabular-nums}
.btn.gold{border-color:#e4b462;color:var(--on-dark)}
.who{text-align:center}
.who .wrap{max-width:760px}
.hands{width:min(520px,100%);height:auto;margin:-64px auto -40px;display:block}
.who .intro{font-size:20px;line-height:1.6;color:var(--soft)}
.who figure{margin:48px 0}
.who blockquote{margin:0;font:500 clamp(26px,3.4vw,40px)/1.3 var(--fh);color:var(--gold);text-wrap:balance}
.who figcaption{margin-top:12px;font-size:15px;color:var(--soft)}
.who .ticks{display:inline-block;text-align:left}
.give{background:var(--paper)}
'''

script = '''<script>
// Next gathering: same order as meet.schedule in site.js (Sat 11:00, Wed 19:00, Fri 18:30).
(() => {
  const SLOTS = [[6, 11, 0], [3, 19, 0], [5, 18, 30]];
  const LIVE = { de: 'Live ansehen', uk: 'Дивитися наживо', en: 'Watch live' };
  const show = () => {
    const now = new Date(), lang = document.documentElement.lang || 'de';
    const at = SLOTS.map(([day, h, m]) => {
      const d = new Date(now);
      d.setDate(now.getDate() + (day - now.getDay() + 7) % 7); d.setHours(h, m, 0, 0);
      if (d <= now) d.setDate(d.getDate() + 7);
      return d;
    });
    const i = at.indexOf(new Date(Math.min(...at)));
    const n = at.reduce((best, d, k) => d < at[best] ? k : best, 0);
    const rows = document.querySelectorAll('#week .row');
    if (!rows[n]) return;
    rows.forEach((r, k) => r.classList.toggle('is-next', k === n));
    const days = Math.round((new Date(at[n]).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 864e5);
    document.getElementById('soon').textContent = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }).format(days, 'day');
    document.getElementById('next').textContent = rows[n].querySelector('.r-day').textContent + ', ' + rows[n].querySelector('.r-time').textContent;
    document.querySelector('[data-own="live"]').textContent = LIVE[lang] || LIVE.de;
  };
  document.addEventListener('yadel:lang', show);
  show();
})();
</script>
'''.replace("    const i = at.indexOf(new Date(Math.min(...at)));\n", "")

start = src.index('<!-- HOME -->') + len('<!-- HOME -->\n')
page = src[:start] + home + src[src.index('<!-- ABOUT -->'):]
page = page.replace('<span class="he">יד אל</span><span class="lat">YAD EL</span></a>', '<img src="img/logo.png" alt="YAD EL" width="900" height="425"></a>', 1)
page = page.replace('</style>', css.lstrip("\n") + '</style>', 1)
# the listener must exist after site.js rendered the lists
page = page.replace('<script src="../shared/motion.js"></script>', '<script src="../shared/motion.js"></script>\n' + script, 1)
assert page.count('img/logo.png') == 2 and 'id="next"' in page

(root / "6-yadel/index.html").write_text(page)
print("ok")
