(() => {
  'use strict';

  const body = document.body;
  const ui = document.querySelector('.ui');
  const stagePerspective = document.querySelector('.stagePerspective');
  const stageContainer = document.querySelector('.stageContainer');
  const stage = document.querySelector('.stage');
  const projectsList = document.querySelector('.projects');
  const mobileNav = document.querySelector('.mobile-nav');
  const colorMode = document.querySelector('.color-mode');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const aboutOverlay = document.getElementById('sobre');
  const skillsOverlay = document.getElementById('habilidades');
  const experiencesOverlay = document.getElementById('experiencias');
  const projectsOverlay = document.getElementById('projetos');
  const caseOverlay = document.getElementById('case-study');

  const caseKicker = document.getElementById('case-kicker');
  const caseTitle = document.getElementById('case-title');
  const caseDescription = document.getElementById('case-description');
  const caseStatus = document.getElementById('case-status');
  const caseYear = document.getElementById('case-year');
  const caseType = document.getElementById('case-type');
  const caseStack = document.getElementById('case-stack');
  const caseLink = document.getElementById('case-link');
  const caseLinkLabel = document.getElementById('case-link-label');
  const caseLinkHint = document.getElementById('case-link-hint');
  const casePhotos = document.getElementById('case-photos');

  const experienceDetailOverlay = document.getElementById('experiencia-detalhe');
  const experienceKicker = document.getElementById('experiencia-kicker');
  const experienceTitle = document.getElementById('experiencia-titulo');
  const experienceRole = document.getElementById('experiencia-role');
  const experienceLead = document.getElementById('experiencia-lead');
  const experienceText = document.getElementById('experiencia-texto');
  const experienceMeta = document.getElementById('experiencia-meta');
  const experiencePhotos = document.getElementById('experiencia-fotos');

  const homeTagline = document.querySelector('.home-tagline');
  const themeStatus = document.querySelector('[data-theme-status]');

  const desktopQuery = window.matchMedia('(min-width: 768px)');
  const hoverQuery = window.matchMedia('(hover: hover)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Páginas separadas (sobre.html, projetos.html...): o painel principal já
     está aberto no HTML e o body guarda data-page. Ao fechar um overlay de
     detalhe, é esse estado que precisa voltar. */
  const pageStateClass = {
    about: 'aboutShow',
    skills: 'skillsShow',
    experiences: 'experiencesShow',
    projects: 'projectsShow'
  }[body.dataset.page] || null;

  const originalTitle = document.title;
  const contactEmail = 'arthurstelzner@gmail.com';

  const projects = {
    autovox: {
      kicker: 'Projeto 01',
      name: 'AutoVox',
      title: 'Auto<br>Vox',
      description: 'AutoVox é um protótipo em equipe desenvolvido no JEDI para oficinas mecânicas. A proposta usa reconhecimento de voz e IA para registrar pedidos e organizar ordens de serviço e o pátio, no lugar de planilhas e papel. No projeto, liderei a equipe de programação e apresentei o pitch. O repositório é privado e o código não está disponível publicamente; para conhecer o projeto ou solicitar uma demonstração, entre em contato por e-mail.',
      status: 'Protótipo em equipe',
      year: '2026',
      type: 'Aplicativo web',
      stack: 'Node.js · Express · MySQL · Tailwind CSS · IA',
      href: `mailto:${contactEmail}?subject=${encodeURIComponent('AutoVox — pedido de demonstração')}`,
      linkLabel: 'Projeto privado — pedir demonstração',
      private: true,
      photos: [
        { src: 'assets/images/autovox-1.png', width: 1920, height: 1080, alt: 'Painel do pátio do AutoVox com ordens de serviço' },
        { src: 'assets/images/autovox-2.png', width: 1920, height: 1080, alt: 'Tela do assistente de voz do AutoVox' },
        { src: 'assets/images/autovox-3.png', width: 1920, height: 1080, alt: 'Modo TV do AutoVox exibindo o status do pátio para a oficina' }
      ]
    },
    publiceye: {
      kicker: 'Projeto 02',
      name: 'PublicEye',
      title: 'Public<br>Eye',
      description: 'PublicEye é uma ferramenta de OSINT ético feita para consultar informações publicamente disponíveis, e só isso. Reúne fontes públicas documentadas — DNS, WHOIS, RDAP, BrasilAPI, ViaCEP, FIPE, CoinGecko, Open-Meteo e dados abertos da Câmara dos Deputados — em uma CLI em Python com cache em disco, rate limit por provider e saída em JSON. A interface web (React, TypeScript e Vite), com terminal integrado, está em desenvolvimento na branch feat/frontend.',
      status: 'MVP',
      year: '2026',
      type: 'CLI em Python · web em desenvolvimento',
      stack: 'Python · Typer · Rich · asyncio · React · TypeScript · Vite',
      href: 'https://github.com/ThurStelzner/PublicEye',
      linkLabel: 'Ver no GitHub',
      private: false,
      photos: [
        { src: 'assets/images/publiceye-1.png', width: 3200, height: 1800, alt: 'Tela de abertura do PublicEye com a identidade visual e o olho formado por partículas' },
        { src: 'assets/images/publiceye-2.png', width: 3200, height: 1800, alt: 'Terminal do PublicEye com o menu das funcionalidades disponíveis' },
        { src: 'assets/images/publiceye-3.png', width: 3200, height: 1800, alt: 'Consulta de IP no PublicEye com ASN, geolocalização e operadora' }
      ]
    },
    spacefy: {
      kicker: 'Projeto 03',
      name: 'SpaceFy',
      title: 'Space<br>fy',
      description: 'SpaceFy é um sistema de reservas para salas e espaços compartilhados, feito com Laravel. A versão pública já tem autenticação, perfis de admin e cliente e cadastro de espaços com nome, capacidade, preço, foto e estado. Em desenvolvimento estão a vitrine de espaços, a reserva por turnos fixos (Manhã, Tarde e Noite), o calendário de disponibilidade, a página Minhas Reservas, o Painel do Dia (07h às 07h) e a galeria de até cinco fotos por espaço — as imagens abaixo mostram essa etapa em andamento. Para evitar reservas duplicadas, o fluxo de reserva usa transação com lock na linha do espaço e verificação de sobreposição antes de gravar.',
      status: 'Em desenvolvimento',
      year: '2026',
      type: 'Aplicativo web',
      stack: 'Laravel 13 · PHP 8.3+ · MySQL/MariaDB · Blade · Tailwind CSS · Vite',
      href: 'https://github.com/ThurStelzner/SpaceFy',
      linkLabel: 'Ver no GitHub',
      private: false,
      photos: [
        { src: 'assets/images/spacefy-1.png', width: 1920, height: 1080, alt: 'Vitrine do SpaceFy com os espaços disponíveis para reserva por turno' },
        { src: 'assets/images/spacefy-2.png', width: 1920, height: 1080, alt: 'Calendário de disponibilidade do SpaceFy ao lado da galeria do espaço' },
        { src: 'assets/images/spacefy-3.png', width: 1920, height: 1080, alt: 'Turnos livres selecionados e botão de confirmar reserva no SpaceFy' },
        { src: 'assets/images/spacefy-4.png', width: 1920, height: 1080, alt: 'Painel do Dia do SpaceFy com reservas em andamento, a seguir e encerradas' },
        { src: 'assets/images/spacefy-5.png', width: 1920, height: 1080, alt: 'Dashboard do SpaceFy com os espaços cadastrados, capacidade, preço e estado' }
      ]
    }
  };

  /* ======================================================================
     EXPERIÊNCIAS — edite aqui o texto de cada tela "Veja mais".

     - lead: frase de abertura (aparece maior)
     - text: um item por parágrafo
     - meta: pares de rótulo + valor na coluna da direita
     - photos: lista de imagens. Se src ficar vazio, aparece um espaço
       reservado tracejado para você colocar a foto depois.
       Ex.: { src: 'assets/images/jedi-1.jpg', alt: 'Descrição', caption: 'Legenda' }
     ====================================================================== */

  const experiences = {
    worldskills: {
      kicker: 'Recomendação — 01',
      name: 'WorldSkills',
      title: 'World<br>Skills',
      role: 'Recomendação — SENAI',
      lead: 'Durante o curso técnico em Desenvolvimento de Sistemas, recebi uma recomendação do SENAI para o WorldSkills, competição internacional de educação profissional.',
      text: [
        'A recomendação foi feita pelo SENAI com base no desempenho e na dedicação ao longo do curso técnico.',
        'O WorldSkills acontece a cada dois anos e reúne estudantes de diversos países em provas práticas de habilidade técnica. A recomendação é uma indicação institucional do SENAI.',
        'Com os colegas recomendados, participei de CTFs de treinamento — desafios de segurança no formato captura de bandeira. Também concluí cursos da Cisco Networking Academy: Introdução à Cibersegurança, Segurança de Endpoint e Defesa de Rede.',
        'Para mim, a recomendação foi um reconhecimento do trabalho ao longo do curso e um estímulo para continuar estudando desenvolvimento e segurança.'
      ],
      meta: [
        { label: 'Tipo', value: 'Recomendação' },
        { label: 'Instituição', value: 'SENAI' },
        { label: 'Curso', value: 'Técnico em Desenvolvimento de Sistemas' },
        { label: 'Grupo', value: 'Alunos recomendados pelo SENAI' },
        { label: 'Destaques', value: 'CTFs de treinamento e cursos da Cisco Networking Academy' }
      ],
      photos: []
    },
    jedi: {
      kicker: 'Experiência — 02',
      name: 'JEDI',
      title: 'JEDI',
      role: 'Participação — SENAI/FIESC · Join.Valle',
      lead: 'Participei do JEDI — Jornada de Empreendedorismo, Desenvolvimento e Inovação, programa do Join.Valle realizado em Joinville, por meio do SENAI/FIESC.',
      text: [
        'No JEDI, liderei a equipe de programação do AutoVox, um protótipo para oficinas mecânicas.',
        'Ao longo da jornada, participamos de mentorias com profissionais de mercado.',
        'Foi minha primeira experiência de pitch: apresentei o projeto ao final e pratiquei comunicação técnica e defesa de ideias diante de uma plateia.'
      ],
      meta: [
        { label: 'Tipo', value: 'Participação pelo SENAI/FIESC' },
        { label: 'Atuação', value: 'Líder da equipe de programação · Apresentador do pitch' },
        { label: 'Equipe', value: 'AutoVox' },
        { label: 'Projeto', value: 'AutoVox — protótipo para oficinas mecânicas' },
        { label: 'Programa', value: 'Jornada de Empreendedorismo, Desenvolvimento e Inovação' },
        { label: 'Organização', value: 'Join.Valle' },
        { label: 'Local', value: 'Joinville · SC' }
      ],
      photos: [
        { src: 'assets/images/GAB_0696.webp', width: 1280, height: 1920, alt: 'Arthur falando ao microfone no palco do JEDI' },
        { src: 'assets/images/GAB_0723.webp', width: 1280, height: 1920, alt: 'Arthur apresentando ao lado do painel do JEDI' },
        { src: 'assets/images/GAB_0757.webp', width: 1920, height: 1280, alt: 'Plateia acompanhando as apresentações do JEDI' }
      ]
    }
  };

  let overlayCurrent = null;
  let overlayLastFocus = null;
  let overlayReturn = null;
  let overlayRestoreFocus = true;
  let overlayTransitionTimer = null;
  let projectsLastFocus = null;
  let experiencesLastFocus = null;
  let caseDocumentTitle = '';
  let experienceDocumentTitle = '';

  /* ------------------------------------------------------------------ */
  /* Scroll / perspectiva                                                */
  /* ------------------------------------------------------------------ */

  let isDesktop = desktopQuery.matches;
  let currentScroll = 0;
  let targetScroll = 0;
  let rafId = null;
  let resizeTimer = null;

  function layoutStage() {
    isDesktop = desktopQuery.matches;

    if (!stage || !stageContainer || !stagePerspective) return;

    if (!isDesktop) {
      stageContainer.style.height = '';
      stage.style.transform = '';
      currentScroll = 0;
      targetScroll = 0;
      return;
    }

    const stageHeight = Math.max(stage.scrollHeight, window.innerHeight);
    stageContainer.style.height = `${stageHeight}px`;

    const maxScroll = Math.max(0, stageHeight - window.innerHeight);
    if (stagePerspective.scrollTop > maxScroll) {
      stagePerspective.scrollTop = maxScroll;
    }

    currentScroll = stagePerspective.scrollTop;
    targetScroll = currentScroll;

    if (!body.classList.contains('intro')) {
      stage.style.transform = `translate3d(0, ${-currentScroll}px, 0)`;
    }
  }

  function tick() {
    if (stage && isDesktop && !body.classList.contains('intro')) {
      if (reducedMotion.matches) {
        currentScroll = targetScroll;
      } else {
        currentScroll += (targetScroll - currentScroll) * 0.12;
        if (Math.abs(targetScroll - currentScroll) < 0.25) {
          currentScroll = targetScroll;
        }
      }

      stage.style.transform = `translate3d(0, ${-currentScroll}px, 0)`;
    }

    rafId = window.requestAnimationFrame(tick);
  }

  if (stagePerspective) {
    stagePerspective.addEventListener('scroll', () => {
      targetScroll = stagePerspective.scrollTop;

      if (reducedMotion.matches && isDesktop && stage) {
        currentScroll = targetScroll;
        stage.style.transform = `translate3d(0, ${-currentScroll}px, 0)`;
      }
    }, { passive: true });
  }

  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      layoutStage();

      if (!desktopQuery.matches) {
        body.classList.remove('uiHover');
      }
    }, 120);
  });

  desktopQuery.addEventListener('change', () => {
    layoutStage();
    if (desktopQuery.matches) {
      closeMobileNav();
    }
  });

  /* ------------------------------------------------------------------ */
  /* UI / navegação                                                      */
  /* ------------------------------------------------------------------ */

  if (ui && hoverQuery.matches) {
    ui.addEventListener('mouseenter', () => {
      body.classList.add('uiHover');
    });

    ui.addEventListener('mouseleave', () => {
      body.classList.remove('uiHover');
    });
  }

  function setMobileNavBackground(isInert) {
    [stagePerspective, homeTagline].forEach((element) => {
      if (!element) return;

      if (isInert) {
        element.setAttribute('inert', '');
        element.setAttribute('aria-hidden', 'true');
      } else {
        element.removeAttribute('inert');
        element.removeAttribute('aria-hidden');
      }
    });
  }

  function closeMobileNav({ restoreFocus = false } = {}) {
    if (!mobileNav) return;

    const wasOpen = body.classList.contains('mobileNavOpen');
    body.classList.remove('mobileNavOpen');
    mobileNav.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-label', 'Abrir menu');
    setMobileNavBackground(false);

    if (wasOpen && restoreFocus) {
      mobileNav.focus({ preventScroll: true });
    }
  }

  if (mobileNav) {
    mobileNav.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = body.classList.toggle('mobileNavOpen');
      mobileNav.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      mobileNav.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
      body.classList.remove('uiHover');
      setMobileNavBackground(isOpen);
    });
  }

  if (ui) {
    ui.querySelectorAll('a[href], button').forEach((item) => {
      if (item === mobileNav || item.closest('.color-mode')) return;
      item.addEventListener('click', () => {
        closeMobileNav({ restoreFocus: true });
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Overlays                                                            */
  /* ------------------------------------------------------------------ */

  function isFocusableVisible(element) {
    if (element.closest('[inert]')) return false;
    if (element.hidden) return false;

    const style = window.getComputedStyle(element);
    if (style.visibility === 'hidden' || style.display === 'none') return false;

    /* getClientRects também enxerga elementos position: fixed (como o botão voltar). */
    return element.getClientRects().length > 0;
  }

  function focusableElements(container) {
    return Array.from(
      container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(isFocusableVisible);
  }

  /* Painéis que ficam atrás de cada diálogo de detalhe. */
  const overlayBackgrounds = new Map();
  if (caseOverlay && projectsOverlay) overlayBackgrounds.set(caseOverlay, projectsOverlay);
  if (experienceDetailOverlay && experiencesOverlay) overlayBackgrounds.set(experienceDetailOverlay, experiencesOverlay);

  function setOverlayBackground(overlay, isInert) {
    const background = overlayBackgrounds.get(overlay);
    if (!background) return;

    if (isInert) {
      background.setAttribute('inert', '');
      background.setAttribute('aria-hidden', 'true');
    } else {
      background.removeAttribute('inert');
      background.removeAttribute('aria-hidden');
    }
  }

  function overlayStateClass(overlay) {
    if (overlay === aboutOverlay) return 'aboutShow';
    if (overlay === skillsOverlay) return 'skillsShow';
    if (overlay === experiencesOverlay || overlay === experienceDetailOverlay) return 'experiencesShow';
    if (overlay === projectsOverlay) return 'projectsShow';
    return 'caseShow';
  }

  function openOverlay(overlay, { focus = true, trigger = null, restoreFocus = true } = {}) {
    if (!overlay || overlayCurrent === overlay) return;

    const previous = overlayCurrent;

    if (previous) {
      if (previous === projectsOverlay) {
        projectsLastFocus = overlayLastFocus;
      }

      if (previous === experiencesOverlay) {
        experiencesLastFocus = overlayLastFocus;
      }

      closeOverlay({ restoreFocus: false });
    }

    overlayCurrent = overlay;
    overlayRestoreFocus = restoreFocus;
    overlayReturn = previous === projectsOverlay && overlay === caseOverlay
      ? projectsOverlay
      : previous === experiencesOverlay && overlay === experienceDetailOverlay
        ? experiencesOverlay
        : null;
    overlayLastFocus = overlay === projectsOverlay && projectsLastFocus
      ? projectsLastFocus
      : overlay === experiencesOverlay && experiencesLastFocus
        ? experiencesLastFocus
        : trigger || document.activeElement;

    closeMobileNav();
    body.classList.remove('uiHover');

    overlay.classList.add('is-open');
    overlay.removeAttribute('inert');
    overlay.setAttribute('aria-hidden', 'false');
    setOverlayBackground(overlay, true);
    body.classList.add('overlayOpen');
    body.classList.add(overlayStateClass(overlay));

    const scroller = overlay.querySelector('.overlay-scroll');
    if (scroller) scroller.scrollTop = 0;

    if (overlay === aboutOverlay) {
      document.title = 'Sobre — Arthur I. Stelzner';
    } else if (overlay === skillsOverlay) {
      document.title = 'Habilidades — Arthur I. Stelzner';
    } else if (overlay === experiencesOverlay) {
      document.title = 'Experiências — Arthur I. Stelzner';
    } else if (overlay === experienceDetailOverlay) {
      document.title = experienceDocumentTitle || 'Experiências — Arthur I. Stelzner';
    } else if (overlay === projectsOverlay) {
      document.title = 'Projetos — Arthur I. Stelzner';
    } else if (caseDocumentTitle) {
      document.title = caseDocumentTitle;
    }

    if (focus) {
      focusOverlayClose(overlay);
    }
  }

  function closeOverlay({ restoreFocus = true, forceFocus = false } = {}) {
    if (!overlayCurrent) return;

    const overlay = overlayCurrent;
    const returnTo = overlayReturn;
    const focusTarget = overlayLastFocus;
    const shouldRestoreFocus = restoreFocus && (overlayRestoreFocus || forceFocus);

    /* Tira o foco do diálogo antes de ocultá-lo (evita aria-hidden em ancestral focado). */
    const active = document.activeElement;
    if (active && overlay.contains(active) && typeof active.blur === 'function') {
      active.blur();
    }

    setOverlayBackground(overlay, false);
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('inert', '');

    /* Devolve o botão clicado à inclinação de repouso. */
    clearSelectedRows();

    body.classList.remove('aboutShow', 'skillsShow', 'experiencesShow', 'projectsShow', 'caseShow', 'overlayOpen');

    /* Em página separada o painel principal é a própria página: devolve o
       estado que mantém o cabeçalho e o logo escondidos corretamente. */
    if (pageStateClass) {
      body.classList.add(pageStateClass);
    }

    overlayCurrent = null;
    overlayReturn = null;
    document.title = originalTitle;

    if (returnTo) {
      openOverlay(returnTo, { focus: false, restoreFocus: overlayRestoreFocus });

      if (shouldRestoreFocus && focusTarget && typeof focusTarget.focus === 'function') {
        window.setTimeout(() => {
          focusTarget.focus({ preventScroll: true });
        }, 60);
      }

      return;
    }

    if (shouldRestoreFocus && focusTarget && typeof focusTarget.focus === 'function') {
      window.setTimeout(() => {
        if (focusTarget && typeof focusTarget.focus === 'function') {
          focusTarget.focus({ preventScroll: true });
        }
      }, 80);
    } else {
      // clique com o mouse: não devolve o foco, senão o item fica com o visual de hover/seleção
      const active = document.activeElement;
      if (active && typeof active.blur === 'function') {
        active.blur();
      }
    }

    overlayLastFocus = null;
  }

  /* Os links 3D são transformados: o ponteiro acerta o <li>, não o <a>.
     A delegação garante o clique físico sem disparar o link duas vezes. */
  let clickedWithPointer = false;

  if (projectsList) {
    projectsList.addEventListener('click', (event) => {
      const row = event.target.closest('.projectsLi');
      if (!row) return;

      const link = row.querySelector('a');
      if (!link || event.target.closest('a') === link) return;

      event.preventDefault();
      clickedWithPointer = event.detail !== 0;
      link.click();
      clickedWithPointer = false;
    });
  }

  /* Só devolve o foco ao item quando a abertura veio do teclado:
     no mouse isso deixaria o link com o visual de hover/seleção. */
  function openedByKeyboard(event) {
    return event.detail === 0 && !clickedWithPointer;
  }

  /* ------------------------------------------------------------------ */
  /* Navegação entre páginas                                             */
  /* ------------------------------------------------------------------ */

  /* O item clicado gira até ficar de frente (como acontecia ao abrir os
     painéis) e só então a cortina cobre a tela e a próxima página entra. */
  let pageLeaving = false;

  /* Ritmo da saída: precisa casar com a transição de `.projectsLi.isSelected`
     (.6s) e com o fade da cortina (.6s). */
  const LEAVE_TURN_MS = 420;
  const LEAVE_FADE_MS = 560;

  document.querySelectorAll('.projects a[href]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (pageLeaving) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

      const href = link.getAttribute('href');
      if (!href || href.charAt(0) === '#') return;

      event.preventDefault();
      pageLeaving = true;

      if (reducedMotion.matches) {
        window.location.href = href;
        return;
      }

      const row = link.closest('.projectsLi');

      if (row) {
        row.classList.add('isSelected');

        window.setTimeout(() => {
          body.classList.add('loading');

          window.setTimeout(() => {
            window.location.href = href;
          }, LEAVE_FADE_MS);
        }, LEAVE_TURN_MS);

        return;
      }

      /* Links fora da lista 3D mantêm o fade direto pela cortina. */
      body.classList.add('loading', 'outro');

      window.setTimeout(() => {
        window.location.href = href;
      }, 700);
    });
  });

  document.querySelectorAll('[data-close-overlay]').forEach((button) => {
    button.addEventListener('click', (event) => {
      closeOverlay({ forceFocus: event.detail === 0 });
    });
  });

  document.querySelectorAll('[data-close-overlays]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();

      if (overlayCurrent) {
        closeOverlay();
      }

      closeMobileNav();

      if (stagePerspective && desktopQuery.matches) {
        stagePerspective.scrollTo({
          top: 0,
          behavior: reducedMotion.matches ? 'auto' : 'smooth'
        });
      } else {
        window.scrollTo({
          top: 0,
          behavior: reducedMotion.matches ? 'auto' : 'smooth'
        });
      }
    });
  });

  [aboutOverlay, skillsOverlay, experiencesOverlay, experienceDetailOverlay, projectsOverlay, caseOverlay].filter(Boolean).forEach((overlay) => {
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay || event.target.classList.contains('overlay-scroll')) {
        closeOverlay();
      }
    });

    overlay.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;

      const focusable = focusableElements(overlay);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab' && mobileNav && ui && body.classList.contains('mobileNavOpen')) {
      const focusable = focusableElements(ui);
      if (focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (!ui.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    if (event.key !== 'Escape') return;

    if (overlayCurrent) {
      closeOverlay({ forceFocus: true });
    } else if (mobileNav && body.classList.contains('mobileNavOpen')) {
      closeMobileNav();
      mobileNav.focus({ preventScroll: true });
    }
  });

  /* ------------------------------------------------------------------ */
  /* Detalhes dos projetos                                               */
  /* ------------------------------------------------------------------ */

  function fillCaseStudy(project) {
    const plainTitle = project.name || project.title.replace('<br>', ' ');

    caseKicker.textContent = project.kicker;
    caseTitle.innerHTML = project.title;
    caseDescription.textContent = project.description;
    caseStatus.textContent = project.status;
    caseYear.textContent = project.year;
    caseType.textContent = project.type;
    caseStack.textContent = project.stack;

    /* Projetos privados levam para um e-mail de contato em vez de um repositório inexistente. */
    caseLink.href = project.href;
    if (caseLinkLabel) caseLinkLabel.textContent = project.linkLabel || 'Ver no GitHub';
    if (project.private) {
      caseLink.removeAttribute('target');
      caseLink.removeAttribute('rel');
    } else {
      caseLink.setAttribute('target', '_blank');
      caseLink.setAttribute('rel', 'noopener');
    }
    if (caseLinkHint) caseLinkHint.hidden = Boolean(project.private);

    caseDocumentTitle = `${plainTitle} — Arthur I. Stelzner`;
    document.title = caseDocumentTitle;

    if (casePhotos) {
      casePhotos.textContent = '';
      const photos = project.photos || [];

      if (photos.length) {
        casePhotos.appendChild(createCarousel(photos, { variant: 'wide', label: `Fotos do projeto ${plainTitle}` }));
        casePhotos.hidden = false;
      } else {
        casePhotos.hidden = true;
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Detalhes da experiência                                             */
  /* ------------------------------------------------------------------ */

  let carouselRefresh = null;
  let carouselRefreshTimer = null;
  let carouselDragMove = null;
  let carouselDragEnd = null;
  let carouselResetTilt = null;
  let carouselId = 0;

  window.addEventListener('resize', () => {
    if (typeof carouselRefresh !== 'function') return;
    window.clearTimeout(carouselRefreshTimer);
    carouselRefreshTimer = window.setTimeout(() => carouselRefresh(), 120);
  });

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches && typeof carouselResetTilt === 'function') {
      carouselResetTilt();
    }
  });

  /* O arrasto é acompanhado na janela para continuar funcionando mesmo
     se o ponteiro sair da imagem. Só o carrossel ativo responde. */
  window.addEventListener('pointermove', (event) => {
    if (typeof carouselDragMove === 'function') carouselDragMove(event);
  });

  window.addEventListener('pointerup', (event) => {
    if (typeof carouselDragEnd === 'function') carouselDragEnd(event);
  });

  window.addEventListener('pointercancel', (event) => {
    if (typeof carouselDragEnd === 'function') carouselDragEnd(event);
  });

  function buildSlide(photo, position, total) {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `Foto ${position + 1} de ${total}`);

    if (photo.src) {
      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.alt || '';
      if (photo.width && photo.height) {
        img.width = photo.width;
        img.height = photo.height;
      }
      img.decoding = 'async';
      img.draggable = false;
      if (position > 0) img.loading = 'lazy';
      slide.appendChild(img);
    } else {
      const empty = document.createElement('div');
      empty.className = 'carousel-empty';

      const placeholder = document.createElement('span');
      placeholder.className = 'experience-photo-placeholder';
      placeholder.textContent = 'Espaço reservado para a foto';

      const hint = document.createElement('span');
      hint.textContent = 'Substitua pela imagem do evento';
      placeholder.appendChild(hint);

      empty.appendChild(placeholder);
      slide.appendChild(empty);
    }

    return slide;
  }

  function createCarousel(photos, options = {}) {
    const total = photos.length;
    const multiple = total > 1;
    const label = options.label || 'Fotos';

    const figure = document.createElement('figure');
    figure.className = 'experience-carousel';
    if (options.variant) figure.classList.add(`experience-carousel--${options.variant}`);

    const viewport = document.createElement('div');
    viewport.className = 'carousel-viewport';

    const track = document.createElement('div');
    track.className = 'carousel-track';

    photos.forEach((photo, position) => {
      track.appendChild(buildSlide(photo, position, total));
    });

    viewport.appendChild(track);
    figure.appendChild(viewport);

    const slides = Array.prototype.slice.call(track.children);

    let index = 0;
    let dots = [];
    let prevButton = null;
    let nextButton = null;
    let status = null;

    function slideWidth() {
      return viewport.clientWidth || 1;
    }

    function setOffset(offset, animate) {
      const moving = animate && !reducedMotion.matches;
      track.style.transition = moving ? 'transform .55s cubic-bezier(.23, 1, .32, 1)' : 'none';
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
    }

    function updateUi() {
      slides.forEach((slide, position) => {
        const isActive = position === index;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      });

      dots.forEach((dot, position) => {
        dot.classList.toggle('is-active', position === index);
        if (position === index) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });

      if (prevButton) prevButton.disabled = index === 0;
      if (nextButton) nextButton.disabled = index === total - 1;
      if (status) status.textContent = `Foto ${index + 1} de ${total}`;
    }

    function goTo(target, animate = true) {
      const activeBefore = document.activeElement;
      index = Math.max(0, Math.min(total - 1, target));
      setOffset(-index * slideWidth(), animate);
      updateUi();

      /* Ao chegar ao fim, a seta é desabilitada; o foco passa para o carrossel em vez de cair no body. */
      if ((activeBefore === prevButton && prevButton && prevButton.disabled) ||
          (activeBefore === nextButton && nextButton && nextButton.disabled)) {
        viewport.focus({ preventScroll: true });
      }
    }

    if (multiple) {
      const helpId = `carousel-help-${++carouselId}`;

      prevButton = document.createElement('button');
      prevButton.type = 'button';
      prevButton.className = 'carousel-nav carousel-nav--prev';
      prevButton.setAttribute('aria-label', 'Foto anterior');
      prevButton.addEventListener('click', () => goTo(index - 1));

      nextButton = document.createElement('button');
      nextButton.type = 'button';
      nextButton.className = 'carousel-nav carousel-nav--next';
      nextButton.setAttribute('aria-label', 'Próxima foto');
      nextButton.addEventListener('click', () => goTo(index + 1));

      viewport.appendChild(prevButton);
      viewport.appendChild(nextButton);

      const bar = document.createElement('div');
      bar.className = 'carousel-bar';

      const dotsWrap = document.createElement('div');
      dotsWrap.className = 'carousel-dots';

      dots = photos.map((photo, position) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', `Ir para a foto ${position + 1}`);
        dot.addEventListener('click', () => goTo(position));
        dotsWrap.appendChild(dot);
        return dot;
      });

      bar.appendChild(dotsWrap);
      figure.appendChild(bar);

      const help = document.createElement('span');
      help.className = 'sr-only';
      help.id = helpId;
      help.textContent = 'Use as setas esquerda e direita para navegar entre as fotos.';
      figure.appendChild(help);

      status = document.createElement('span');
      status.className = 'sr-only';
      status.setAttribute('role', 'status');
      figure.appendChild(status);

      viewport.tabIndex = 0;
      viewport.setAttribute('role', 'region');
      viewport.setAttribute('aria-roledescription', 'carrossel');
      viewport.setAttribute('aria-label', label);
      viewport.setAttribute('aria-describedby', helpId);
      viewport.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          goTo(index - 1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          goTo(index + 1);
        }
      });
    }

    /* Arrastar: o trilho acompanha o ponteiro e encaixa ao soltar.
       As laterais (setas) seguem clicáveis porque só suprimimos o clique
       quando houve arrasto de verdade. */
    let drag = null;
    let suppressClick = false;

    viewport.addEventListener('pointerdown', (event) => {
      if (!multiple) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      suppressClick = false;
      drag = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        dragX: 0,
        axis: null,
        moved: false
      };

      track.style.transition = 'none';
      viewport.classList.add('is-dragging');
    });

    function onPointerMove(event) {
      if (!viewport.isConnected) return;
      if (!drag || event.pointerId !== drag.pointerId) return;

      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;

      if (!drag.axis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        drag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';

        if (drag.axis === 'x') {
          try {
            viewport.setPointerCapture(event.pointerId);
          } catch (error) {
            /* alguns navegadores não permitem captura: os listeners da janela seguem cobrindo */
          }
        }
      }

      if (drag.axis !== 'x') return;

      const base = -index * slideWidth();
      const beyond = (index === 0 && dx > 0) || (index === total - 1 && dx < 0);

      drag.moved = true;
      drag.dragX = dx;
      setOffset(base + (beyond ? dx * 0.3 : dx), false);
    }

    function onPointerUp(event) {
      if (!viewport.isConnected) return;
      if (!drag || event.pointerId !== drag.pointerId) return;

      const moved = drag.moved;
      const distance = drag.dragX;

      drag = null;
      viewport.classList.remove('is-dragging');

      if (!moved) return;

      suppressClick = true;

      const threshold = Math.min(slideWidth() * 0.2, 90);

      if (distance <= -threshold) goTo(index + 1);
      else if (distance >= threshold) goTo(index - 1);
      else goTo(index);
    }

    carouselDragMove = onPointerMove;
    carouselDragEnd = onPointerUp;

    /* Inclinação 3D: segue o mouse no desktop e o dedo no celular. */
    const TILT_MAX_X = 10;
    const TILT_MAX_Y = 16;
    const TILT_TOUCH_THRESHOLD = 8;

    let tiltPointer = null;
    let tiltStartX = 0;
    let tiltStartY = 0;
    let tiltActive = false;

    function tiltFromEvent(event) {
      const rect = viewport.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));

      viewport.style.setProperty('--photo-tilt-y', `${(nx * TILT_MAX_Y).toFixed(2)}deg`);
      viewport.style.setProperty('--photo-tilt-x', `${(-ny * TILT_MAX_X).toFixed(2)}deg`);
      viewport.classList.add('is-tilting');
    }

    function resetTilt() {
      tiltPointer = null;
      tiltActive = false;
      viewport.classList.remove('is-tilting');
      viewport.style.setProperty('--photo-tilt-y', '0deg');
      viewport.style.setProperty('--photo-tilt-x', '0deg');
    }

    carouselResetTilt = resetTilt;

    viewport.addEventListener('pointerdown', (event) => {
      if (reducedMotion.matches) return;
      if (event.pointerType === 'mouse') return;

      tiltPointer = event.pointerId;
      tiltStartX = event.clientX;
      tiltStartY = event.clientY;
      tiltActive = false;
    });

    viewport.addEventListener('pointermove', (event) => {
      if (reducedMotion.matches) return;

      if (event.pointerType === 'mouse') {
        tiltFromEvent(event);
        return;
      }

      if (event.pointerId !== tiltPointer) return;

      if (!tiltActive) {
        const dx = Math.abs(event.clientX - tiltStartX);
        const dy = Math.abs(event.clientY - tiltStartY);

        if (dx < TILT_TOUCH_THRESHOLD && dy < TILT_TOUCH_THRESHOLD) return;

        tiltActive = true;
      }

      tiltFromEvent(event);
    });

    viewport.addEventListener('pointerup', (event) => {
      if (event.pointerType === 'mouse') {
        /* Se o arrasto capturou o ponteiro, o pointerleave não chega: zera a inclinação aqui. */
        if (viewport.hasPointerCapture && viewport.hasPointerCapture(event.pointerId)) resetTilt();
        return;
      }
      if (event.pointerId !== tiltPointer) return;
      resetTilt();
    });

    viewport.addEventListener('pointercancel', (event) => {
      if (event.pointerType === 'mouse') {
        if (viewport.hasPointerCapture && viewport.hasPointerCapture(event.pointerId)) resetTilt();
        return;
      }
      if (event.pointerId !== tiltPointer) return;
      resetTilt();
    });

    viewport.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      resetTilt();
    });

    /* Depois de arrastar, o clique que vem logo em seguida não deve
       disparar a seta (mas o clique por teclado passa normalmente). */
    viewport.addEventListener('click', (event) => {
      if (!suppressClick) return;

      suppressClick = false;

      if (event.detail === 0) return;

      event.stopPropagation();
      event.preventDefault();
    }, true);

    carouselRefresh = () => {
      if (!viewport.isConnected) return;
      setOffset(-index * slideWidth(), false);
    };

    updateUi();

    return figure;
  }

  function fillExperienceDetail(experience) {
    const plainTitle = experience.name || experience.title.replace('<br>', ' ');

    experienceKicker.textContent = experience.kicker;
    experienceTitle.innerHTML = experience.title;
    experienceRole.textContent = experience.role;
    experienceLead.textContent = experience.lead;

    experienceText.textContent = '';
    experience.text.forEach((paragraph) => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      experienceText.appendChild(p);
    });

    experienceMeta.textContent = '';
    experience.meta.forEach((item) => {
      const row = document.createElement('div');
      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = item.label;
      const value = document.createElement('span');
      value.textContent = item.value;
      row.appendChild(label);
      row.appendChild(value);
      experienceMeta.appendChild(row);
    });

    experiencePhotos.textContent = '';
    const photos = experience.photos || [];

    if (photos.length) {
      experiencePhotos.appendChild(createCarousel(photos, { label: `Fotos — ${plainTitle}` }));
      experiencePhotos.hidden = false;
    } else {
      experiencePhotos.hidden = true;
    }

    experienceDocumentTitle = `${plainTitle} — Arthur I. Stelzner`;
    document.title = experienceDocumentTitle;
  }

  function clearSelectedRows() {
    if (!projectsList) return;

    projectsList.querySelectorAll('.projectsLi.isSelected').forEach((row) => {
      row.classList.remove('isSelected');
    });
  }

  function focusOverlayClose(overlay) {
    const closeButton = overlay.querySelector('.btn-back');
    if (closeButton) closeButton.focus({ preventScroll: true });
  }

  function openOverlayWithTransition(overlay, trigger = null, restoreFocus = true) {
    if (reducedMotion.matches) {
      openOverlay(overlay, { trigger, restoreFocus });
      return;
    }

    clearSelectedRows();
    window.clearTimeout(overlayTransitionTimer);

    const selectedRow = trigger && trigger.closest ? trigger.closest('.projectsLi') : null;

    /* Links 3D: o botão clicado gira suavemente até ficar reto e só então o
       painel abre por cima. Assim ele anima até a posição final em vez de
       "pular" para ela, e a cortina não esconde o movimento. */
    if (selectedRow) {
      selectedRow.classList.add('isSelected');

      overlayTransitionTimer = window.setTimeout(() => {
        openOverlay(overlay, { focus: false, trigger, restoreFocus });
        window.setTimeout(() => focusOverlayClose(overlay), 500);
      }, 700);

      return;
    }

    /* Demais gatilhos (cards de projeto) mantêm o fade pela cortina. */
    body.classList.add('loading', 'outro');

    overlayTransitionTimer = window.setTimeout(() => {
      openOverlay(overlay, { focus: false, trigger, restoreFocus });
      body.classList.remove('outro');
      body.classList.remove('loading');

      window.setTimeout(() => focusOverlayClose(overlay), 500);
    }, 700);
  }

  document.querySelectorAll('.project-card[data-project]').forEach((card) => {
    card.addEventListener('click', (event) => {
      /* Ctrl/Cmd/clique do meio abre o GitHub direto, como qualquer link. */
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

      const project = projects[card.dataset.project];
      if (!project) return;

      event.preventDefault();

      fillCaseStudy(project);
      openOverlayWithTransition(caseOverlay, card, openedByKeyboard(event));
    });
  });

  document.querySelectorAll('.experience-more[data-experience]').forEach((button) => {
    button.addEventListener('click', (event) => {
      const experience = experiences[button.dataset.experience];
      if (!experience) return;

      event.preventDefault();

      fillExperienceDetail(experience);
      openOverlayWithTransition(experienceDetailOverlay, button, openedByKeyboard(event));
    });
  });

  /* ------------------------------------------------------------------ */
  /* Temas                                                               */
  /* ------------------------------------------------------------------ */

  const themes = ['night-mode', 'light-mode'];
  const themeRoot = document.documentElement;
  const themeStorageKey = 'theme';
  const themeColors = {
    'night-mode': '#000000',
    'light-mode': '#f2f2f2'
  };

  function saveTheme(theme) {
    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
      /* modo privado ou armazenamento bloqueado: segue só com a classe aplicada */
    }
  }

  function setTheme(theme, { persist = true } = {}) {
    themes.forEach((item) => themeRoot.classList.remove(item));
    themeRoot.classList.add(theme);

    if (persist) saveTheme(theme);

    if (colorMode) {
      const isLight = theme === 'light-mode';
      const label = isLight ? 'Mudar para o tema escuro' : 'Mudar para o tema claro';

      colorMode.dataset.mode = theme.replace('-mode', '');
      colorMode.setAttribute('aria-label', label);
      colorMode.setAttribute('title', label);
    }

    if (themeMeta) {
      themeMeta.setAttribute('content', themeColors[theme]);
    }
  }

  if (colorMode) {
    /* A leitura do tema salvo não deve gravar nada: só o clique do usuário persiste. */
    setTheme(themes.find((theme) => themeRoot.classList.contains(theme)) || 'night-mode', { persist: false });

    colorMode.addEventListener('click', () => {
      const nextTheme = themeRoot.classList.contains('night-mode') ? 'light-mode' : 'night-mode';
      setTheme(nextTheme);

      if (themeStatus) {
        themeStatus.textContent = nextTheme === 'light-mode' ? 'Tema claro ativado.' : 'Tema escuro ativado.';
      }
    });
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== themeStorageKey) return;
    if (themes.includes(event.newValue)) {
      setTheme(event.newValue, { persist: false });
    }
  });

  /* ------------------------------------------------------------------ */
  /* Entrada                                                             */
  /* ------------------------------------------------------------------ */

  /* Duração da entrada — precisa casar com as animações de `body.intro`. */
  const INTRO_MS = 1200;

  let booted = false;

  function boot() {
    if (booted) return;
    booted = true;

    /* A entrada começa agora, e não no carregamento do HTML: assim ela é
       vista de verdade (em vez de rodar escondida atrás da cortina). As
       fontes são locais e chegam durante a animação. */
    if (stage && !reducedMotion.matches) {
      body.classList.add('intro');
    }

    layoutStage();

    if (stage) tick();

    /* Solta a cortina no quadro seguinte: o conteúdo aparece já em movimento. */
    window.requestAnimationFrame(() => {
      body.classList.remove('loading');
    });

    /* Assim que a entrada termina, libera a interação. */
    window.setTimeout(() => {
      body.classList.remove('intro');

      if (stagePerspective) {
        targetScroll = stagePerspective.scrollTop;
        currentScroll = targetScroll;
      }

      layoutStage();
    }, reducedMotion.matches ? 0 : INTRO_MS);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      layoutStage();
    });
  }

  /* Ao voltar pelo histórico (bfcache), a página pode reaparecer no estado de
     saída: limpa as classes e reenquadra o palco 3D. */
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;

    pageLeaving = false;
    body.classList.remove('loading', 'outro', 'mobileNavOpen', 'intro');
    clearSelectedRows();
    layoutStage();
  });

  window.addEventListener('beforeunload', () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.clearTimeout(overlayTransitionTimer);
  });
})();
