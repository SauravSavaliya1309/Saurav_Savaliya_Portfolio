/* effects.js — scroll bar, project filter, card tilt, counters, reveal, hero spotlight */
/* ── INTERACTIVE ENHANCEMENTS ── */
      (function () {
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var canHover = window.matchMedia('(hover: hover)').matches;
        var root = document.documentElement;

        /* scroll progress bar, back-to-top, active nav link */
        var bar = document.createElement('div'); bar.id = 'scrollBar'; document.body.appendChild(bar);
        var topBtn = document.createElement('button');
        topBtn.id = 'toTop'; topBtn.setAttribute('aria-label', 'Back to top');
        topBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
        topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
        document.body.appendChild(topBtn);

        var sections = ['home','about','experience','projects','achievements','education','contact']
          .map(function (id) { return document.getElementById(id); }).filter(Boolean);
        var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
        function onScroll() {
          var max = root.scrollHeight - root.clientHeight;
          bar.style.width = (max > 0 ? (root.scrollTop / max) * 100 : 0) + '%';
          topBtn.classList.toggle('show', root.scrollTop > 600);
          var y = root.scrollTop + 160, cur = '';
          sections.forEach(function (el) { if (el.offsetTop <= y) cur = el.id; });
          navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
        }
        window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

        /* project filter by industry */
        var grid = document.getElementById('projectsGrid');
        if (grid) {
          var cards = Array.prototype.slice.call(grid.querySelectorAll('.project-card'));
          var counts = {}, order = [];
          cards.forEach(function (c) {
            var el = c.querySelector('.project-industry');
            var k = el ? el.textContent.trim() : 'Other';
            c.setAttribute('data-industry', k);
            if (!counts[k]) { counts[k] = 0; order.push(k); }
            counts[k]++;
          });
          var fbar = document.createElement('div'); fbar.className = 'filter-bar';
          function mk(label, key, n, active) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'filter-btn' + (active ? ' active' : ''); b.setAttribute('data-key', key);
            b.textContent = label;
            return b;
          }
          fbar.appendChild(mk('All', '*', cards.length, true));
          var main = order.filter(function (k) { return counts[k] > 1; });
          var otherN = cards.length - main.reduce(function (n, k) { return n + counts[k]; }, 0);
          main.forEach(function (k) { fbar.appendChild(mk(k, k, counts[k], false)); });
          if (otherN) fbar.appendChild(mk('Other', '__other', otherN, false));
          grid.parentNode.insertBefore(fbar, grid);
          fbar.addEventListener('click', function (e) {
            var b = e.target.closest('.filter-btn'); if (!b) return;
            Array.prototype.forEach.call(fbar.children, function (x) { x.classList.toggle('active', x === b); });
            var key = b.getAttribute('data-key');
            cards.forEach(function (c) {
              var ind = c.getAttribute('data-industry');
              var show = key === '*' || ind === key || (key === '__other' && main.indexOf(ind) === -1);
              c.classList.toggle('project-hidden', !show);
              c.classList.remove('fade-in');
              if (show) { void c.offsetWidth; c.classList.add('fade-in'); }
            });
          });

          /* 3D tilt + cursor spotlight on cards */
          cards.forEach(function (c) {
            var glow = document.createElement('span'); glow.className = 'card-glow'; c.appendChild(glow);
            if (!canHover || reduce) return;
            c.addEventListener('mousemove', function (e) {
              var r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
              c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px');
              var ry = (x / r.width - 0.5) * 8, rx = -(y / r.height - 0.5) * 8;
              c.style.transition = 'transform .12s ease-out, border-color .3s, box-shadow .3s';
              c.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-4px)';
            });
            c.addEventListener('mouseleave', function () { c.style.transition = ''; c.style.transform = ''; });
          });
        }

        /* count-up hero stats */
        Array.prototype.forEach.call(document.querySelectorAll('.stat-num'), function (el) {
          var m = el.textContent.trim().match(/^([\d.]+)(.*)$/); if (!m) return;
          var end = parseFloat(m[1]), suffix = m[2], dec = m[1].indexOf('.') > -1 ? 1 : 0;
          if (reduce) return;
          var t0 = null, dur = 1400;
          el.textContent = (0).toFixed(dec) + suffix;
          function step(t) {
            if (!t0) t0 = t;
            var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
            el.textContent = (end * e).toFixed(dec) + suffix;
            if (p < 1) requestAnimationFrame(step); else el.textContent = m[1] + suffix;
          }
          requestAnimationFrame(step);
        });

        /* hero cursor spotlight */
        var hero = document.querySelector('.hero');
        if (hero && canHover && !reduce) {
          var spot = document.createElement('div'); spot.className = 'hero-spot'; hero.insertBefore(spot, hero.firstChild);
          var raf = null;
          hero.addEventListener('mousemove', function (e) {
            if (raf) return;
            raf = requestAnimationFrame(function () {
              var r = hero.getBoundingClientRect();
              spot.style.setProperty('--hx', (e.clientX - r.left) + 'px');
              spot.style.setProperty('--hy', (e.clientY - r.top) + 'px');
              raf = null;
            });
          });
        }

        /* scroll reveal (content stays visible if JS or IntersectionObserver is unavailable) */
        if ('IntersectionObserver' in window) {
          var targets = document.querySelectorAll('section .section-label, section h2, .about-grid, .exp-grid, .achieve-grid, .edu-wrapper, .contact-grid, .projects-grid, .filter-bar');
          root.classList.add('js-reveal');
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
          }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });
          Array.prototype.forEach.call(targets, function (t) { t.classList.add('reveal'); io.observe(t); });
        }
      })();
