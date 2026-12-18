$(document).ready(function() {
  function filterPath(string) {
  return string
    .replace(/^\//,'')
    .replace(/(index|default).[a-zA-Z]{3,4}$/,'')
    .replace(/\/$/,'');
  }
  var locationPath = filterPath(location.pathname);
  var scrollElem = scrollableElement('html', 'body');

  $('a[href*=#]').each(function() {
    var thisPath = filterPath(this.pathname) || locationPath;
    if (  locationPath == thisPath
    && (location.hostname == this.hostname || !this.hostname)
    && this.hash.replace(/#/,'') ) {
      var $target = $(this.hash), target = this.hash;
      if (target && $target.length) {
        $(this).click(function(event) {
          event.preventDefault();
          // #main ("Back to Top" and "Home") means the very top of the page.
          // On phones the menu sits above #main, so #main's own position
          // would leave the top of the page hidden under the menu.
          var toTop = target === '#main';
          // Measure when clicked: images and the essay list load after
          // the page is ready and move the sections down.
          var targetOffset = toTop ? 0 : $target.offset().top;
          $(scrollElem).animate({scrollTop: targetOffset}, 400, function() {
            if (toTop && window.history && history.replaceState) {
              // Setting location.hash would jump back down to #main.
              history.replaceState(null, '', location.pathname + location.search);
            } else {
              location.hash = target;
            }
          });
        });
      }
    }
  });

  // use the first element that is "scrollable"
  function scrollableElement(els) {
    for (var i = 0, argLength = arguments.length; i <argLength; i++) {
      var el = arguments[i],
          $scrollElement = $(el);
      if ($scrollElement.scrollTop()> 0) {
        return el;
      } else {
        $scrollElement.scrollTop(1);
        var isScrollable = $scrollElement.scrollTop()> 0;
        $scrollElement.scrollTop(0);
        if (isScrollable) {
          return el;
        }
      }
    }
    return [];
  }

});