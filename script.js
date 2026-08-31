
/* ==================================================================
   JOTA F INSTALAÃ‡Ã•ES INDUSTRIAIS â€” SCRIPTS
   ------------------------------------------------------------------
   1. Menu hambÃºrguer (mobile)
   2. Rolagem suave + fechamento do menu ao clicar em um link
   3. Header: sombra ao rolar a pÃ¡gina
   4. Carrossel de clientes (duplicaÃ§Ã£o da lista para loop contÃ­nuo)
   5. FormulÃ¡rio de contato (validaÃ§Ã£o + simulaÃ§Ã£o de envio)
   ================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------------
     1 & 2. MENU MOBILE + ROLAGEM SUAVE
  ---------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  const closeMenu = () => {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu de navegaÃ§Ã£o');
  };

  const openMenu = () => {
    navMenu.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Fechar menu de navegaÃ§Ã£o');
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('is-open');
      isOpen ? closeMenu() : openMenu();
    });
  }

  // Rolagem suave para todos os links internos (Ã¢ncoras) + fecha o menu mobile
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      const targetEl = document.querySelector(targetId);

      if (targetEl) {
        event.preventDefault();
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight + 1;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }

      closeMenu();
    });
  });

  // Fecha o menu mobile ao pressionar ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });


  /* ----------------------------------------------------------------
     3. HEADER â€” sombra sutil ao rolar
  ---------------------------------------------------------------- */
  const header = document.querySelector('.header');
  const onScroll = () => {
    if (window.scrollY > 12) {
      header.style.boxShadow = '0 6px 18px -12px rgba(10, 42, 66, 0.35)';
    } else {
      header.style.boxShadow = 'none';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* ----------------------------------------------------------------
     4. CARROSSEL DE CLIENTES â€” duplica os itens para criar um loop
        visualmente contÃ­nuo (a animaÃ§Ã£o CSS translada -50%)
  ---------------------------------------------------------------- */
  const marqueeTrack = document.getElementById('marqueeTrack');
  if (marqueeTrack) {
    const originalItems = Array.from(marqueeTrack.children);
    originalItems.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      marqueeTrack.appendChild(clone);
    });
  }


  /* ----------------------------------------------------------------
     Ano atual no rodapÃ© (copyright)
  ---------------------------------------------------------------- */
  const anoAtual = document.getElementById('anoAtual');
  if (anoAtual) anoAtual.textContent = new Date().getFullYear();

});

  
