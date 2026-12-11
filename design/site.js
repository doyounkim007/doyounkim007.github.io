/* =====================================================================
   화면을 그려 주는 코드
   content 폴더의 내용 파일을 읽어서 페이지를 만들어요.
   내용만 고칠 때는 이 파일을 건드리지 않아도 돼요.
   ===================================================================== */

window.SITE = {};

(function () {
  // ---- 다크모드 상태를 화면이 그려지기 전에 먼저 적용 ----
  var root = document.documentElement;
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('theme'); } catch (e) {}
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    root.setAttribute('data-theme', 'dark');
  }

  // content 폴더의 파일 이름과, 그 파일이 만드는 이름
  var FILES = {
    profile: 'content/profile.js',
    news: 'content/news.js',
    research: 'content/research.js',
    education: 'content/education.js',
    experience: 'content/experience.js',
    publications: 'content/publications.js',
    patents: 'content/patents.js',
    presentations: 'content/presentations.js',
    awards: 'content/awards.js',
    gallery: 'content/gallery.js',
    skills: 'content/skills.js'
  };

  // ---------------- 작은 도구들 ----------------
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // 간단한 서식: **굵게**, *기울임*, [글자](링크)
  function md(s) {
    var t = esc(s);
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, text, url) {
      var ext = /^https?:/i.test(url) ? ' target="_blank" rel="noopener"' : '';
      return '<a href="' + url + '"' + ext + '>' + text + '</a>';
    });
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return t;
  }

  function list(x) { return Array.isArray(x) ? x : []; }
  function has(x) { return x != null && String(x).trim() !== ''; }

  // 저자 목록에서 내 이름을 굵게 + 밑줄
  function authors(s) {
    var t = esc(s);
    var names = list((SITE.profile || {}).myNames).slice().sort(function (a, b) { return b.length - a.length; });
    var marks = [];
    names.forEach(function (n, i) {
      var key = '\u0000' + i + '\u0000';
      t = t.split(esc(n)).join(key);
      marks.push([key, '<span class="me">' + esc(n) + '</span>']);
    });
    marks.forEach(function (m) { t = t.split(m[0]).join(m[1]); });
    return t;
  }

  function link(url, text, cls) {
    var ext = /^https?:/i.test(url) ? ' target="_blank" rel="noopener"' : '';
    return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + esc(url) + '"' + ext + '>' + text + '</a>';
  }

  function section(id, title, countText, inner) {
    return '<section id="' + id + '"><h2>' + esc(title) +
      (has(countText) ? ' <span class="count">(' + esc(countText) + ')</span>' : '') +
      '</h2>' + inner + '</section>';
  }

  function entry(when, whatHtml, extraClass) {
    return '<div class="entry' + (extraClass ? ' ' + extraClass : '') + '"><div class="when">' + esc(when) +
      '</div><div class="what">' + whatHtml + '</div></div>';
  }

  var ICONS = {
    cv: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    scholar: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    email: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    linkedin: '<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    orcid: '<circle cx="12" cy="12" r="10"/><path d="M8 8v8M8 6v.01M12 8h2.5a4 4 0 0 1 0 8H12z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + (ICONS[name] || ICONS.link) + '</svg>';
  }

  // ---------------- 각 섹션 그리기 ----------------
  function renderHero(p) {
    var bio = list(p.bio).map(function (b) { return '<p class="bio">' + md(b) + '</p>'; }).join('');

    var btns = [];
    if (has(p.cv)) btns.push(link(p.cv, icon('cv') + ' CV', 'btn'));
    list(p.links).forEach(function (l) {
      if (has(l.url)) btns.push(link(l.url, icon(l.icon) + ' ' + esc(l.label), 'btn'));
    });
    if (has(p.email)) btns.push(link('mailto:' + p.email, icon('email') + ' Email', 'btn'));

    var initials = esc(p.initials || '');
    var photo = has(p.photo)
      ? '<img class="photo" src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" style="object-position:' + esc(p.photoPosition || '50% 30%') + '"' +
        ' onerror="this.outerHTML=\'<div class=&quot;photo-fallback&quot;>' + initials + '</div>\'">'
      : '<div class="photo-fallback">' + initials + '</div>';

    return '<div class="hero"><h1>' + esc(p.name) + '</h1>' +
      '<p class="tagline">' + esc(p.tagline) + '</p>' + bio +
      '<div class="buttons">' + btns.join('') + '</div>' +
      '<div class="photo-wrap">' + photo + '</div></div>';
  }

  function renderNews(items) {
    if (!list(items).length) return '';
    var html = list(items).map(function (n) { return entry(n.date, md(n.text), 'compact'); }).join('');
    return section('news', 'News', '', html);
  }

  function renderResearch(r) {
    if (!r) return '';
    var html = '';
    if (has(r.intro)) html += '<p>' + md(r.intro) + '</p>';
    if (list(r.topics).length) {
      html += '<ul class="topics">' + r.topics.map(function (t) { return '<li>' + md(t) + '</li>'; }).join('') + '</ul>';
    }
    if (has(r.image)) {
      html += '<figure class="figure"><img src="' + esc(r.image) + '" alt="' + esc(r.imageCaption || 'Research overview') + '">' +
        (has(r.imageCaption) ? '<figcaption>' + md(r.imageCaption) + '</figcaption>' : '') + '</figure>';
    }
    return section('research', r.title || 'Research Interests', '', html);
  }

  function renderEducation(items) {
    if (!list(items).length) return '';
    var html = items.map(function (e) {
      var what = '<strong>' + md(e.degree) + '</strong>' + (has(e.school) ? ', ' + md(e.school) : '');
      if (list(e.details).length) what += '<br><span class="sub">' + e.details.map(md).join(' · ') + '</span>';
      return entry(e.period, what);
    }).join('');
    return section('education', 'Education', '', html);
  }

  function renderExperience(items) {
    if (!list(items).length) return '';
    var html = items.map(function (e) {
      var what = '<strong>' + md(e.position) + '</strong>' + (e.pi ? '<span class="tag">PI</span>' : '');
      if (has(e.project)) what += '<br>“' + md(e.project) + '”';
      if (has(e.funder)) what += ' <span class="sub">— ' + md(e.funder) + '</span>';
      return entry(e.period, what);
    }).join('');
    return section('experience', 'Research Experience', '', html);
  }

  function refsList(items, itemHtml) {
    var n = items.length;
    return '<ol class="refs">' + items.map(function (it, i) {
      return '<li data-n="' + (n - i) + '">' + itemHtml(it) + '</li>';
    }).join('') + '</ol>';
  }

  function paperHtml(p) {
    var s = authors(p.authors) + ', <span class="title">“' + md(p.title) + '”</span>, ';
    if (has(p.journal)) {
      s += '<span class="venue">' + esc(p.journal) + '</span>' +
        (has(p.volume) ? ' ' + esc(p.volume) : '') +
        (has(p.year) ? ' (' + esc(p.year) + ')' : '');
    } else if (has(p.status)) {
      s += '<span class="venue">' + esc(p.status) + '</span>';
    }
    s += '.';
    if (has(p.doi)) {
      var doi = String(p.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//i, '');
      s += ' ' + link('https://doi.org/' + doi, 'doi:' + esc(doi), 'doi');
    }
    list(p.links).forEach(function (l) {
      if (has(l.url)) s += ' · ' + link(l.url, esc(l.label), 'doi');
    });
    return s;
  }

  function renderPublications(pub) {
    if (!pub) return '';
    var html = has(pub.summary) ? '<p class="count">' + esc(pub.summary) + '</p>' : '';
    list(pub.groups).forEach(function (g) {
      if (!list(g.items).length) return;
      html += '<h3>' + esc(g.title) + '</h3>' + refsList(g.items, paperHtml);
    });
    return section('publications', 'Publications', '', html);
  }

  function renderPatents(pat) {
    if (!pat || !list(pat.items).length) return '';
    var html = refsList(pat.items, function (p) {
      return authors(p.authors) + ', <em>“' + md(p.title) + '”</em>, ' + esc(p.number) + '.';
    });
    return section('patents', 'Patents', pat.summary, html);
  }

  function renderPresentations(pr) {
    if (!pr || !list(pr.items).length) return '';
    var html = refsList(pr.items, function (p) {
      return authors(p.authors) + ', <span class="title">“' + md(p.title) + '”</span>, ' +
        '<span class="venue">' + esc(p.venue) + '</span>' + (has(p.date) ? ' (' + esc(p.date) + ')' : '') +
        (has(p.type) ? '<span class="tag">' + esc(p.type) + '</span>' : '');
    });
    return section('presentations', 'Presentations', pr.summary, html);
  }

  function renderAwards(items) {
    if (!list(items).length) return '';
    var html = items.map(function (a) {
      return entry(a.date, '<strong>' + md(a.title) + '</strong>' + (has(a.org) ? ' <span class="sub">— ' + md(a.org) + '</span>' : ''));
    }).join('');
    return section('awards', 'Honors & Awards', '', html);
  }

  // ---------------- Academic Activities (Gallery) ----------------
  // 서식 기호를 뺀 순수 글자 (사진 설명을 alt 글로 쓸 때)
  function plain(s) {
    return String(s == null ? '' : s)
      .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
      .replace(/\*+/g, '');
  }

  function galleryItems() {
    var g = SITE.gallery;
    return g ? list(g.items).filter(function (it) { return it && has(it.photo); }) : [];
  }

  function captionHtml(it) {
    return md(it.caption) + (has(it.link) ? ' ' + link(it.link, 'More&nbsp;→') : '');
  }

  // 사진 파일을 찾지 못하면 깨진 그림 대신 안내 상자를 보여줌
  SITE._missingPhoto = function (img) {
    var box = document.createElement('div');
    box.className = 'g-missing';
    box.innerHTML = 'Photo not found<br><code>' + esc(img.getAttribute('src')) + '</code>';
    img.parentNode.replaceChild(box, img);
  };

  function renderGallery(g) {
    var items = galleryItems();
    if (!items.length) return '';

    var cats = [];
    items.forEach(function (it) {
      if (has(it.category) && cats.indexOf(it.category) < 0) cats.push(it.category);
    });

    var html = has(g.intro) ? '<p>' + md(g.intro) + '</p>' : '';
    if (cats.length > 1) {
      html += '<div class="gallery-filters" role="group" aria-label="Filter photos">' +
        '<button type="button" class="chip active" data-cat="">All</button>' +
        cats.map(function (c) {
          return '<button type="button" class="chip" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
        }).join('') + '</div>';
    }

    html += '<div class="gallery-grid">' + items.map(function (it, i) {
      return '<figure class="g-card" data-cat="' + esc(it.category || '') + '" data-i="' + i + '">' +
        '<button type="button" class="g-photo" aria-label="Enlarge photo">' +
          '<img src="' + esc(it.photo) + '" alt="' + esc(it.alt || plain(it.caption)) + '" loading="lazy"' +
          ' style="object-position:' + esc(it.position || '50% 50%') + '" onerror="SITE._missingPhoto(this)">' +
        '</button>' +
        '<figcaption>' +
          '<div class="g-meta"><span class="g-date">' + esc(it.date) + '</span>' +
            (has(it.category) ? '<span class="tag">' + esc(it.category) + '</span>' : '') + '</div>' +
          '<div class="g-caption">' + captionHtml(it) + '</div>' +
        '</figcaption></figure>';
    }).join('') + '</div>';

    html += '<div class="g-more-wrap"><button type="button" class="btn g-more" hidden></button></div>';
    return section('gallery', g.title || 'Gallery', '', html);
  }

  // 분류 버튼, "Show all" 버튼, 사진 크게 보기
  function setupGallery() {
    var sec = document.getElementById('gallery');
    if (!sec) return;
    var items = galleryItems();
    var limit = parseInt(SITE.gallery.showFirst, 10) || 0;
    var cards = [].slice.call(sec.querySelectorAll('.g-card'));
    var moreBtn = sec.querySelector('.g-more');
    var cat = '';
    var expanded = false;

    function matching() {
      return cards.filter(function (c) { return !cat || c.getAttribute('data-cat') === cat; });
    }

    function apply() {
      var m = matching();
      cards.forEach(function (c) { c.hidden = true; });
      m.forEach(function (c, i) { c.hidden = !expanded && limit > 0 && i >= limit; });
      var hiddenCount = (!expanded && limit > 0) ? Math.max(0, m.length - limit) : 0;
      moreBtn.hidden = hiddenCount === 0;
      moreBtn.textContent = 'Show all (' + m.length + ')';
    }

    [].slice.call(sec.querySelectorAll('.chip')).forEach(function (chip, _, chips) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        cat = chip.getAttribute('data-cat');
        expanded = false;
        apply();
      });
    });
    moreBtn.addEventListener('click', function () { expanded = true; apply(); });
    apply();

    // ---- 사진 크게 보기 ----
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<button type="button" class="lb-btn lb-close" aria-label="Close">×</button>' +
      '<button type="button" class="lb-btn lb-prev" aria-label="Previous photo">‹</button>' +
      '<button type="button" class="lb-btn lb-next" aria-label="Next photo">›</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('figcaption');
    var order = [];
    var pos = 0;

    function show() {
      var it = items[order[pos]];
      lbImg.src = it.photo;
      lbImg.alt = it.alt || plain(it.caption);
      lbCap.innerHTML = '<span class="g-date">' + esc(it.date) + '</span>' + captionHtml(it);
      var many = order.length > 1;
      lb.querySelector('.lb-prev').hidden = !many;
      lb.querySelector('.lb-next').hidden = !many;
    }
    function open(index) {
      order = matching().map(function (c) { return parseInt(c.getAttribute('data-i'), 10); });
      pos = Math.max(0, order.indexOf(index));
      show();
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      lb.querySelector('.lb-close').focus();
    }
    function close() {
      lb.hidden = true;
      document.body.style.overflow = '';
    }
    function step(d) { pos = (pos + d + order.length) % order.length; show(); }

    cards.forEach(function (c) {
      c.querySelector('.g-photo').addEventListener('click', function () {
        if (c.querySelector('.g-missing')) return;
        open(parseInt(c.getAttribute('data-i'), 10));
      });
    });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft' && order.length > 1) step(-1);
      else if (e.key === 'ArrowRight' && order.length > 1) step(1);
    });
  }

  function renderSkills(groups) {
    if (!list(groups).length) return '';
    var html = '<div class="skills">' + groups.map(function (g) {
      return '<div><h4>' + esc(g.title) + '</h4><ul>' + list(g.items).map(function (i) { return '<li>' + md(i) + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div>';
    return section('skills', 'Technical Skills', '', html);
  }

  // ---------------- 전체 조립 ----------------
  function render() {
    var problems = [];
    Object.keys(FILES).forEach(function (k) {
      if (SITE[k] === undefined) problems.push(FILES[k]);
    });

    var p = SITE.profile || { name: '', initials: '' };
    if (has(p.name)) document.title = p.name;

    var main = document.getElementById('app');
    var html = '';
    if (problems.length) {
      html += '<div class="error-banner"><strong>내용 파일을 읽지 못했어요:</strong> ' + problems.map(esc).join(', ') +
        '<br>방금 고친 부분에서 쉼표(,)나 따옴표(")가 빠지지 않았는지 확인해 주세요. 자세한 방법은 README.md의 「문제가 생겼을 때」를 보세요.</div>';
    }
    html += renderHero(p);
    html += renderNews(SITE.news);
    html += renderResearch(SITE.research);
    html += renderEducation(SITE.education);
    html += renderExperience(SITE.experience);
    html += renderPublications(SITE.publications);
    html += renderPatents(SITE.patents);
    html += renderPresentations(SITE.presentations);
    html += renderAwards(SITE.awards);
    html += renderGallery(SITE.gallery);
    html += renderSkills(SITE.skills);
    main.innerHTML = html;
    setupGallery();

    // 위쪽 메뉴: 실제로 있는 섹션만 보여줌
    var navItems = [
      ['news', 'News', true], ['research', 'Research', false], ['education', 'Education', true],
      ['publications', 'Publications', false], ['awards', 'Awards', true],
      ['gallery', (SITE.gallery && SITE.gallery.menu) || 'Gallery', true]
    ];
    var nav = navItems.filter(function (n) { return document.getElementById(n[0]); }).map(function (n) {
      return '<a href="#' + n[0] + '"' + (n[2] ? ' class="hide-sm"' : '') + '>' + n[1] + '</a>';
    }).join('');
    var dark = root.getAttribute('data-theme') === 'dark';
    document.getElementById('nav').innerHTML = nav +
      '<button class="theme-btn" id="themeBtn" aria-label="Toggle dark mode">' + (dark ? '☾' : '☀︎') + '</button>';

    var logo = document.getElementById('logo');
    logo.textContent = p.initials || '';

    document.getElementById('footer').innerHTML =
      '© ' + new Date().getFullYear() + ' ' + esc(p.name) + (has(p.lastUpdated) ? ' · Last updated ' + esc(p.lastUpdated) : '');

    document.getElementById('themeBtn').addEventListener('click', function () {
      var isDark = root.getAttribute('data-theme') === 'dark';
      if (isDark) { root.removeAttribute('data-theme'); this.textContent = '☀︎'; }
      else { root.setAttribute('data-theme', 'dark'); this.textContent = '☾'; }
      try { localStorage.setItem('theme', isDark ? 'light' : 'dark'); } catch (e) {}
    });

    // 주소에 #publications 같은 표시가 있으면 그 위치로 이동
    // (사진이 모두 로드된 뒤에 이동해야 위치가 어긋나지 않아요)
    if (location.hash) {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      var goToHash = function () {
        var target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView({ behavior: 'instant' });
      };
      goToHash();
      window.addEventListener('load', goToHash);
    }
  }

  document.addEventListener('DOMContentLoaded', render);
})();
