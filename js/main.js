document.addEventListener('DOMContentLoaded', function () {

  /* =========================================================
     HERO VIDEO FALLBACK
     ========================================================= */
  const video = document.getElementById('heroVideo');
  const fallbackImg = document.getElementById('heroFallbackImg');

  if (video) {
    video.addEventListener('error', function () {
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
  const fullscreenOverlay = document.getElementById('fullscreenOverlay');
  const fullscreenImg = document.getElementById('fullscreenImg');
  const closeFullscreen = document.getElementById('closeFullscreen');

  window.openFullscreen = function (src) {
    if (!fullscreenOverlay || !fullscreenImg) return;

    fullscreenImg.src = src;
    fullscreenOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function closeFullscreenFn() {
    if (!fullscreenOverlay) return;

    fullscreenOverlay.classList.remove('active');
    document.body.style.overflow = '';

    if (fullscreenImg) {
      fullscreenImg.src = '';
    }
  }

  if (closeFullscreen) {
    closeFullscreen.addEventListener('click', closeFullscreenFn);
  }

  if (fullscreenOverlay) {
    fullscreenOverlay.addEventListener('click', function (e) {
      if (e.target === this) {
        closeFullscreenFn();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (
      e.key === 'Escape' &&
      fullscreenOverlay &&
      fullscreenOverlay.classList.contains('active')
    ) {
      closeFullscreenFn();
    }
  });


  /* =========================================================
     HAMBURGER — FULL-SCREEN MOBILE MENU
     ========================================================= */
  const hamburger = document.getElementById('hamburger');
  const navList = document.getElementById('navList');

  function closeMenu() {
    if (!navList || !hamburger) return;

    navList.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');

    document.body.classList.remove('menu-open');
  }

  function openMenu() {
    if (!navList || !hamburger) return;

    navList.classList.add('open');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');

    document.body.classList.add('menu-open');
  }

  function toggleMenu() {
    if (!navList) return;

    if (navList.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (hamburger && navList) {

    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-controls', 'navList');

    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleMenu();
    });

    navList.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    document.addEventListener('click', function (e) {
      if (!navList.classList.contains('open')) return;

      if (hamburger.contains(e.target)) return;
      if (navList.contains(e.target)) return;

      closeMenu();
    });

    document.addEventListener('keydown', function (e) {
      if (
        e.key === 'Escape' &&
        navList.classList.contains('open')
      ) {
        closeMenu();
      }
    });

    let resizeTimer;

    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);

      resizeTimer = setTimeout(function () {

        if (
          window.innerWidth > 768 &&
          navList.classList.contains('open')
        ) {
          closeMenu();
        }

      }, 150);
    });
  }


  /* =========================================================
     HEADER SCROLL STATE
     ========================================================= */
  const header = document.getElementById('siteHeader');

  if (header) {

    function updateHeader() {
      const y =
        window.pageYOffset ||
        document.documentElement.scrollTop;

      if (y > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    updateHeader();

    window.addEventListener(
      'scroll',
      updateHeader,
      { passive: true }
    );
  }


  /* =========================================================
     SCROLL ANIMATIONS
     ========================================================= */
  const fadeElements = document.querySelectorAll(
    '.about, .gallery, .contact, .featured-cta, .visual-cta, .card-grid, .blog-grid, .project-grid'
  );

  if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';

            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    fadeElements.forEach(el => {

      /*
       * Important:
       * Do not hide the project grid permanently.
       * It will be populated by the project renderer below.
       */
      el.style.opacity = '0';
      el.style.transform = 'translateY(32px)';
      el.style.transition =
        'opacity 0.7s ease, transform 0.7s ease';

      observer.observe(el);
    });
  }


  /* =========================================================
     SMOOTH SCROLL
     ========================================================= */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

      const targetId = this.getAttribute('href');

      if (!targetId || targetId === '#') {
        return;
      }

      const targetEl = document.querySelector(targetId);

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

    });

  });


  /* =========================================================
     ACTIVE NAV LINK
     ========================================================= */
  const currentPage =
    window.location.pathname.split('/').pop() ||
    'index.html';

  document.querySelectorAll('.nav-list a').forEach(link => {

    const href = link.getAttribute('href');

    if (href === currentPage) {
      link.classList.add('active');
    }

  });


  /* =========================================================
     PROJECT DATA
     ========================================================= */

  /*
   * All project information below comes from the original
   * projects.html project list.
   */

  const projects = [

    {
      id: 1,
      title: 'Lipa City',
      location: 'Batangas',
      image: 'images/projects/lipa.jpg',
      additional: true,
      equipment: [
        'Scaffolding 1.2×1.7 s40',
        'Scaffolding 1.2×1.2 s40',
        'Base Jack .60',
        'U Head .60',
        'Catwalk',
        'GI Pipe 2 meters s40',
        'GI Pipe 2.5 meters s40',
        'GI Pipe 3 meters s40',
        'GI Pipe 5 meters s40',
        'Swivel Clamp'
      ]
    },

    {
      id: 2,
      title: 'MC Donald Laoag City',
      location: 'Laoag City, Ilocos Norte',
      image: 'images/projects/mcdonaldlaoag.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.7',
        'Scaffolding 1.2',
        'Scaffolding .90',
        'Shoring Jack 3.8m',
        'U Head .60',
        'Base Jack .60'
      ]
    },

    {
      id: 3,
      title: 'UERM Medical City',
      location: 'Quezon City',
      image: 'images/projects/uerm.jpg',
      additional: false,
      equipment: [
        'GI Pipe 1m s40',
        'GI Pipe 2m s40',
        'GI Pipe 3m s40',
        'GI Pipe 6m s40',
        'Catwalk',
        'Base Jack',
        'Fixed Clamp'
      ]
    },

    {
      id: 4,
      title: 'The Residences',
      location: 'Angeles City, Pampanga',
      image: 'images/projects/theresidences.jpg',
      additional: false,
      equipment: [
        'Aluma Beam 1.5m',
        'Aluma Beam 2m',
        'Scaffolding 1.7',
        'Shoring Jack',
        'U Head',
        'Base Jack'
      ]
    },

    {
      id: 5,
      title: 'Morong',
      location: 'Bataan',
      image: 'images/projects/morong.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.2 s40',
        'Shoring Jack 3.8m',
        'Base Jack',
        'U Head',
        'GI Pipe 6m',
        'Swivel Clamp',
        'Fixed Clamp'
      ]
    },

    {
      id: 6,
      title: 'Philippine Arena',
      location: 'Bulacan',
      image: 'images/projects/pharena.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.7',
        'U Head',
        'Base Jack',
        'GI Pipe 2m',
        'GI Pipe 3m',
        'GI Pipe 4m'
      ]
    },

    {
      id: 7,
      title: 'Advance Energy Solution',
      location: 'Sta. Rosa, Laguna',
      image: 'images/projects/advanceenergy.jpg',
      additional: false,
      equipment: [
        'Scaffolding',
        'Catwalk',
        'Scaffolding Ladder',
        'GI Pipe s40 6m',
        'Base Jack',
        'Swivel Clamp'
      ]
    },

    {
      id: 8,
      title: 'NIDEC',
      location: 'Biñan, Laguna',
      image: 'images/projects/nidec.jpg',
      additional: false,
      equipment: [
        'Scaffolding',
        'Catwalk',
        'Base Jack',
        'GI Pipe 6m',
        'Swivel Clamp'
      ]
    },

    {
      id: 9,
      title: 'Lemery',
      location: 'Batangas',
      image: 'images/projects/lemery.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.7 s40',
        'Catwalk',
        'GI Pipe 6m s40',
        'Swivel Clamp'
      ]
    },

    {
      id: 10,
      title: 'Valenzuela City',
      location: 'Valenzuela City',
      image: 'images/projects/valenzuela.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.2 s40',
        'GI Pipe 1.5m',
        'GI Pipe 4m',
        'Catwalk'
      ]
    },

    {
      id: 11,
      title: 'Angeles City',
      location: 'Pampanga',
      image: 'images/projects/angeles.jpg',
      additional: false,
      equipment: [
        'Shoring Jack 3.4 meters s40',
        'GI Pipe 3 meters s20',
        'Swivel Clamp'
      ]
    },

    {
      id: 12,
      title: 'Boso Boso',
      location: 'Antipolo City',
      image: 'images/projects/bosoboso.jpg',
      additional: false,
      equipment: [
        'Aluma Beam 1.5m',
        'Aluma Beam 2m',
        'Aluma Beam 3m',
        'Aluma Beam 6m'
      ]
    },

    {
      id: 13,
      title: 'The Infinity',
      location: 'Angeles City, Pampanga',
      image: 'images/projects/infinity.jpg',
      additional: false,
      equipment: [
        'Scaffolding',
        'U Head',
        'Base Jack'
      ]
    },

    {
      id: 14,
      title: 'Alviera',
      location: 'Porac, Pampanga',
      image: 'images/projects/alviera.jpg',
      additional: false,
      equipment: [
        'Shoring Jack 4 meters s40',
        'GI Pipe 3 meters s40'
      ]
    },

    {
      id: 15,
      title: 'Capas',
      location: 'Tarlac',
      image: 'images/projects/capas.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.7 s40',
        'U Head'
      ]
    },

    {
      id: 16,
      title: 'Mariveles',
      location: 'Bataan',
      image: 'images/projects/mariveles.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.7',
        'Catwalk'
      ]
    },

    {
      id: 17,
      title: 'Adamson University',
      location: 'Manila',
      image: 'images/projects/adamsonuniversity.jpg',
      additional: false,
      equipment: [
        'Scaffolding',
        'Catwalk',
        'Scaffolding Ladder'
      ]
    },

    {
      id: 18,
      title: 'Limay',
      location: 'Bataan',
      image: 'images/projects/limaybataan.jpg',
      additional: false,
      equipment: [
        'Steel Planks 3 Meters',
        'Catwalk'
      ]
    },

    {
      id: 19,
      title: 'Unilab',
      location: 'Biñan, Laguna',
      image: 'images/projects/laguna.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.2×1.7 s40',
        'U Head .60'
      ]
    },

    {
      id: 20,
      title: 'Brgy. Pinagbuhatan',
      location: 'Pasig City',
      image: 'images/projects/pasig.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.2×1.7 s40',
        'Scaffolding Ladder',
        'Steel Planks 3 Meters'
      ]
    },

    {
      id: 21,
      title: 'BYD',
      location: 'Mandaluyong',
      image: 'images/projects/bydmandaluyong.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.7'
      ]
    },

    {
      id: 22,
      title: 'DHvS',
      location: 'Pampanga',
      image: 'images/projects/dhvs.jpg',
      additional: false,
      equipment: [
        'Shoring Jack 3.8m'
      ]
    },

    {
      id: 23,
      title: 'San Fernando',
      location: 'Pampanga',
      image: 'images/projects/sfpampanga.jpg',
      additional: false,
      equipment: [
        'Shoring Jack 3.4m'
      ]
    },

    {
      id: 24,
      title: 'Wilcon',
      location: 'Baguio City',
      image: 'images/projects/wilconbaguio.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.7 s40'
      ]
    },

    {
      id: 25,
      title: 'Manila',
      location: 'Manila',
      image: 'images/projects/manila.jpg',
      additional: false,
      equipment: [
        'Catwalk'
      ]
    },

    {
      id: 26,
      title: 'Muntinlupa City',
      location: 'Muntinlupa City',
      image: 'images/projects/muntinlupa.jpg',
      additional: false,
      equipment: [
        'Scaffolding 1.2 s40'
      ]
    }

  ];


  /* =========================================================
     PROJECT CARD RENDERING
     ========================================================= */

  const projectGrid =
    document.getElementById('projectGrid');

  /*
   * Only run this section if we are actually on a page
   * containing the project grid.
   */
  if (projectGrid) {

    /*
     * Clear the grid first.
     * This prevents duplicate cards if the script is
     * accidentally initialized more than once.
     */
    projectGrid.innerHTML = '';

    projects.forEach(project => {

      const card =
        document.createElement('article');

      card.className = 'project-card';

      /*
       * Keep the image as the card background because
       * the existing CSS design is built around it.
       */
      card.style.backgroundImage =
        `url("${project.image}")`;

      card.style.cursor = 'pointer';

      card.setAttribute(
        'data-project-id',
        project.id
      );

      card.setAttribute(
        'tabindex',
        '0'
      );

      card.setAttribute(
        'role',
        'button'
      );

      card.setAttribute(
        'aria-label',
        `View details for ${project.title}`
      );


      const locationText =
        project.location +
        (
          project.additional
            ? ' · Additional Order'
            : ''
        );


      card.innerHTML = `

        <div class="project-info">

          <span class="project-location">
            ${locationText}
          </span>

          <h3>
            ${project.title}
          </h3>

          <span class="view-details">

            View Details

            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6"></path>
            </svg>

          </span>

        </div>

      `;


      /* Click */
      card.addEventListener('click', function () {
        openProjectLightbox(project);
      });


      /* Keyboard accessibility */
      card.addEventListener('keydown', function (e) {

        if (
          e.key === 'Enter' ||
          e.key === ' '
        ) {
          e.preventDefault();
          openProjectLightbox(project);
        }

      });


      projectGrid.appendChild(card);

    });

  }


  /* =========================================================
     PROJECT LIGHTBOX
     ========================================================= */

  const projectLightbox =
    document.getElementById('projectLightbox');

  const lbImage =
    document.getElementById('lbImage');

  const lbTitle =
    document.getElementById('lbTitle');

  const lbLocation =
    document.getElementById('lbLocation');

  const lbLabel =
    document.getElementById('lbLabel');

  const lbEquipment =
    document.getElementById('lbEquipment');

  const lbClose =
    document.getElementById('lbClose');


  function openProjectLightbox(project) {

    if (!projectLightbox) {
      return;
    }


    /* Image */
    if (lbImage) {

      lbImage.src = project.image;

      lbImage.alt =
        `${project.title} — ${project.location}`;

    }


    /* Title */
    if (lbTitle) {
      lbTitle.textContent =
        project.title;
    }


    /* Location */
    if (lbLocation) {
      lbLocation.textContent =
        project.location;
    }


    /* Label */
    if (lbLabel) {

      if (project.additional) {

        lbLabel.textContent =
          'Additional Order';

        lbLabel.classList.add('additional');

      } else {

        lbLabel.textContent =
          'Project';

        lbLabel.classList.remove('additional');

      }

    }


    /* Equipment */
    if (lbEquipment) {

      lbEquipment.innerHTML = '';

      project.equipment.forEach(item => {

        const li =
          document.createElement('li');

        li.textContent = item;

        lbEquipment.appendChild(li);

      });

    }


    /* Open */
    projectLightbox.classList.add('active');

    document.body.style.overflow =
      'hidden';

  }


  function closeProjectLightbox() {

    if (!projectLightbox) {
      return;
    }

    projectLightbox.classList.remove('active');

    document.body.style.overflow =
      '';

    /*
     * Clear the image after closing.
     * This prevents unnecessary image loading
     * while the lightbox is closed.
     */
    if (lbImage) {
      lbImage.src = '';
      lbImage.alt = '';
    }

  }


  /* Close button */
  if (lbClose) {

    lbClose.addEventListener(
      'click',
      closeProjectLightbox
    );

  }


  /* Close by clicking the dark backdrop */
  if (projectLightbox) {

    projectLightbox.addEventListener(
      'click',
      function (e) {

        if (e.target === projectLightbox) {
          closeProjectLightbox();
        }

      }
    );

  }


  /* Escape key */
  document.addEventListener(
    'keydown',
    function (e) {

      if (
        e.key === 'Escape' &&
        projectLightbox &&
        projectLightbox.classList.contains('active')
      ) {

        closeProjectLightbox();

      }

    }
  );


});
