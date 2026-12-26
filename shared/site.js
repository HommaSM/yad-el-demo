/* YAD EL demo: shared content (DE/UK/EN) and behaviour for all five designs.
   In the real build this content comes from the CMS; the markup hooks stay the same. */
{
const T = {
  de: {
    nav: { home: 'Start', about: 'Über uns', meet: 'Gottesdienste', sermons: 'Predigten', news: 'Aktuelles', prayer: 'Gebet', contact: 'Kontakt', donate: 'Spenden', menu: 'Menü' },
    hero: {
      kicker: 'Messianische Gemeinde in Stuttgart',
      title: 'Ein Haus des Gebets für alle Völker',
      sub: 'Wo Glaube verbindet statt trennt: Gebete in vielen Sprachen, ehrliche Herzen und Respekt füreinander. Willkommen bei YAD EL, wo jeder Mensch zählt.',
      cta: 'Gottesdienst besuchen', donate: 'Spenden',
      verse: '„Mein Haus soll ein Bethaus heißen für alle Völker.“', ref: 'Markus 11,17'
    },
    about: {
      title: 'Wer wir sind',
      text: 'YAD EL ist eine messianische Gemeinde, in der Kultur, Sprache und Herkunft keine Grenzen sind. Hier werden Herzen verbunden und jeder darf so kommen, wie er ist.',
      togetherT: 'Wir kommen zusammen, um',
      together: ['gemeinsam anzubeten und zu beten', 'die Schrift und messianische Texte in offener, freundlicher Atmosphäre zu studieren', 'Erfahrungen, Unterstützung und Wärme zu teilen', 'einen Ort zu schaffen, an dem Kultur, Sprache und Herkunft keine Rolle spielen'],
      historyT: 'Unsere Geschichte', history: 'Hier erzählt die Gemeinde, wie YAD EL entstanden ist. Den Text liefert die Gemeinde.',
      beliefT: 'Was wir glauben',
      beliefs: ['Jeschua (Jesus) ist der verheißene Messias Israels und der Völker.', 'Die ganze Heilige Schrift, Tanach und Neues Testament, ist Gottes Wort.', 'Juden und Menschen aus den Völkern sind in ihm eine Familie.', 'Gebet, Gemeinschaft und Nächstenliebe tragen unser Leben.'],
      teamT: 'Dienste und Verantwortliche', photo: 'Foto der Gemeinde',
      team: [['Name folgt', 'Gemeindeleitung'], ['Name folgt', 'Lobpreis'], ['Name folgt', 'Kinder und Jugend']]
    },
    meet: {
      title: 'Gottesdienste und Treffen', lead: 'Jeder ist willkommen, auch zum ersten Mal und ohne Anmeldung.',
      schedule: [['Samstag', '11:00', 'Schabbat-Gottesdienst'], ['Mittwoch', '19:00', 'Gebetsabend'], ['Freitag', '18:30', 'Bibelabend zum Schabbat']],
      prayerT: 'Gebetszeiten',
      prayer: [['Täglich', '07:00', 'Morgengebet online'], ['Mittwoch', '19:00', 'Gemeinsames Gebet'], ['Samstag', '10:30', 'Gebet vor dem Gottesdienst']],
      whereT: 'Adresse', where: 'Straße und Hausnummer folgen, Stuttgart', route: 'Route planen'
    },
    sermons: {
      title: 'Predigten', lead: 'Video, Audio und Archiv. Neue Predigten lädt die Gemeinde selbst hoch.',
      all: 'Alle', video: 'Video', audio: 'Audio', watch: 'Ansehen', listen: 'Anhören', archive: 'Zum Archiv',
      items: [['video', '12.12.2026', 'Ein Licht für die Völker', 'Jesaja 49'], ['audio', '05.12.2026', 'Deine rechte Hand hält mich', 'Psalm 118'], ['video', '28.11.2026', 'Das Bethaus für alle', 'Markus 11'], ['audio', '21.11.2026', 'Die Treue Gottes zu Israel', 'Römer 11'], ['video', '14.11.2026', 'Schalom: Frieden, der bleibt', 'Johannes 14'], ['audio', '07.11.2026', 'Die Hand Gottes', 'Psalm 139'], ['video', '31.10.2026', 'Rut: Dein Volk ist mein Volk', 'Rut 1'], ['audio', '24.10.2026', 'Glaube, der verbindet', 'Epheser 2']],
      latestT: 'Neueste Predigten', search: 'Predigt suchen', empty: 'Nichts gefunden.'
    },
    news: {
      title: 'Aktuelles und Termine',
      items: [['08.01.2027', 'Gemeinsamer Schabbat-Abend', 'Wir beginnen das Jahr mit einem Abendessen, Liedern und Gebet. Bitte etwas zum Teilen mitbringen.'], ['13.01.2027', 'Bibelabend: die Psalmen', 'Eine neue Reihe über die Psalmen, auf Deutsch und Ukrainisch.'], ['24.01.2027', 'Gemeindeausflug', 'Ein Tag gemeinsam unterwegs. Details folgen in der Gemeinde.']]
    },
    pray: {
      title: 'Gebetsanliegen', lead: 'Teile dein Anliegen. Unser Gebetsteam betet vertraulich dafür.',
      name: 'Dein Name (optional)', text: 'Wofür dürfen wir beten?', anon: 'Nur für das Gebetsteam sichtbar', send: 'Anliegen senden',
      thanks: 'Danke. Wir beten für dich. (Demo: es wurde nichts gesendet.)'
    },
    don: {
      title: 'Spenden', lead: 'Deine Spende trägt die Gemeinde. Sicher per PayPal oder Karte, einmalig oder monatlich.',
      once: 'Einmalig', monthly: 'Monatlich', other: 'Anderer Betrag', paypal: 'Mit PayPal spenden', card: 'Mit Karte spenden',
      secure: 'Verschlüsselte Zahlung über PayPal und Stripe. Spendenquittung auf Wunsch.',
      sumOnce: 'einmalig', sumMonthly: 'pro Monat',
      demo: 'Demo: hier öffnet sich die sichere Zahlung bei {p}. Es wird nichts abgebucht.',
      whereT: 'Wofür deine Spende eingesetzt wird',
      where: [['Gemeinderäume und Miete', 40], ['Hilfe für Bedürftige', 25], ['Kinder und Jugend', 20], ['Medien und Mission', 15]]
    },
    contact: {
      title: 'Kontakt', lead: 'Schreib uns oder komm einfach vorbei.',
      addr: 'Adresse folgt, Stuttgart', mail: 'E-Mail folgt', map: 'Hier wird die Karte eingebunden',
      name: 'Name', email: 'E-Mail', msg: 'Nachricht', send: 'Nachricht senden',
      thanks: 'Danke für deine Nachricht! (Demo: es wurde nichts gesendet.)', social: 'Soziale Netzwerke'
    },
    foot: { verse: '„Deine rechte Hand hat mich gehalten.“ Psalm 18,36', rights: 'YAD EL, Stuttgart', imprint: 'Impressum', privacy: 'Datenschutz' },
    sample: 'Beispielinhalte für die Demo, werden durch echte Angaben ersetzt.',
    home: { tilesT: 'Was möchtest du tun?', back: 'Zur Startseite' },
    tiles: [['meet', 'Gottesdienste', 'Zeiten, Adresse, Gebetszeiten'], ['sermons', 'Predigten', 'Video und Audio anhören'], ['prayer', 'Gebetsanliegen', 'Wir beten für dich'], ['donate', 'Spenden', 'Sicher mit PayPal oder Karte'], ['about', 'Über uns', 'Geschichte und Glaube'], ['contact', 'Kontakt', 'Schreib uns oder komm vorbei']]
  },
  uk: {
    nav: { home: 'Головна', about: 'Про нас', meet: 'Зібрання', sermons: 'Проповіді', news: 'Новини', prayer: 'Молитва', contact: 'Контакти', donate: 'Пожертвувати', menu: 'Меню' },
    hero: {
      kicker: 'Месіанська громада в Штутгарті',
      title: 'Дім молитви для всіх народів',
      sub: 'Тут віра об’єднує, а не розділяє: молитви різними мовами, щирі серця й повага одне до одного. Ласкаво просимо до YAD EL, де важливий кожен.',
      cta: 'Прийти на зібрання', donate: 'Пожертвувати',
      verse: '«Дім Мій назветься домом молитви для всіх народів».', ref: 'Марка 11:17'
    },
    about: {
      title: 'Хто ми',
      text: 'YAD EL — месіанська громада, де культура, мова й походження не розділяють. Тут єднаються серця, і кожен може прийти таким, яким він є.',
      togetherT: 'Ми збираємося, щоб',
      together: ['разом поклонятися й молитися', 'вивчати Писання та месіанські тексти у відкритій, дружній атмосфері', 'ділитися досвідом, підтримкою й теплом', 'створювати місце, де культура, мова й походження не мають значення'],
      historyT: 'Наша історія', history: 'Тут громада розповість, як з’явився YAD EL. Текст надасть громада.',
      beliefT: 'У що ми віримо',
      beliefs: ['Єшуа (Ісус) — обіцяний Месія Ізраїлю та народів.', 'Усе Писання, Танах і Новий Заповіт, — Слово Боже.', 'Євреї та люди з народів — одна родина в Ньому.', 'Молитва, спілкування й любов до ближнього — основа нашого життя.'],
      teamT: 'Служіння та служителі', photo: 'Фото громади',
      team: [['Ім’я згодом', 'Керівництво громади'], ['Ім’я згодом', 'Прославлення'], ['Ім’я згодом', 'Діти та молодь']]
    },
    meet: {
      title: 'Зібрання та зустрічі', lead: 'Приходьте всі, зокрема вперше й без запису.',
      schedule: [['Субота', '11:00', 'Суботнє богослужіння'], ['Середа', '19:00', 'Молитовний вечір'], ['П’ятниця', '18:30', 'Біблійний вечір перед Шабатом']],
      prayerT: 'Розклад молитов',
      prayer: [['Щодня', '07:00', 'Ранкова молитва онлайн'], ['Середа', '19:00', 'Спільна молитва'], ['Субота', '10:30', 'Молитва перед служінням']],
      whereT: 'Адреса', where: 'Вулиця й будинок — згодом, Штутгарт', route: 'Прокласти маршрут'
    },
    sermons: {
      title: 'Проповіді', lead: 'Відео, аудіо та архів. Нові проповіді громада завантажує сама.',
      all: 'Усі', video: 'Відео', audio: 'Аудіо', watch: 'Дивитися', listen: 'Слухати', archive: 'Увесь архів',
      items: [['video', '12.12.2026', 'Світло для народів', 'Ісая 49'], ['audio', '05.12.2026', 'Твоя правиця тримає мене', 'Псалом 118'], ['video', '28.11.2026', 'Дім молитви для всіх', 'Марка 11'], ['audio', '21.11.2026', 'Вірність Бога Ізраїлю', 'Римлян 11'], ['video', '14.11.2026', 'Шалом: мир, що залишається', 'Івана 14'], ['audio', '07.11.2026', 'Рука Божа', 'Псалом 139'], ['video', '31.10.2026', 'Рут: твій народ — мій народ', 'Рут 1'], ['audio', '24.10.2026', 'Віра, що єднає', 'Ефесян 2']],
      latestT: 'Нові проповіді', search: 'Пошук проповіді', empty: 'Нічого не знайдено.'
    },
    news: {
      title: 'Новини та заходи',
      items: [['08.01.2027', 'Спільний суботній вечір', 'Починаємо рік з вечері, пісень і молитви. Принесіть щось до спільного столу.'], ['13.01.2027', 'Біблійний вечір: Псалми', 'Новий цикл про Псалми німецькою та українською.'], ['24.01.2027', 'Поїздка громади', 'День разом у дорозі. Подробиці розповімо в громаді.']]
    },
    pray: {
      title: 'Молитовні прохання', lead: 'Поділіться своїм проханням. Молитовна команда помолиться конфіденційно.',
      name: 'Ваше ім’я (необов’язково)', text: 'За що нам помолитися?', anon: 'Бачить лише молитовна команда', send: 'Надіслати прохання',
      thanks: 'Дякуємо. Ми молимося за вас. (Демо: нічого не надіслано.)'
    },
    don: {
      title: 'Пожертви', lead: 'Ваша пожертва підтримує громаду. Безпечно через PayPal або карткою, разово чи щомісяця.',
      once: 'Разово', monthly: 'Щомісяця', other: 'Інша сума', paypal: 'Пожертвувати через PayPal', card: 'Пожертвувати карткою',
      secure: 'Захищена оплата через PayPal і Stripe. Квитанція на запит.',
      sumOnce: 'разово', sumMonthly: 'на місяць',
      demo: 'Демо: тут відкриється безпечна оплата {p}. Гроші не списуються.',
      whereT: 'На що йдуть пожертви',
      where: [['Приміщення та оренда', 40], ['Допомога нужденним', 25], ['Діти та молодь', 20], ['Медіа та місія', 15]]
    },
    contact: {
      title: 'Контакти', lead: 'Напишіть нам або просто приходьте.',
      addr: 'Адреса згодом, Штутгарт', mail: 'E-mail згодом', map: 'Тут буде карта',
      name: 'Ім’я', email: 'E-mail', msg: 'Повідомлення', send: 'Надіслати',
      thanks: 'Дякуємо за повідомлення! (Демо: нічого не надіслано.)', social: 'Соцмережі'
    },
    foot: { verse: '«Правиця Твоя мене підтримує». Псалом 18:36', rights: 'YAD EL, Штутгарт', imprint: 'Impressum', privacy: 'Конфіденційність' },
    sample: 'Приклад наповнення для демо, замінимо реальними даними.',
    home: { tilesT: 'Що ви хочете зробити?', back: 'На головну' },
    tiles: [['meet', 'Зібрання', 'Час, адреса, розклад молитов'], ['sermons', 'Проповіді', 'Дивитися й слухати'], ['prayer', 'Молитовне прохання', 'Ми помолимося за вас'], ['donate', 'Пожертвувати', 'Безпечно через PayPal або картку'], ['about', 'Про нас', 'Історія та віра'], ['contact', 'Контакти', 'Напишіть нам або приходьте']]
  },
  en: {
    nav: { home: 'Home', about: 'About', meet: 'Gatherings', sermons: 'Sermons', news: 'News', prayer: 'Prayer', contact: 'Contact', donate: 'Donate', menu: 'Menu' },
    hero: {
      kicker: 'Messianic community in Stuttgart',
      title: 'A house of prayer for all nations',
      sub: 'Where faith unites rather than divides: prayers in many languages, sincere hearts and respect for one another. Welcome to YAD EL, where every person matters.',
      cta: 'Visit a service', donate: 'Donate',
      verse: '“My house shall be called a house of prayer for all nations.”', ref: 'Mark 11:17'
    },
    about: {
      title: 'Who we are',
      text: 'YAD EL is a Messianic community where culture, language and background don’t divide. Here hearts connect, and everyone can come as they are.',
      togetherT: 'We come together to',
      together: ['worship and pray as a community', 'study Scripture and Messianic texts in a friendly, open atmosphere', 'share experiences, support and warmth', 'create a space where culture, language and background don’t matter'],
      historyT: 'Our story', history: 'Here the community tells how YAD EL began. The community will provide the text.',
      beliefT: 'What we believe',
      beliefs: ['Yeshua (Jesus) is the promised Messiah of Israel and the nations.', 'All of Scripture, Tanakh and New Testament, is God’s Word.', 'Jews and people from the nations are one family in him.', 'Prayer, fellowship and love for our neighbour carry our life.'],
      teamT: 'Ministries and leaders', photo: 'Community photo',
      team: [['Name to come', 'Community leadership'], ['Name to come', 'Worship'], ['Name to come', 'Children and youth']]
    },
    meet: {
      title: 'Services and gatherings', lead: 'Everyone is welcome, including first-timers, no sign-up needed.',
      schedule: [['Saturday', '11:00', 'Shabbat service'], ['Wednesday', '19:00', 'Prayer evening'], ['Friday', '18:30', 'Bible evening before Shabbat']],
      prayerT: 'Prayer times',
      prayer: [['Daily', '07:00', 'Morning prayer online'], ['Wednesday', '19:00', 'Prayer together'], ['Saturday', '10:30', 'Prayer before the service']],
      whereT: 'Address', where: 'Street and number to come, Stuttgart', route: 'Get directions'
    },
    sermons: {
      title: 'Sermons', lead: 'Video, audio and archive. The community uploads new sermons itself.',
      all: 'All', video: 'Video', audio: 'Audio', watch: 'Watch', listen: 'Listen', archive: 'Full archive',
      items: [['video', '12.12.2026', 'A light to the nations', 'Isaiah 49'], ['audio', '05.12.2026', 'Your right hand holds me', 'Psalm 118'], ['video', '28.11.2026', 'A house of prayer for all', 'Mark 11'], ['audio', '21.11.2026', 'God’s faithfulness to Israel', 'Romans 11'], ['video', '14.11.2026', 'Shalom: a peace that stays', 'John 14'], ['audio', '07.11.2026', 'The hand of God', 'Psalm 139'], ['video', '31.10.2026', 'Ruth: your people, my people', 'Ruth 1'], ['audio', '24.10.2026', 'A faith that unites', 'Ephesians 2']],
      latestT: 'Latest sermons', search: 'Search sermons', empty: 'Nothing found.'
    },
    news: {
      title: 'News and events',
      items: [['08.01.2027', 'Shabbat evening together', 'We start the year with dinner, songs and prayer. Please bring something to share.'], ['13.01.2027', 'Bible evening: the Psalms', 'A new series on the Psalms, in German and Ukrainian.'], ['24.01.2027', 'Community trip', 'A day out together. Details to follow at the community.']]
    },
    pray: {
      title: 'Prayer requests', lead: 'Share your request. Our prayer team will pray for it in confidence.',
      name: 'Your name (optional)', text: 'What can we pray for?', anon: 'Visible to the prayer team only', send: 'Send request',
      thanks: 'Thank you. We are praying for you. (Demo: nothing was sent.)'
    },
    don: {
      title: 'Donate', lead: 'Your gift carries the community. Securely with PayPal or card, once or monthly.',
      once: 'One-time', monthly: 'Monthly', other: 'Other amount', paypal: 'Donate with PayPal', card: 'Donate by card',
      secure: 'Encrypted payment via PayPal and Stripe. Donation receipt on request.',
      sumOnce: 'one-time', sumMonthly: 'per month',
      demo: 'Demo: the secure {p} payment opens here. Nothing is charged.',
      whereT: 'Where your gift goes',
      where: [['Rooms and rent', 40], ['Help for people in need', 25], ['Children and youth', 20], ['Media and mission', 15]]
    },
    contact: {
      title: 'Contact', lead: 'Write to us or just drop by.',
      addr: 'Address to come, Stuttgart', mail: 'Email to come', map: 'The map goes here',
      name: 'Name', email: 'Email', msg: 'Message', send: 'Send message',
      thanks: 'Thanks for your message! (Demo: nothing was sent.)', social: 'Social media'
    },
    foot: { verse: '“Your right hand has held me fast.” Psalm 18:35', rights: 'YAD EL, Stuttgart', imprint: 'Imprint', privacy: 'Privacy' },
    sample: 'Sample content for the demo, to be replaced with real details.',
    home: { tilesT: 'What would you like to do?', back: 'Back to home' },
    tiles: [['meet', 'Gatherings', 'Times, address, prayer times'], ['sermons', 'Sermons', 'Watch and listen'], ['prayer', 'Prayer request', 'We will pray for you'], ['donate', 'Donate', 'Securely with PayPal or card'], ['about', 'About us', 'Story and faith'], ['contact', 'Contact', 'Write to us or drop by']]
  }
};

const LANGS = ['de', 'uk', 'en'];
const KEY = 'yadel-lang';
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const get = (o, path) => path.split('.').reduce((a, k) => (a == null ? a : a[k]), o);

const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  wave: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>'
};

const rows = list => list.map(([d, h, w]) => `<li class="row"><span class="r-day">${esc(d)}</span><span class="r-time">${esc(h)}</span><span class="r-what">${esc(w)}</span></li>`).join('');

const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const TILE_ICON = {
  meet: svg('M4 21V10l8-6 8 6v11M9 21v-6h6v6'),
  sermons: svg('M4 6h16v10H4zM10 9l4 2-4 2zM8 20h8'),
  prayer: svg('M12 21c-4-3-7-6-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 4-3 7-7 10z'),
  donate: svg('M12 3v18M16.5 7.5C16 6 14.3 5 12 5 9.5 5 8 6.3 8 8c0 4 8.5 2.5 8.5 7 0 1.8-1.7 3-4.5 3-2.5 0-4.2-1-4.8-2.6'),
  about: svg('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6'),
  contact: svg('M3 6h18v12H3zM3 7l9 6 9-6')
};

const sermonCard = t => ([type, date, title, ref]) => `
    <article class="s-card" data-type="${type}">
      <div class="s-thumb">${type === 'video' ? ICON.play : ICON.wave}</div>
      <div class="s-body">
        <span class="s-meta">${esc(date)} · ${esc(t.sermons[type])}</span>
        <h3>${esc(title)}</h3>
        <span class="s-ref">${esc(ref)}</span>
        <a class="s-link" href="#sermons">${esc(type === 'video' ? t.sermons.watch : t.sermons.listen)}</a>
      </div>
    </article>`;

const LISTS = {
  tiles: t => t.tiles.map(([page, h, p]) => `<a class="tile" href="#${page}"><span class="t-ico">${TILE_ICON[page]}</span><b>${esc(h)}</b><span>${esc(p)}</span></a>`).join(''),
  together: t => t.about.together.map(x => `<li>${esc(x)}</li>`).join(''),
  beliefs: t => t.about.beliefs.map(x => `<li>${esc(x)}</li>`).join(''),
  team: t => t.about.team.map(([n, r]) => `<div class="person"><span class="avatar" aria-hidden="true"></span><b>${esc(n)}</b><span>${esc(r)}</span></div>`).join(''),
  schedule: t => rows(t.meet.schedule),
  prayer: t => rows(t.meet.prayer),
  latest: t => t.sermons.items.slice(0, 3).map(sermonCard(t)).join(''),
  sermons: t => t.sermons.items.map(sermonCard(t)).join(''),
  news: t => t.news.items.map(([d, h, p]) => `<article class="n-card"><time>${esc(d)}</time><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join(''),
  where: t => t.don.where.map(([l, p]) => `<li class="bar"><div class="bar-top"><span>${esc(l)}</span><b>${p}%</b></div><div class="bar-track"><i style="width:${p}%"></i></div></li>`).join('')
};

const emit = n => document.dispatchEvent(new Event(n));
const state = { lang: 'de', freq: 'once', amt: 50, filter: 'all', query: '' };
const dict = () => T[state.lang];

// Library filter: type chips + search, applied to the sermon library only.
function applyFilter(f) {
  state.filter = f;
  $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
  const q = state.query.trim().toLowerCase();
  let shown = 0;
  $$('[data-list="sermons"] .s-card').forEach(c => {
    const ok = (f === 'all' || c.dataset.type === f) && (!q || c.textContent.toLowerCase().includes(q));
    c.hidden = !ok;
    if (ok) shown++;
  });
  const empty = document.getElementById('s-empty');
  if (empty) empty.hidden = shown > 0;
  emit('yadel:filter');
}

// Each <section data-page="…"> is one page; the URL hash picks it (#sermons, #donate …).
function route() {
  const pages = $$('[data-page]');
  if (!pages.length) return;
  const id = decodeURIComponent(location.hash.slice(1)) || 'home';
  const target = pages.find(p => p.dataset.page === id) || pages.find(p => p.dataset.page === 'home');
  pages.forEach(p => { p.hidden = p !== target; });
  $$('a[href^="#"]').forEach(a => {
    if (a.getAttribute('href') === `#${target.dataset.page}` && a.closest('.nav, .foot-nav')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.body.dataset.current = target.dataset.page;
  document.body.classList.remove('nav-open');
  window.scrollTo(0, 0);
  emit('yadel:page');
}
addEventListener('hashchange', route);

function updateDonation() {
  const d = dict().don;
  $$('[data-freq]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.freq === state.freq)));
  $$('[data-amt]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.amt) === state.amt)));
  const sum = document.getElementById('don-sum');
  if (sum) sum.textContent = `${state.amt} € ${state.freq === 'once' ? d.sumOnce : d.sumMonthly}`;
}

function applyLang(lang) {
  emit('yadel:before-lang');
  state.lang = LANGS.includes(lang) ? lang : 'de';
  const d = dict();
  document.documentElement.lang = state.lang;
  $$('[data-i18n]').forEach(el => { const v = get(d, el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
  $$('[data-i18n-ph]').forEach(el => { const v = get(d, el.dataset.i18nPh); if (typeof v === 'string') { el.placeholder = v; el.setAttribute('aria-label', v); } });
  $$('[data-list]').forEach(el => { const f = LISTS[el.dataset.list]; if (f) el.innerHTML = f(d); });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
  $$('[data-thanks], #don-msg').forEach(el => { el.hidden = true; });
  applyFilter(state.filter);
  updateDonation();
  try { localStorage.setItem(KEY, state.lang); } catch (e) { /* storage unavailable: language just isn't remembered */ }
  emit('yadel:lang');
}

function show(el, text) {
  if (!el) return;
  el.textContent = text;
  el.hidden = false;
}

document.addEventListener('click', e => {
  const b = e.target.closest('button, a');
  if (!b) return;
  if (b.dataset.lang) applyLang(b.dataset.lang);
  else if (b.dataset.filter) applyFilter(b.dataset.filter);
  else if (b.dataset.freq) { state.freq = b.dataset.freq; updateDonation(); }
  else if (b.dataset.amt) {
    state.amt = Number(b.dataset.amt);
    const c = document.getElementById('don-custom');
    if (c) c.value = '';
    updateDonation();
  } else if (b.dataset.pay) show(document.getElementById('don-msg'), dict().don.demo.replace('{p}', b.dataset.pay));
  else if (b.classList.contains('menu-btn')) {
    const open = document.body.classList.toggle('nav-open');
    b.setAttribute('aria-expanded', String(open));
  } else if (b.closest('.nav') && b.tagName === 'A') document.body.classList.remove('nav-open');
});

document.addEventListener('input', e => {
  if (e.target.id === 's-search') { state.query = e.target.value; applyFilter(state.filter); return; }
  if (e.target.id !== 'don-custom') return;
  const v = Math.round(Number(e.target.value));
  if (v > 0 && v <= 100000) { state.amt = v; updateDonation(); }
});

document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-form]');
  if (!f) return;
  e.preventDefault();
  show(f.querySelector('[data-thanks]'), dict()[f.dataset.form === 'prayer' ? 'pray' : 'contact'].thanks);
  f.reset();
});

let saved = 'de';
try { saved = localStorage.getItem(KEY) || 'de'; } catch (e) { /* storage unavailable */ }
applyLang(saved);
route();
}
