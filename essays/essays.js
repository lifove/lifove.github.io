/*
 * Essay list: the one place to update when an essay is added.
 *
 * Add a new entry at the TOP of ESSAYS. Everything else follows:
 *  - the home page (index.html#essays) shows the latest few,
 *  - essays/index.html shows them all, grouped by year,
 *  - each essay page shows a few other essays at the bottom.
 *
 * Fields:
 *  id       file name without .html and without -en (e.g. 'prose-coding')
 *  date     'YYYY-MM-DD' (publication date)
 *  title    { ko: '...', en: '...' }   leave out a language that doesn't exist
 *  files    { ko: 'x.html', en: 'x-en.html' }   paths relative to essays/
 *  summary  one English sentence for the lists
 */
var ESSAYS = [
    {
        id: 'coding-education',
        date: '2026-12-14',
        title: {
            ko: '파이썬을 못 짜는 컴퓨터공학 교수: AI 시대, 코딩 교육에서 컴퓨터공학 교육으로',
            en: 'The Computer Science Professor Who Can’t Write Python: From Coding Education to Computer Science Education in the Age of AI'
        },
        files: { ko: 'coding-education.html', en: 'coding-education-en.html' },
        summary: 'A computer science professor whose programming mother tongue is Java argues that, now that AI writes the code, programming education should shift from syntax to communication, engineering, and computer science fundamentals.'
    },
    {
        id: 'prose-coding',
        date: '2026-12-14',
        title: {
            ko: '다시 쓰는 컴퓨터와 소통하는 국어 이야기: 편지 쓰듯 코딩하던 문과생, 이제 말로 프로그램을 짓다',
            en: 'Talking to Computers in Plain Korean, Revisited: A Humanities Student Who Coded Like Writing Letters Now Builds Programs by Talking'
        },
        files: { ko: 'prose-coding.html', en: 'prose-coding-en.html' },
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
    function langLinks(e) {
        var out = [];
        if (e.files.ko) out.push('[<a href="' + base + e.files.ko + '">한국어</a>]');
        if (e.files.en) out.push('[<a href="' + base + e.files.en + '">English</a>]');
        return out.join(' ');
    }
    // English title first with the Korean in parentheses, as on the home page.
    function bothTitles(e) {
        if (e.title.en && e.title.ko) {
            return '<b>' + esc(e.title.en) + '</b> (<b>' + esc(e.title.ko) + '</b>)';
        }
        return '<b>' + esc(e.title.en || e.title.ko) + '</b>';
    }
    function item(e) {
        return '<li>' + (isNew(e) ? '<mark><strong>New</strong></mark> ' : '') +
            bothTitles(e) + ', ' + fmtEn(e.date) + '. ' + langLinks(e) +
            '<br/>' + esc(e.summary) + '</li>';
    }

    // Home page: <div id="essay-list"></div>
    function renderHome(el) {
        var shown = ESSAYS.slice(0, HOME_LIMIT);
        var html = '<ul>' + shown.map(item).join('') + '</ul>';
        html += '<p><a href="' + base + 'index.html">All essays (' + ESSAYS.length + ') &rarr;</a></p>';
        el.innerHTML = html;
    }

    // essays/index.html: <div id="essay-archive"></div>, grouped by year.
    function renderArchive(el) {
        var html = '', year = null;
        ESSAYS.forEach(function (e) {
            var y = e.date.slice(0, 4);
            if (y !== year) {
                if (year !== null) html += '</ul>';
                html += '<h2>' + y + '</h2><ul class="essay-archive">';
                year = y;
            }
            html += item(e);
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

    function run() {
        var home = document.getElementById('essay-list');
        if (home) renderHome(home);
        var archive = document.getElementById('essay-archive');
        if (archive) renderArchive(archive);
        var mores = document.querySelectorAll('.more-essays');
        for (var i = 0; i < mores.length; i++) renderMore(mores[i]);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();
