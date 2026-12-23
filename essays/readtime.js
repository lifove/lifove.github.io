/*
 * Reading time: adds "읽는 데 약 N분" / "N min read" to the .meta line of an essay.
 *
 * Load it at the end of an essay page: <script src="readtime.js"></script>
 * The home page loads it too, so that essays.js can use window.ReadTime.
 * It counts the body text of <article>, leaving out the title, meta line,
 * references, revision table and the list of other essays.
 * Korean text is counted by characters, English text by words.
 */
(function () {
    var KO_CHARS_PER_MIN = 400;   // Korean, characters without spaces (close to 230 English words, so both versions match)
    var EN_WORDS_PER_MIN = 230;   // English, words
    var SKIP = 'h1, .meta, .lang, .translation-note, .refs, .more-essays, .back, table.revisions, script, style, noscript';

    function bodyText(article) {
        var copy = article.cloneNode(true);
        var drop = copy.querySelectorAll(SKIP);
        for (var i = 0; i < drop.length; i++) drop[i].parentNode.removeChild(drop[i]);
        return copy.textContent || '';
    }

    function minutes(text) {
        // Hangul and CJK characters are read one by one; everything else by words.
        var cjk = (text.match(/[ᄀ-ᇿ㄰-㆏가-힯一-鿿]/g) || []).length;
        var rest = text.replace(/[ᄀ-ᇿ㄰-㆏가-힯一-鿿]+/g, ' ');
        var words = (rest.match(/[A-Za-z0-9][A-Za-z0-9'’.-]*/g) || []).length;
        return Math.max(1, Math.round(cjk / KO_CHARS_PER_MIN + words / EN_WORDS_PER_MIN));
    }

    // The home page (essays.js) counts each essay with these same functions,
    // so its list shows the same minutes as the essay page itself.
    window.ReadTime = {
        minutesOf: function (article) { return minutes(bodyText(article)); }
    };

    function run() {
        var article = document.querySelector('article');
        var meta = article && article.querySelector('.meta');
        if (!meta || meta.querySelector('.read-time')) return;
        var n = minutes(bodyText(article));
        var ko = (document.documentElement.lang || '').toLowerCase().indexOf('ko') === 0;
        var span = document.createElement('span');
        span.className = 'read-time';
        span.textContent = ' · ' + (ko ? '읽는 데 약 ' + n + '분' : n + ' min read');
        meta.appendChild(span);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();
