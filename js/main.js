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

  const fullscreenOverlay =
    document.getElementById('fullscreenOverlay');

  const fullscreenImg =
    document.getElementById('fullscreenImg');

  const closeFullscreen =
    document.getElementById('closeFullscreen');


  window.openFullscreen = function (src) {

    if (!fullscreenOverlay || !fullscreenImg) {
      return;
    }

    fullscreenImg.src = src;

    fullscreenOverlay.classList.add('active');

    document.body.style.overflow = 'hidden';
  };


  function closeFullscreenFn() {

    if (!fullscreenOverlay) {
      return;
    }

    fullscreenOverlay.classList.remove('active');

    document.body.style.overflow = '';

    if (fullscreenImg) {
      fullscreenImg.src = '';
    }
  }


  if (closeFullscreen) {

    closeFullscreen.addEventListener(
      'click',
      closeFullscreenFn
    );

  }


  if (fullscreenOverlay) {

    fullscreenOverlay.addEventListener(
      'click',
      function (e) {

        if (e.target === this) {
          closeFullscreenFn();
        }

      }
    );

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
     HAMBURGER / MOBILE MENU
     ========================================================= */

  const hamburger =
    document.getElementById('hamburger');

  const navList =
    document.getElementById('navList');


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

    document.body.classList.remove(
      'menu-open'
    );
  }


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

    document.body.classList.add(
      'menu-open'
    );
  }


  function toggleMenu() {

    if (!navList) {
      return;
    }

    if (
      navList.classList.contains('open')
    ) {

      closeMenu();

    } else {

      openMenu();

    }

  }


  if (hamburger && navList) {

    hamburger.setAttribute(
      'aria-expanded',
      'false'
    );

    hamburger.setAttribute(
      'aria-controls',
      'navList'
    );


    hamburger.addEventListener(
      'click',
      function (e) {

        e.stopPropagation();

        toggleMenu();

      }
    );


    navList
      .querySelectorAll('a')
      .forEach(function (link) {

        link.addEventListener(
          'click',
          function () {

            closeMenu();

          }
        );

      });


    document.addEventListener(
      'click',
      function (e) {

        if (
          !navList.classList.contains('open')
        ) {
          return;
        }

        if (hamburger.contains(e.target)) {
          return;
        }

        if (navList.contains(e.target)) {
          return;
        }

        closeMenu();

      }
    );


    document.addEventListener(
      'keydown',
      function (e) {

        if (
          e.key === 'Escape' &&
          navList.classList.contains('open')
        ) {

          closeMenu();

        }

      }
    );


    let resizeTimer;

    window.addEventListener(
      'resize',
      function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(
          function () {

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
      {
        passive: true
      }
    );
  }


  /* =========================================================
     PROJECT DATA
     ========================================================= */

  const projects = [

    {
      title: 'Lipa City',
      location: 'Batangas',
      image: 'images/projects/lipa.jpg',
      additional: true,
      equipment: [
        'Scaffolding 1.2 × 1.7 S40',
        'Scaffolding 1.2 × 1.2 S40',
        'Base Jack .60',
        'U Head .60',
        'Catwalk',
        'GI Pipe 2 meters S40',
        'GI Pipe 2.5 meters S40',
        'GI Pipe 3 meters S40',
        'GI Pipe 5 meters S40',
        'Swivel Clamp'
      ]
    },

    {
      title: 'MC Donald Laoag City',
      location: 'Laoag City, Ilocos Norte',
      image: 'images/projects/mcdonaldlaoag.jpg',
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
      title: 'UERM Medical City',
      location: 'Quezon City',
      image: 'images/projects/uerm.jpg',
      equipment: [
        'GI Pipe 1m S40',
        'GI Pipe 2m S40',
        'GI Pipe 3m S40',
        'GI Pipe 6m S40',
        'Catwalk',
        'Base Jack',
        'Fixed Clamp'
      ]
    },

    {
      title: 'The Residences',
      location: 'Angeles City, Pampanga',
      image: 'images/projects/theresidences.jpg',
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
      title: 'Morong',
      location: 'Bataan',
      image: 'images/projects/morong.jpg',
      equipment: [
        'Scaffolding 1.2 S40',
        'Shoring Jack 3.8m',
        'Base Jack',
        'U Head',
        'GI Pipe 6m',
        'Swivel Clamp',
        'Fixed Clamp'
      ]
    },

    {
      title: 'Philippine Arena',
      location: 'Bulacan',
      image: 'images/projects/pharena.jpg',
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
      title: 'Advance Energy Solution',
      location: 'Sta. Rosa, Laguna',
      image: 'images/projects/advanceenergy.jpg',
      equipment: [
        'Scaffolding',
        'Catwalk',
        'Scaffolding Ladder',
        'GI Pipe S40 6m',
        'Base Jack',
        'Swivel Clamp'
      ]
    },

    {
      title: 'NIDEC',
      location: 'Biñan, Laguna',
      image: 'images/projects/nidec.jpg',
      equipment: [
        'Scaffolding',
        'Catwalk',
        'Base Jack',
        'GI Pipe 6m',
        'Swivel Clamp'
      ]
    },

    {
      title: 'Lemery',
      location: 'Batangas',
      image: 'images/projects/lemery.jpg',
      equipment: [
        'Scaffolding 1.7 S40',
        'Catwalk',
        'GI Pipe 6m S40',
        'Swivel Clamp'
      ]
    },

    {
      title: 'Valenzuela City',
      location: 'Valenzuela City',
      image: 'images/projects/valenzuela.jpg',
      equipment: [
        'Scaffolding 1.2 S40',
        'GI Pipe 1.5m',
        'GI Pipe 4m',
        'Catwalk'
      ]
    },

    {
      title: 'Angeles City',
      location: 'Pampanga',
      image: 'images/projects/angeles.jpg',
      equipment: [
        'Shoring Jack 3.4 meters S40',
        'GI Pipe 3 meters S20',
        'Swivel Clamp'
      ]
    },

    {
      title: 'Boso Boso',
      location: 'Antipolo City',
      image: 'images/projects/bosoboso.jpg',
      equipment: [
        'Aluma Beam 1.5m',
        'Aluma Beam 2m',
        'Aluma Beam 3m',
        'Aluma Beam 6m'
      ]
    },

    {
      title: 'The Infinity',
      location: 'Angeles City, Pampanga',
      image: 'images/projects/infinity.jpg',
      equipment: [
        'Scaffolding',
        'U Head',
        'Base Jack'
      ]
    },

    {
      title: 'Alviera',
      location: 'Porac, Pampanga',
      image: 'images/projects/alviera.jpg',
      equipment: [
        'Shoring Jack 4 meters S40',
        'GI Pipe 3 meters S40'
      ]
    },

    {
      title: 'Capas',
      location: 'Tarlac',
      image: 'images/projects/capas.jpg',
      equipment: [
        'Scaffolding 1.7 S40',
        'U Head'
      ]
    },

    {
      title: 'Mariveles',
      location: 'Bataan',
      image: 'images/projects/mariveles.jpg',
      equipment: [
        'Scaffolding 1.7',
        'Catwalk'
      ]
    },

    {
      title: 'Adamson University',
      location: 'Manila',
      image: 'images/projects/adamsonuniversity.jpg',
      equipment: [
        'Scaffolding',
        'Catwalk',
        'Scaffolding Ladder'
      ]
    },

    {
      title: 'Limay',
      location: 'Bataan',
      image: 'images/projects/limaybataan.jpg',
      equipment: [
        'Steel Planks 3 Meters',
        'Catwalk'
      ]
    },

    {
      title: 'Unilab',
      location: 'Biñan, Laguna',
      image: 'images/projects/laguna.jpg',
      equipment: [
        'Scaffolding 1.2 × 1.7 S40',
        'U Head .60'
      ]
    },

    {
      title: 'Brgy. Pinagbuhatan',
      location: 'Pasig City',
      image: 'images/projects/pasig.jpg',
      equipment: [
        'Scaffolding 1.2 × 1.7 S40',
        'Scaffolding Ladder',
        'Steel Planks 3 Meters'
      ]
    },

    {
      title: 'BYD',
      location: 'Mandaluyong',
      image: 'images/projects/bydmandaluyong.jpg',
      equipment: [
        'Scaffolding 1.7'
      ]
    },

    {
      title: 'DHvS',
      location: 'Pampanga',
      image: 'images/projects/dhvs.jpg',
      equipment: [
        'Shoring Jack 3.8m'
      ]
    },

    {
      title: 'San Fernando',
      location: 'Pampanga',
      image: 'images/projects/sfpampanga.jpg',
      equipment: [
        'Shoring Jack 3.4m'
      ]
    },

    {
      title: 'Wilcon',
      location: 'Baguio City',
      image: 'images/projects/wilconbaguio.jpg',
      equipment: [
        'Scaffolding 1.7 S40'
      ]
    },

    {
      title: 'Manila',
      location: 'Manila',
      image: 'images/projects/manila.jpg',
      equipment: [
        'Catwalk'
      ]
    },

    {
      title: 'Muntinlupa City',
      location: 'Muntinlupa City',
      image: 'images/projects/muntinlupa.jpg',
      equipment: [
        'Scaffolding 1.2 S40'
      ]
    }

  ];


  /* =========================================================
     PROJECT RENDERING
     ========================================================= */

  const projectGrid =
    document.getElementById('projectGrid');

  function renderProjects() {

    if (!projectGrid) {
      return;
    }

    projectGrid.innerHTML = '';

    projects.forEach(function (project, index) {

      const card =
        document.createElement('article');

      card.className = 'project-card';

      card.setAttribute(
        'data-project-index',
        index
      );

      card.setAttribute(
        'tabindex',
        '0'
      );

      card.setAttribute(
        'role',
        'button'
      );

      card.style.backgroundImage =
        `url("${project.image}")`;

      const info =
        document.createElement('div');

      info.className =
        'project-info';

      const location =
        document.createElement('span');

      location.textContent =
        project.location;

      const title =
        document.createElement('h3');

      title.textContent =
        project.title;

      const view =
        document.createElement('span');

      view.className =
        'view-details';

      view.innerHTML = `
        View Project
        <svg viewBox="0 0 24 24"
             aria-hidden="true">
          <path d="M5 12h14"></path>
          <path d="M13 5l7 7-7 7"></path>
        </svg>
      `;

      info.appendChild(location);
      info.appendChild(title);
      info.appendChild(view);

      card.appendChild(info);

      projectGrid.appendChild(card);

    });


    /*
     * IMPORTANT:
     * Force the project grid visible.
     * This prevents IntersectionObserver/mobile timing
     * from leaving the project list at opacity: 0.
     */

    projectGrid.style.display = 'grid';
    projectGrid.style.opacity = '1';
    projectGrid.style.visibility = 'visible';
    projectGrid.style.transform = 'none';


    projectGrid
      .querySelectorAll('.project-card')
      .forEach(function (card) {

        card.style.display = 'flex';
        card.style.opacity = '1';
        card.style.visibility = 'visible';

      });

  }


  /* =========================================================
     PROJECT LIGHTBOX
     ========================================================= */

  const lightbox =
    document.getElementById('projectLightbox');

  const lbImage =
    document.getElementById('lbImage');

  const lbTitle =
    document.getElementById('lbTitle');

  const lbLocation =
    document.getElementById('lbLocation');

  const lbEquipment =
    document.getElementById('lbEquipment');

  const lbLabel =
    document.getElementById('lbLabel');

  const lbClose =
    document.getElementById('lbClose');


  function openProjectLightbox(index) {

    if (
      !lightbox ||
      !lbImage ||
      !lbTitle ||
      !lbLocation ||
      !lbEquipment
    ) {
      return;
    }

    const project =
      projects[index];

    if (!project) {
      return;
    }


    lbImage.src =
      project.image;

    lbImage.alt =
      project.title;


    lbTitle.textContent =
      project.title;


    lbLocation.textContent =
      project.location;


    lbEquipment.innerHTML = '';


    project.equipment.forEach(
      function (item) {

        const li =
          document.createElement('li');

        li.textContent =
          item;

        lbEquipment.appendChild(li);

      }
    );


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


    lightbox.classList.add('active');

    document.body.style.overflow =
      'hidden';

  }


  function closeProjectLightbox() {

    if (!lightbox) {
      return;
    }

    lightbox.classList.remove('active');

    document.body.style.overflow =
      '';

    if (lbImage) {
      lbImage.src = '';
    }

  }


  if (projectGrid) {

    projectGrid.addEventListener(
      'click',
      function (e) {

        const card =
          e.target.closest('.project-card');

        if (!card) {
          return;
        }

        const index =
          Number(
            card.getAttribute(
              'data-project-index'
            )
          );

        openProjectLightbox(index);

      }
    );


    projectGrid.addEventListener(
      'keydown',
      function (e) {

        if (
          e.key !== 'Enter' &&
          e.key !== ' '
        ) {
          return;
        }

        const card =
          e.target.closest('.project-card');

        if (!card) {
          return;
        }

        e.preventDefault();

        const index =
          Number(
            card.getAttribute(
              'data-project-index'
            )
          );

        openProjectLightbox(index);

      }
    );

  }


  if (lbClose) {

    lbClose.addEventListener(
      'click',
      closeProjectLightbox
    );

  }


  if (lightbox) {

    lightbox.addEventListener(
      'click',
      function (e) {

        if (
          e.target === lightbox
        ) {

          closeProjectLightbox();

        }

      }
    );

  }


  document.addEventListener(
    'keydown',
    function (e) {

      if (
        e.key === 'Escape' &&
        lightbox &&
        lightbox.classList.contains('active')
      ) {

        closeProjectLightbox();

      }

    }
  );


  /* =========================================================
     RENDER PROJECTS FIRST
     ========================================================= */

  renderProjects();


  /* =========================================================
     SCROLL ANIMATIONS
     
     IMPORTANT:
     .project-grid is intentionally NOT included here.
     The old code set project-grid opacity to 0.
     On mobile, this could leave the project list hidden.
     ========================================================= */

  const fadeElements =
    document.querySelectorAll(
      '.about, .gallery, .contact, .featured-cta, .visual-cta, .card-grid, .blog-grid'
    );


  if (
    'IntersectionObserver' in window
  ) {

    const observer =
      new IntersectionObserver(
        function (entries) {

          entries.forEach(
            function (entry) {

              if (
                entry.isIntersecting
              ) {

                entry.target.style.opacity =
                  '1';

                entry.target.style.transform =
                  'translateY(0)';

                observer.unobserve(
                  entry.target
                );

              }

            }
          );

        },
        {
          threshold: 0.12,
          rootMargin:
            '0px 0px -40px 0px'
        }
      );


    fadeElements.forEach(
      function (el) {

        el.style.opacity =
          '0';

        el.style.transform =
          'translateY(32px)';

        el.style.transition =
          'opacity 0.7s ease, transform 0.7s ease';

        observer.observe(el);

      }
    );

  }


  /* =========================================================
     SMOOTH SCROLL
     ========================================================= */

  document
    .querySelectorAll(
      'a[href^="#"]'
    )
    .forEach(
      function (anchor) {

        anchor.addEventListener(
          'click',
          function (e) {

            const targetId =
              this.getAttribute(
                'href'
              );

            if (
              !targetId ||
              targetId === '#'
            ) {
              return;
            }

            const targetEl =
              document.querySelector(
                targetId
              );

            if (targetEl) {

              e.preventDefault();

              const offset =
                80;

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

      }
    );


  /* =========================================================
     ACTIVE NAV LINK
     ========================================================= */

  const currentPage =
    window.location.pathname
      .split('/')
      .pop() ||
    'index.html';


  document
    .querySelectorAll(
      '.nav-list a'
    )
    .forEach(
      function (link) {

        const href =
          link.getAttribute(
            'href'
          );

        if (
          href === currentPage
        ) {

          link.classList.add(
            'active'
          );

        }

      }
    );

});
