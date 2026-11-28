document.addEventListener('DOMContentLoaded', function() {

  /* =========================================================
     HERO VIDEO FALLBACK
     ========================================================= */
  const video = document.getElementById('heroVideo');
  const fallbackImg = document.getElementById('heroFallbackImg');

  if (video) {

    video.addEventListener('error', function() {
      video.style.display = 'none';

      if (fallbackImg) {
        fallbackImg.style.display = 'block';
      }
    });

    setTimeout(() => {

      if (video.readyState < 2) {
        video.style.display = 'none';

        if (fallbackImg) {
          fallbackImg.style.display = 'block';
        }
      }

    }, 3000);
  }


  /* =========================================================
     FULLSCREEN IMAGE OVERLAY
     ========================================================= */

  const fullscreenOverlay =
    document.getElementById('fullscreenOverlay');

  const fullscreenImg =
    document.getElementById('fullscreenImg');

  const closeFullscreen =
    document.getElementById('closeFullscreen');


  /*
     Open image in fullscreen
  */
  window.openFullscreen = function(src) {

    if (!fullscreenOverlay || !fullscreenImg) {
      return;
    }

    fullscreenImg.src = src;

    fullscreenOverlay.classList.add('active');

    document.body.style.overflow = 'hidden';
  };


  /*
     Close fullscreen
  */
  function closeFullscreenFn() {

    if (!fullscreenOverlay) {
      return;
    }

    fullscreenOverlay.classList.remove('active');

    document.body.style.overflow = '';

    fullscreenImg.src = '';
  }


  /*
     Close button
  */
  if (closeFullscreen) {

    closeFullscreen.addEventListener(
      'click',
      closeFullscreenFn
    );

  }


  /*
     Close when clicking outside the image
  */
  if (fullscreenOverlay) {

    fullscreenOverlay.addEventListener(
      'click',
      function(e) {

        if (e.target === this) {
          closeFullscreenFn();
        }

      }
    );

  }


  /*
     Close with ESC key
  */
  document.addEventListener(
    'keydown',
    function(e) {

      if (
        e.key === 'Escape' &&
        fullscreenOverlay &&
        fullscreenOverlay.classList.contains('active')
      ) {

        closeFullscreenFn();

      }

    }
  );



  /* =========================================================
     HAMBURGER — FULL-SCREEN MOBILE MENU
     ========================================================= */

  const hamburger =
    document.getElementById('hamburger');

  const navList =
    document.getElementById('navList');


  /*
     Close mobile menu
  */
  function closeMenu() {

    if (!navList || !hamburger) {
      return;
    }

    navList.classList.remove('open');

    hamburger.classList.remove('active');

    hamburger.setAttribute(
      'aria-expanded',
      'false'
    );

    document.body.classList.remove('menu-open');
  }


  /*
     Open mobile menu
  */
  function openMenu() {

    if (!navList || !hamburger) {
      return;
    }

    navList.classList.add('open');

    hamburger.classList.add('active');

    hamburger.setAttribute(
      'aria-expanded',
      'true'
    );

    document.body.classList.add('menu-open');
  }


  /*
     Toggle menu
  */
  function toggleMenu() {

    if (!navList) {
      return;
    }

    if (navList.classList.contains('open')) {

      closeMenu();

    } else {

      openMenu();

    }
  }


  /*
     Initialize hamburger menu
  */
  if (hamburger && navList) {

    hamburger.setAttribute(
      'aria-expanded',
      'false'
    );

    hamburger.setAttribute(
      'aria-controls',
      'navList'
    );


    /*
       Hamburger click
    */
    hamburger.addEventListener(
      'click',
      function(e) {

        e.stopPropagation();

        toggleMenu();

      }
    );


    /*
       Close menu when navigation link is clicked
    */
    navList
      .querySelectorAll('a')
      .forEach(link => {

        link.addEventListener(
          'click',
          function() {

            closeMenu();

          }
        );

      });


    /*
       Close when clicking outside menu
    */
    document.addEventListener(
      'click',
      function(e) {

        if (!navList.classList.contains('open')) {
          return;
        }

        /*
           Ignore click on hamburger
        */
        if (hamburger.contains(e.target)) {
          return;
        }

        /*
           Ignore click inside navigation
        */
        if (navList.contains(e.target)) {
          return;
        }

        closeMenu();

      }
    );


    /*
       Close with ESC
    */
    document.addEventListener(
      'keydown',
      function(e) {

        if (
          e.key === 'Escape' &&
          navList.classList.contains('open')
        ) {

          closeMenu();

        }

      }
    );


    /*
       Close menu when switching
       from mobile to desktop
    */
    let resizeTimer;

    window.addEventListener(
      'resize',
      function() {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(
          function() {

            if (
              window.innerWidth > 768 &&
              navList.classList.contains('open')
            ) {

              closeMenu();

            }

          },
          150
        );

      }
    );

  }



  /* =========================================================
     HEADER SCROLL STATE
     ========================================================= */

  const header =
    document.getElementById('siteHeader');

  if (header) {

    window.addEventListener(
      'scroll',
      function() {

        const y =
          window.pageYOffset ||
          document.documentElement.scrollTop;


        if (y > 60) {

          header.classList.add('scrolled');

        } else {

          header.classList.remove('scrolled');

        }

      },
      {
        passive: true
      }
    );

  }



  /* =========================================================
     SCROLL ANIMATIONS
     ========================================================= */

  const fadeElements =
    document.querySelectorAll(
      '.about, .gallery, .contact, .featured-cta, .visual-cta, .card-grid, .blog-grid, .project-grid'
    );


  /*
     Use IntersectionObserver
     if supported by browser
  */
  if ('IntersectionObserver' in window) {

    const observer =
      new IntersectionObserver(
        (entries) => {

          entries.forEach(entry => {

            if (entry.isIntersecting) {

              entry.target.style.opacity = '1';

              entry.target.style.transform =
                'translateY(0)';

              observer.unobserve(
                entry.target
              );

            }

          });

        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px'
        }
      );


    /*
       Prepare elements for animation
    */
    fadeElements.forEach(el => {

      el.style.opacity = '0';

      el.style.transform =
        'translateY(32px)';

      el.style.transition =
        'opacity 0.7s ease, transform 0.7s ease';

      observer.observe(el);

    });

  }



  /* =========================================================
     SMOOTH SCROLL
     Same-page anchors only
     ========================================================= */

  document
    .querySelectorAll('a[href^="#"]')
    .forEach(anchor => {

      anchor.addEventListener(
        'click',
        function(e) {

          const targetId =
            this.getAttribute('href');


          /*
             Ignore empty "#"
          */
          if (
            !targetId ||
            targetId === '#'
          ) {

            return;

          }


          const targetEl =
            document.querySelector(targetId);


          if (targetEl) {

            e.preventDefault();


            const offset = 80;


            const top =
              targetEl.getBoundingClientRect().top +
              window.pageYOffset -
              offset;


            window.scrollTo({
              top: top,
              behavior: 'smooth'
            });

          }

        }
      );

    });



  /* =========================================================
     ACTIVE NAV LINK
     ========================================================= */

  const currentPage =
    window.location.pathname
      .split('/')
      .pop() || 'index.html';


  document
    .querySelectorAll('.nav-list a')
    .forEach(link => {

      const href =
        link.getAttribute('href');


      if (href === currentPage) {

        link.classList.add('active');

      }

    });

});