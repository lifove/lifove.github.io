/*
 * Essay list: the one place to update when an essay is added.
 *
 * Add a new entry at the TOP of ESSAYS. Everything else follows:
 *  - the home page (index.html#essays) shows the latest few,
 *  - essays/index.html shows them all, grouped by year,
 *  - each essay page shows a few other essays at the bottom.
 * Also add the essay's pages to /sitemap.xml, so search engines find them.
 *
 * Fields:
 *  id       file name without .html and without -en (e.g. 'prose-coding')
 *  date     'YYYY-MM-DD' (publication date)
 *  title    { ko: '...', en: '...' }   leave out a language that doesn't exist
 *  files    { ko: 'x.html', en: 'x-en.html' }   paths relative to essays/
 *  summary  one English sentence for the lists
 *  summaryKo  the same in Korean, for the home page in Korean (optional)
 */
var ESSAYS = [
    {
        id: 'why-not-change-the-world',
        date: '2026-12-31',
        title: {
            ko: '프랑켄슈타인을 두려워하는 대신: 공학자가 AI의 미래를 믿는 이유',
            en: 'Instead of Fearing Frankenstein: Why an Engineer Believes in the Future of AI'
        },
        files: { ko: 'why-not-change-the-world.html', en: 'why-not-change-the-world-en.html' },
        summaryKo: '전기가 처음 왔을 때처럼 AI 앞의 막연한 두려움도 걷힐 것이다. 우리가 경계할 것은 기술이 아니라 그것을 악용하는 사람이고, 공학 교육의 몫은 그 손이 이웃을 향하게 하는 일이다.',
        summary: 'Like the early fear of electricity, the vague fear of AI will lift. What we must guard against is not the technology but the people who misuse it, and the task of engineering education is to turn those hands toward the neighbor.'
    },
    {
        id: 'can-ai-be-rigorous',
        date: '2026-12-22',
        title: {
            ko: 'AI는 엄밀해질 수 있는가: 아주 가까이, 그러나 아직 온전히는 아닌',
            en: 'Can AI Become Rigorous? Very Close, but Not Yet Whole'
        },
        files: { ko: 'can-ai-be-rigorous.html', en: 'can-ai-be-rigorous-en.html' },
        summaryKo: '사고는 형식 언어가 막지 못하는 뜻의 틈에서 난다. 형식의 엄밀함은 검사기에, 뜻은 사람의 결정에 두고, AI에게는 모호함을 알아보고 되묻는 일을 맡긴다.',
        summary: 'Failures come from the gap in meaning that formal languages cannot close. Put the rigor of form in a checker and meaning in human decisions, and leave to AI the work of noticing ambiguity and asking back.'
    },
    {
        id: 'db-talkshow',
        date: '2026-12-18',
        title: {
            ko: '왜 그것이 생겨났는가: AI와 함께 진행하는 데이터베이스 토크쇼 수업',
            en: 'Why Did It Come to Be? A Database Course Run as a Talk Show with AI'
        },
        files: { ko: 'db-talkshow.html', en: 'db-talkshow-en.html' },
        summaryKo: '지식이 왜 생겨났는지 묻는 수업. AI를 게스트로 초대해 데이터베이스를 토크쇼처럼 가르치려는 설계와 고민.',
        summary: 'A course that asks why each piece of knowledge came to be: the design of, and second thoughts about, teaching databases as a talk show with AI as the guest.'
    },
    {
        id: 'coding-education',
        date: '2026-12-14',
        title: {
            ko: '파이썬을 못 짜는 컴퓨터공학 교수: AI 시대, 코딩 교육에서 컴퓨터공학 교육으로',
            en: 'The Computer Science Professor Who Can’t Write Python: From Coding Education to Computer Science Education in the Age of AI'
        },
        files: { ko: 'coding-education.html', en: 'coding-education-en.html' },
        summaryKo: 'AI가 코드를 쓰는 시대, 프로그래밍 교육은 문법에서 소통과 공학과 컴퓨터과학으로 초점을 옮겨야 한다.',
        summary: 'A computer science professor whose programming mother tongue is Java argues that, now that AI writes the code, programming education should shift from syntax to communication, engineering, and computer science fundamentals.'
    },
    {
        id: 'prose-coding',
        date: '2026-12-14',
        title: {
            ko: '다시 쓰는 컴퓨터와 소통하는 국어 이야기: 편지 쓰듯 코딩하던 문과생, 이제 말로 프로그램을 짓다',
            en: 'Talking with Computers: A Language Arts Story, Rewritten — A Humanities Student Who Coded Like Writing Letters Now Builds Programs by Talking'
        },
        files: { ko: 'prose-coding.html', en: 'prose-coding-en.html' },
        summaryKo: '편지 쓰듯 코딩하던 문과생이, AI와 대화하며 다시 밤새워 프로그램을 짓게 되기까지. 그리고 말이 곧 실행되는 자연어 컴파일러의 미래.',
        summary: 'A former humanities student who once wrote code like writing letters now builds programs by talking with AI, and looks ahead to natural language compilers that turn words directly into running software.'
    },
    {
        id: 'natural-language-compiler',
        date: '2026-11-27',
        title: {
            ko: '자연어 컴파일러의 시대: C로 C를 만들던 것처럼, AI로 AI를 만든다',
            en: 'The Age of the Natural Language Compiler: As We Built C with C, We Now Build AI with AI'
        },
        files: { ko: 'natural-language-compiler.html', en: 'natural-language-compiler-en.html' },
        summaryKo: 'C로 C를 만들던 것처럼, AI로 AI를 만든다. 프로그래밍 추상화의 역사 위에서 본 자연어 컴파일러로서의 LLM.',
        summary: 'An essay that places LLMs on the long ladder of programming abstraction, as natural language compilers, and revisits Thompson’s “Reflections on Trusting Trust” now that AI helps build AI.'
    }
];

(function () {
    var NEW_DAYS = 30;            // "New" mark for essays younger than this
    var HOME_LIMIT = 3;           // how many essays the home page shows
    var MORE_LIMIT = 3;           // how many other essays an essay page shows
    var MONTHS = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];

    // Folder of this script (…/essays/), so links work from any page.
    var script = document.currentScript;
    var base = script ? script.src.replace(/[^\/]*$/, '') : 'essays/';

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function parseDate(d) {
        var p = d.split('-');
        return new Date(+p[0], +p[1] - 1, +p[2]);
    }
    function fmtEn(d) {
        var t = parseDate(d);
        return MONTHS[t.getMonth()] + ' ' + t.getDate() + ', ' + t.getFullYear();
    }
    function fmtKo(d) {
        var t = parseDate(d);
        return t.getFullYear() + '년 ' + (t.getMonth() + 1) + '월 ' + t.getDate() + '일';
    }
    function isNew(e) {
        return (Date.now() - parseDate(e.date).getTime()) / 86400000 < NEW_DAYS;
    }
    // The title in the list's language, linked to the essay in that language
    // (or to the other language when there is no version in this one).
    function linkedTitle(e, lang) {
        var file = e.files[lang] || e.files.ko || e.files.en;
        var title = e.files[lang] ? (e.title[lang] || e.title.ko || e.title.en) :
            (e.title.ko || e.title.en);
        return '<b><a href="' + base + file + '">' + esc(title) + '</a></b>';
    }
    // An empty slot for the reading time, filled in later by fillReadTimes().
    function readSlot(e, lang) {
        var file = e.files[lang] || e.files.ko || e.files.en;
        return '<span class="read-time" data-file="' + esc(file) + '"></span>';
    }
    // Share button after the language links. A click opens the phone's own
    // share sheet on touch devices, and a small menu of SNS links elsewhere.
    var SITE = 'https://lifove.github.io/essays/';
    var SHARE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>' +
        '<line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>';
    function shareBtn(e, lang) {
        var file = e.files[lang] || e.files.ko || e.files.en;
        var title = e.title[lang] || e.title.ko || e.title.en;
        var label = lang === 'ko' ? '공유하기' : 'Share';
        return ' <button type="button" class="essay-share" data-url="' + esc(SITE + file) +
            '" data-title="' + esc(title) + '" data-lang="' + lang + '" aria-label="' + label +
            '" title="' + label + '">' + SHARE_ICON + '</button>';
    }

    function item(e, withTime) {
        return '<li>' + (isNew(e) ? '<mark><strong>New</strong></mark> ' : '') +
            linkedTitle(e, 'en') + ', <span class="essay-when">' + fmtEn(e.date) +
            (withTime ? readSlot(e, 'en') : '') + '.' + shareBtn(e, 'en') + '</span>' + '<br/>' + esc(e.summary) + '</li>';
    }

    // Lists in Korean: Korean title and summary, Korean date.
    function itemKo(e, withTime) {
        return '<li>' + (isNew(e) ? '<mark><strong>New</strong></mark> ' : '') +
            linkedTitle(e, 'ko') + ', <span class="essay-when">' + fmtKo(e.date) +
            (withTime ? readSlot(e, 'ko') : '') + '.' + shareBtn(e, 'ko') + '</span>' + '<br/>' + esc(e.summaryKo || e.summary) + '</li>';
    }

    var SHARE_CSS =
        '.essay-share{background:none;border:0;padding:0 4px;margin:0;cursor:pointer;color:inherit;font:inherit;opacity:.8;vertical-align:baseline}' +
        '.essay-when{white-space:nowrap}' +
        '.essay-share:hover,.essay-share:focus-visible{opacity:1}' +
        '.essay-share svg{width:1.25em;height:1.25em;vertical-align:-0.25em}' +
        '.meta .essay-share{padding:0;color:#555}' +
        '.meta .essay-share span{margin-left:4px}' +
        '.share-menu{position:absolute;z-index:1000;min-width:170px;padding:4px 0;background:#fff;border:1px solid #ccc;' +
        'border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,.15);font-size:14px;line-height:1.4}' +
        '.share-menu a,.share-menu button{display:block;width:100%;box-sizing:border-box;padding:6px 14px;margin:0;' +
        'background:none;border:0;font:inherit;color:#222;text-align:left;text-decoration:none;cursor:pointer}' +
        '.share-menu a:hover,.share-menu button:hover,.share-menu a:focus,.share-menu button:focus{background:#f0f0f0}';

    var openMenu = null;
    function closeMenu() {
        if (openMenu) { openMenu.parentNode.removeChild(openMenu); openMenu = null; }
    }
    function showMenu(btn) {
        var url = btn.getAttribute('data-url');
        var title = btn.getAttribute('data-title');
        var ko = btn.getAttribute('data-lang') === 'ko';
        var u = encodeURIComponent(url), t = encodeURIComponent(title);
        var links = [
            ['X', 'https://twitter.com/intent/tweet?url=' + u + '&text=' + t],
            ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + u],
            ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u],
            ['Threads', 'https://www.threads.net/intent/post?text=' + encodeURIComponent(title + ' ' + url)]
        ];
        var menu = document.createElement('div');
        menu.className = 'share-menu';
        menu.setAttribute('role', 'menu');
        menu.innerHTML = links.map(function (l) {
            return '<a role="menuitem" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + l[0] + '</a>';
        }).join('') + '<button type="button" role="menuitem" class="share-copy">' +
            (ko ? '링크 복사' : 'Copy link') + '</button>';
        menu.querySelector('.share-copy').addEventListener('click', function (ev) {
            var b = ev.currentTarget;
            var done = function () {
                b.textContent = ko ? '복사했습니다' : 'Copied';
                setTimeout(closeMenu, 900);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(url).then(done, function () { window.prompt('', url); });
            } else {
                window.prompt('', url);
            }
        });
        menu.addEventListener('click', function (ev) {
            if (ev.target.tagName === 'A') setTimeout(closeMenu, 0);
        });
        document.body.appendChild(menu);
        var r = btn.getBoundingClientRect();
        var left = r.left + window.pageXOffset;
        var maxLeft = document.documentElement.clientWidth + window.pageXOffset - menu.offsetWidth - 8;
        menu.style.left = Math.max(8, Math.min(left, maxLeft)) + 'px';
        menu.style.top = (r.bottom + window.pageYOffset + 4) + 'px';
        openMenu = menu;
        var first = menu.querySelector('a');
        if (first) first.focus();
    }
    function setupShare() {
        var style = document.createElement('style');
        style.textContent = SHARE_CSS;
        document.head.appendChild(style);
        document.addEventListener('click', function (ev) {
            var btn = ev.target.closest ? ev.target.closest('.essay-share') : null;
            if (!btn) {
                if (openMenu && !openMenu.contains(ev.target)) closeMenu();
                return;
            }
            ev.preventDefault();
            var wasOpenHere = openMenu && openMenu._btn === btn;
            closeMenu();
            if (wasOpenHere) return;
            var touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
            if (touch && navigator.share) {
                navigator.share({ title: btn.getAttribute('data-title'), url: btn.getAttribute('data-url') })
                    .catch(function () {});
                return;
            }
            showMenu(btn);
            openMenu._btn = btn;
        });
        document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape' && openMenu) {
                var btn = openMenu._btn;
                closeMenu();
                if (btn) btn.focus();
            }
        });
        window.addEventListener('resize', closeMenu);
    }

    // Reading time on the home page: fetch each essay and count it with
    // readtime.js (window.ReadTime), so the number matches the essay page.
    // Opened from disk (file://) the fetch fails and the slot stays empty.
    var readCache = {};
    function readMinutes(file) {
        if (!readCache[file]) {
            readCache[file] = fetch(base + file)
                .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
                .then(function (html) {
                    var doc = new DOMParser().parseFromString(html, 'text/html');
                    var article = doc.querySelector('article');
                    if (!article || !window.ReadTime) throw new Error('no article');
                    return window.ReadTime.minutesOf(article);
                });
            readCache[file].catch(function () { delete readCache[file]; });
        }
        return readCache[file];
    }
    function fillReadTimes(el, ko) {
        if (!window.fetch || !window.DOMParser) return;
        var slots = el.querySelectorAll('.read-time');
        Array.prototype.forEach.call(slots, function (slot) {
            readMinutes(slot.getAttribute('data-file')).then(function (n) {
                slot.textContent = ' · ' + (ko ? '읽는 데 약 ' + n + '분' : n + ' min read');
            }, function () {});
        });
    }
    // The home page and essays/index.html put lang-ko or lang-en on <html>
    // (see the <head> script there and js/lang.js).
    function homeLang() {
        return /(^|\s)lang-ko(\s|$)/.test(document.documentElement.className) ? 'ko' : 'en';
    }

    // Home page: <div id="essay-list"></div>
    function renderHome(el) {
        var ko = homeLang() === 'ko';
        var shown = ESSAYS.slice(0, HOME_LIMIT);
        var html = '<ul>' + shown.map(function (e) { return ko ? itemKo(e, true) : item(e, true); }).join('') + '</ul>';
        html += '<p><a href="' + base + 'index.html">' + (ko ? '모든 에세이 보기' : 'All essays') +
            ' (' + ESSAYS.length + ') &rarr;</a></p>';
        el.innerHTML = html;
        fillReadTimes(el, ko);
    }

    // essays/index.html: <div id="essay-archive"></div>, grouped by year,
    // in the language on <html> like the home page.
    function renderArchive(el) {
        var ko = homeLang() === 'ko';
        var html = '', year = null;
        ESSAYS.forEach(function (e) {
            var y = e.date.slice(0, 4);
            if (y !== year) {
                if (year !== null) html += '</ul>';
                html += '<h2>' + y + '</h2><ul class="essay-archive">';
                year = y;
            }
            html += ko ? itemKo(e) : item(e);
        });
        if (year !== null) html += '</ul>';
        el.innerHTML = html;
    }

    // Essay pages: <nav class="more-essays" data-current="id" data-lang="ko|en"></nav>
    function renderMore(el) {
        var cur = el.getAttribute('data-current');
        var lang = el.getAttribute('data-lang') === 'en' ? 'en' : 'ko';
        var others = ESSAYS.filter(function (e) { return e.id !== cur; }).slice(0, MORE_LIMIT);
        if (!others.length) return;
        var html = '<h2>' + (lang === 'ko' ? '다른 에세이' : 'More essays') + '</h2><ul>';
        others.forEach(function (e) {
            var file = e.files[lang] || e.files.ko || e.files.en;
            var title = e.title[lang] || e.title.ko || e.title.en;
            var date = lang === 'ko' ? fmtKo(e.date) : fmtEn(e.date);
            html += '<li><a href="' + base + file + '">' + esc(title) + '</a> <span class="date">' + date + '</span></li>';
        });
        html += '</ul><p><a href="' + base + 'index.html">' +
            (lang === 'ko' ? '모든 에세이 보기' : 'All essays') + ' (' + ESSAYS.length + ') &rarr;</a></p>';
        el.innerHTML = html;
    }

    // Essay pages: a share button at the end of the .meta line, for an essay
    // in ESSAYS (found by this page's file name). Added after readtime.js
    // has put the reading time there, so the button comes last.
    function addPageShare() {
        var meta = document.querySelector('article .meta');
        if (!meta || meta.querySelector('.essay-share')) return;
        var file = location.pathname.split('/').pop();
        for (var i = 0; i < ESSAYS.length; i++) {
            var e = ESSAYS[i];
            var lang = e.files.ko === file ? 'ko' : e.files.en === file ? 'en' : null;
            if (!lang) continue;
            var span = document.createElement('span');
            span.innerHTML = ' · ' + shareBtn(e, lang).replace('</svg>',
                '</svg><span>' + (lang === 'ko' ? '공유' : 'Share') + '</span>');
            meta.appendChild(span);
            return;
        }
    }

    function run() {
        setupShare();
        setTimeout(addPageShare, 0);
        var home = document.getElementById('essay-list');
        if (home) {
            renderHome(home);
            document.addEventListener('langchange', function () { renderHome(home); });
        }
        var archive = document.getElementById('essay-archive');
        if (archive) {
            renderArchive(archive);
            document.addEventListener('langchange', function () { renderArchive(archive); });
        }
        var mores = document.querySelectorAll('.more-essays');
        for (var i = 0; i < mores.length; i++) renderMore(mores[i]);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();
