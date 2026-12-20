/* main.js — mobile menu, contact form (Netlify), resume download */
// ── HAMBURGER MENU ── using addEventListener (most reliable on mobile)
      var menuBtn = document.getElementById('menuBtn');
      var mobileMenu = document.getElementById('mobileMenu');

      if(menuBtn && mobileMenu){
        menuBtn.addEventListener('click', function(e){
          e.stopPropagation();
          var isOpen = mobileMenu.classList.contains('open');
          mobileMenu.classList.toggle('open');
          menuBtn.setAttribute('aria-expanded', !isOpen);
          // swap icon
          menuBtn.querySelector('svg').innerHTML = isOpen
            ? '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>'
            : '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>';
        });

        // Close when any menu link clicked
        var menuLinks = mobileMenu.querySelectorAll('.menu-link');
        for(var i = 0; i < menuLinks.length; i++){
          menuLinks[i].addEventListener('click', function(){
            mobileMenu.classList.remove('open');
            menuBtn.querySelector('svg').innerHTML = '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>';
          });
        }

        // Close on outside click
        document.addEventListener('click', function(e){
          if(mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)){
            mobileMenu.classList.remove('open');
            menuBtn.querySelector('svg').innerHTML = '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>';
          }
        });
      }

      // ── CONTACT FORM ──
      var contactForm = document.getElementById('contactForm');
      var formSuccess = document.getElementById('formSuccess');
      if(contactForm){
        var formError = document.createElement('div');
        formError.id = 'formError'; formError.className = 'form-error'; formError.setAttribute('role', 'alert'); formError.style.display = 'none';
        contactForm.parentNode.insertBefore(formError, contactForm);
        contactForm.addEventListener('submit', function(e){
          e.preventDefault();
          var btn = contactForm.querySelector('.btn-submit');
          if(btn.disabled) return;
          btn.disabled = true; btn.style.opacity = '.7'; btn.style.cursor = 'wait';
          formError.style.display = 'none';
          var svc = { wordpress: 'WordPress Website', elementor: 'Elementor Build', shopify: 'Shopify Store', figma: 'Figma to Website', fulltime: 'Full-time Position', other: 'Other' };
          var f = contactForm.elements;
          var who = ((f['first-name'].value || '') + ' ' + (f['last-name'].value || '')).trim();
          document.getElementById('mailSubject').value = 'Portfolio message from ' + who + (svc[f['service'].value] ? ' – ' + svc[f['service'].value] : '');
          fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(new FormData(contactForm)).toString()
          }).then(function(r){
            if(!r.ok) throw new Error('HTTP ' + r.status);
            contactForm.reset();
            contactForm.style.display = 'none';
            if(formSuccess) formSuccess.style.display = 'block';
          }).catch(function(){
            var de = document.documentElement.lang === 'de';
            formError.innerHTML = de
              ? 'Leider konnte die Nachricht nicht gesendet werden. Bitte schreiben Sie mir direkt an <a href="mailto:sauravsavaliyask2024@gmail.com">sauravsavaliyask2024@gmail.com</a>.'
              : 'Sorry, your message could not be sent. Please email me directly at <a href="mailto:sauravsavaliyask2024@gmail.com">sauravsavaliyask2024@gmail.com</a>.';
            formError.style.display = 'block';
          }).then(function(){ btn.disabled = false; btn.style.opacity = ''; btn.style.cursor = ''; });
        });
      }

      /* ── RESUME DOWNLOAD ── */
      function dlResume(e) {
        if(e) { e.preventDefault(); e.stopPropagation(); }
        var file = 'files/Saurav_Savaliya_Resume.pdf';
        var a = document.createElement('a');
        a.href = file;
        a.download = 'Saurav_Savaliya_Resume.pdf';
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        setTimeout(function(){ document.body.removeChild(a); }, 500);
      }
