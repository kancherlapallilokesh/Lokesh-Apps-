/* Premium motion: smooth scroll (Lenis), scroll animation (GSAP), nav, reveals, spotlight. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function make(tag, cls, html) { var e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; }

  // Floating nav and progress bar
  var nav = make('nav', 'nav', '<a class="home" href="#top">KL</a><a href="#projects">Work</a><a href="#about-me">About</a><a href="#resume">Resume</a><a class="cta" href="mailto:kancharlapallilokesh71@gmail.com">Hire me</a>');
  nav.setAttribute('aria-label', 'Sections');
  var bar = make('div', 'progress');
  document.body.id = 'top';
  document.body.appendChild(nav);
  document.body.appendChild(bar);
  var links = all('.nav a[href^="#"]:not(.home)');
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight, current = '';
    bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    nav.classList.toggle('show', y > 420);
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s && s.getBoundingClientRect().top < window.innerHeight * 0.45) current = a.getAttribute('href'); });
    links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Skill ribbon between the hero and the projects
  var words = ['Kotlin', 'Java', 'Android SDK', 'MVVM', 'Firebase', 'REST APIs', 'Material Design', 'Google Play'];
  var ribbon = make('div', 'ribbon', '<div>' + words.concat(words).map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div>');
  ribbon.setAttribute('aria-hidden', 'true');
  var projects = document.getElementById('projects');
  projects.parentNode.insertBefore(ribbon, projects);

  // The ribbon adds height above the sections, so re-apply a #section link once loaded
  if (location.hash.length > 1) {
    window.addEventListener('load', function () { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); });
  }

  // Cursor spotlight
  if (fine) {
    all('.pc, .webcard, .me, .cv').forEach(function (el) {
      el.classList.add('spot');
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  if (reduce) return;

  // Scroll reveals
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, delay = (n++ % 4) * 0.09;
        io.unobserve(el);
        el.style.setProperty('--d', delay + 's');
        el.classList.add('in');
        // Hand the element back to its own styles once the reveal has finished
        setTimeout(function () { el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); }, 1000 + delay * 1000);
      });
    }, { threshold: 0.12 });
    all('.sec-h, .pc, .webcard, .me-photo, .tiles > div, .story, .igrid > a, .cv, .f-in > div').forEach(function (el) { el.classList.add('rv'); io.observe(el); });
  }

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling
  if (window.Lenis) {
    var inner = document.getElementById('wbody');
    if (inner) inner.setAttribute('data-lenis-prevent', '');
    var lenis = new Lenis({ lerp: 0.1, anchors: { offset: -70 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  // Hero entrance: headline words rise one by one
  var h1 = document.querySelector('h1');
  if (h1) {
    var label = h1.textContent.replace(/\s+/g, ' ');
    var wrap = function (text, cls) { return text.trim().split(/\s+/).map(function (w) { return '<span class="w ' + cls + '" aria-hidden="true"><span>' + w + '</span></span>'; }).join(' '); };
    var grad = h1.querySelector('.grad');
    if (grad) {
      h1.innerHTML = wrap(h1.firstChild.textContent, '') + '<br>' + wrap(grad.textContent, 'grad');
      h1.setAttribute('aria-label', label.replace(',', ', '));
    }
    var tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.chip', { y: 20, autoAlpha: 0, duration: .6 })
      .from('.intro-id', { y: 30, autoAlpha: 0, duration: .7 }, '-=.4')
      .from('h1 .w > span', { yPercent: 115, duration: 1, stagger: .09 }, '-=.45')
      .from('.lede, .kotlin, .actions, .stats', { y: 34, autoAlpha: 0, duration: .8, stagger: .1, clearProps: 'transform' }, '-=.7')
      .from('.stage', { y: 80, autoAlpha: 0, scale: .94, duration: 1.3, clearProps: 'transform' }, .25);
  }

  // Parallax: screenshots drift inside their phones, the photo and hero move gently
  all('.pc').forEach(function (card) {
    gsap.fromTo(card.querySelectorAll('.pc-top .shot'), { yPercent: 9 }, { yPercent: -5, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.to('.intro', { y: -50, autoAlpha: .35, ease: 'none', scrollTrigger: { trigger: '.page', start: 'bottom 75%', end: 'bottom 15%', scrub: true } });
  gsap.fromTo('.ribbon > div', { xPercent: 0 }, { xPercent: -38, ease: 'none', scrollTrigger: { trigger: '.ribbon', start: 'top bottom', end: 'bottom top', scrub: .6 } });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
