// Lista articolelor din "Librărie" — un singur loc pentru toate paginile.
// La un articol nou: adaugă un rând SUS (cel mai nou primul).
// "id" este și numele paginii din folderul articole/ (articole/<id>.html).
var ARTICOLE = [
  { id: 'salvatorul-obosit',      titlu: 'Salvatorul obosit',      data: '04.12.2026' },
  { id: 'invizibilitate-sociala', titlu: 'Invizibilitate socială', data: '27.11.2026' }
];

(function () {
  var library = document.querySelector('.library');
  if (!library) return;

  // <nav class="library" data-base="articole/" data-current="...">
  var base = library.getAttribute('data-base') || '';
  var current = library.getAttribute('data-current');
  var mobile = window.matchMedia('(max-width: 700px)');

  // 1. Build the list
  var ul = library.querySelector('ul');
  ARTICOLE.forEach(function (a) {
    var li = document.createElement('li');
    var link = document.createElement('a');
    link.href = base + a.id + '.html';
    link.setAttribute('data-id', a.id);
    link.textContent = a.titlu;
    var date = document.createElement('span');
    date.className = 'library-date';
    date.textContent = a.data;
    link.appendChild(date);
    if (a.id === current) link.className = 'active';
    li.appendChild(link);
    ul.appendChild(li);
  });

  function setActive(id) {
    Array.prototype.forEach.call(ul.querySelectorAll('a'), function (link) {
      link.classList.toggle('active', link.getAttribute('data-id') === id);
    });
  }

  // 2. On the Gânduri page, mark the article currently on screen
  var summaries = document.querySelectorAll('.article[id]');
  if (!current && summaries.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Array.prototype.forEach.call(summaries, function (s) { observer.observe(s); });
  }

  // 3. On phones the list is folded; tapping "Librărie" opens / closes it
  var title = library.querySelector('.library-title');
  title.addEventListener('click', function () {
    if (mobile.matches) library.classList.toggle('open');
  });

  // 4. Keep the line under "Librărie" level with the orange line on the right
  //    (under the intro on Gânduri, under "← Gânduri" on an article page)
  function align() {
    var line = document.querySelector('.intro, .page-top');
    if (!line) return;
    var beside = !mobile.matches;
    title.style.height = beside ? line.offsetHeight + 'px' : '';
    var sticky = getComputedStyle(line).position === 'sticky';
    document.documentElement.style.setProperty('--intro-h', (sticky ? line.offsetHeight : 0) + 'px');
  }
  align();
  window.addEventListener('resize', align);
  window.addEventListener('load', align);

  // 5. Round "↑" button that takes you back to the top
  var toTop = document.createElement('button');
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Înapoi sus');
  toTop.title = 'Înapoi sus';
  toTop.textContent = '↑';
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(toTop);
  // On a computer the button shows once you are 600px down the page.
  // On a phone it shows only while scrolling up, so it stays out of the way while reading.
  var lastY = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    var show = y > 600;
    if (mobile.matches && Math.abs(y - lastY) > 5) {
      show = show && y < lastY;
      toTop.classList.toggle('visible', show);
    } else if (!mobile.matches) {
      toTop.classList.toggle('visible', show);
    }
    if (y <= 600) toTop.classList.remove('visible');
    if (Math.abs(y - lastY) > 5) lastY = y;
  });
})();
