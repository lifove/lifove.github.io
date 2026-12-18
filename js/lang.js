/*
 * Language toggle for the home page.
 *
 * The <head> script already chose the language and put lang-ko or lang-en
 * on <html>; this only switches it when #lang-toggle is clicked, remembers
 * the choice, and tells other scripts (essays.js) with a "langchange" event.
 * Text for each language sits side by side as .en-only and .ko-only.
 */
(function () {
    function current() {
        return /(^|\s)lang-ko(\s|$)/.test(document.documentElement.className) ? 'ko' : 'en';
    }
    function set(lang) {
        var html = document.documentElement;
        html.className = html.className.replace(/(^|\s)lang-(ko|en)(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim() + ' lang-' + lang;
        html.lang = lang;
        try { localStorage.setItem('lang', lang); } catch (e) {}
        var ev;
        try { ev = new CustomEvent('langchange', { detail: lang }); }
        catch (e) { ev = document.createEvent('CustomEvent'); ev.initCustomEvent('langchange', false, false, lang); }
        document.dispatchEvent(ev);
    }
    function run() {
        var btn = document.getElementById('lang-toggle');
        if (!btn) return;
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            set(current() === 'ko' ? 'en' : 'ko');
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();
