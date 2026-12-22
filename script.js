document.addEventListener('DOMContentLoaded', () => {
  // Мобильное меню
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (toggle && nav) {
    toggle.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();

      const isOpen = nav.classList.toggle('open');

      toggle.textContent = isOpen ? '×' : '☰';
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute(
        'aria-label',
        isOpen ? 'Закрыть меню' : 'Открыть меню'
      );
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.textContent = '☰';
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Карусель парфюмерии
  const track = document.getElementById('carouselTrack');

  if (track) {
    const cards = [...track.children];
    const count = document.getElementById('slideCount');
    const next = document.getElementById('next');
    const prev = document.getElementById('prev');
    let index = 0;

    function visible() {
      return window.innerWidth <= 600 ? 1 :
             window.innerWidth <= 850 ? 2 : 3;
    }

    function update() {
      if (!cards.length) return;

      const max = Math.max(0, cards.length - visible());
      index = Math.min(index, max);

      const gap = 20;
      const width = cards[0].getBoundingClientRect().width + gap;

      track.style.transform = `translateX(${-index * width}px)`;

      if (count) {
        count.textContent =
          `${String(index + 1).padStart(2, '0')} — ${String(cards.length).padStart(2, '0')}`;
      }
    }

    if (next) next.addEventListener('click', () => {
      index = index >= cards.length - visible() ? 0 : index + 1;
      update();
    });

    if (prev) prev.addEventListener('click', () => {
      index = index <= 0
        ? Math.max(0, cards.length - visible())
        : index - 1;
      update();
    });

    window.addEventListener('resize', update);
    update();
  }
});
