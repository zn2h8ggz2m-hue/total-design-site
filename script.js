/* TOTAL — интерактив сайта: меню, портфолио, кейсы, квиз, появление секций */

const PROJECTS = [
  {
    title: 'Экстерьер ресторана',
    category: 'commercial',
    description: 'Фасад, входная группа и вечерняя подсветка ресторана в национальном стиле.',
    task: 'Обновить фасад так, чтобы ресторан легко узнавался с улицы, а гости возвращались за атмосферой.',
    solution: 'Собрали образ из тёплой штукатурки, дерева и латунных акцентов. Продумали вывеску, входную группу и сценарии освещения — фасад выразительно работает и днём, и вечером.',
    scope: ['Концепция фасада', 'Входная группа', 'Вывеска', '3D-визуализация'],
    cover: 'assets/images/restaurant-1.jpg',
    gallery: [
      'assets/images/restaurant-1.jpg',
      'assets/images/restaurant-2.jpg',
    ],
  },
  {
    title: 'Стоматология №1',
    category: 'commercial',
    description: 'Интерьер клиники: ресепшн, зона ожидания и кабинеты в спокойной светлой палитре.',
    task: 'Уйти от холодного «больничного» образа клиники и создать пространство, в котором пациенты чувствуют себя спокойно.',
    solution: 'Сделали ставку на мягкий свет, природные материалы и понятную навигацию. Зона ожидания больше похожа на гостиную, а кабинеты оформлены в едином стиле.',
    scope: ['Планировка', 'Зона ресепшн', 'Кабинеты', '3D-визуализация'],
    cover: 'assets/images/clinic-1-1.jpg',
    gallery: [
      'assets/images/clinic-1-1.jpg',
      'assets/images/clinic-1-2.jpg',
      'assets/images/clinic-1-3.jpg',
    ],
  },
  {
    title: 'Стоматология №2',
    category: 'commercial',
    description: 'Второй филиал сети в узнаваемом стиле клиники, адаптированный под новое помещение.',
    task: 'Открыть второй филиал в новом помещении, сохранив узнаваемость сети и уложившись в сжатые сроки.',
    solution: 'Перенесли фирменные цвета, свет и материалы в другую планировку: обновили ресепшн, зону ожидания и кабинеты, сохранив целостный образ сети.',
    scope: ['Адаптация планировки', 'Дизайн-проект', 'Подбор материалов', 'Авторский надзор'],
    cover: 'assets/images/clinic-2-1.jpg',
    gallery: [
      'assets/images/clinic-2-1.jpg',
      'assets/images/clinic-2-2.jpg',
    ],
  },
  {
    title: 'Жилой интерьер',
    category: 'interiors',
    description: 'Квартира для семьи: спокойная палитра, продуманное хранение и много света.',
    task: 'Организовать комфортное пространство для семьи из четырёх человек — без визуального шума, с удобным хранением и местом для общих вечеров.',
    solution: 'Объединили кухню-гостиную, спрятали хранение во встроенные системы и добавили тёплые акценты. Каждое решение подчинено ежедневным сценариям семьи.',
    scope: ['Планировочное решение', 'Дизайн-проект', 'Подбор материалов', '3D-визуализация'],
    // Реальных фото пока нет — вместо битой ссылки карточка и модалка рисуют CSS-заглушку
    cover: null,
    gallery: [],
    placeholder: {
      kind: 'interior',
      mark: 'T',
      label: 'Жилой интерьер',
      note: 'Фото проекта скоро появятся',
    },
  },
  {
    title: 'Брендинг',
    category: 'branding',
    description: 'Айдентика для локального бренда: логотип, палитра, графика и готовые носители.',
    task: 'Собрать цельный визуальный образ молодого бренда, который легко узнать среди конкурентов и удобно использовать в онлайне и офлайне.',
    solution: 'Разработали знак, фирменные цвета и типографику, а также набор шаблонов для соцсетей, упаковки и наружных носителей.',
    scope: ['Логотип', 'Фирменный стиль', 'Брендбук', 'Носители'],
    // Реальных фото пока нет — вместо битой ссылки карточка и модалка рисуют CSS-заглушку
    cover: null,
    gallery: [],
    placeholder: {
      kind: 'branding',
      mark: 'T.',
      label: 'Брендинг',
      note: 'Айдентика и носители скоро появятся',
    },
  },
];

(() => {
  'use strict';

  const WA_PHONE = '79640508396';
  const THEME_KEY = 'total-theme';
  const THEME_COLORS = { light: '#6B1D2F', dark: '#120A0D' };
  const CATEGORY_LABELS = {
    commercial: 'Коммерция и экстерьеры',
    interiors: 'Интерьеры',
    branding: 'Брендинг',
  };
  const ANSWER_LABELS = ['Услуга', 'Объект', 'Локация'];
  const DEFAULT_HINT = 'Выберите один вариант, чтобы продолжить';

  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
  const waLink = (text) => `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  // Фокус после отрисовки кадра: к этому моменту visibility у открытой панели уже visible
  const afterPaint = (callback) => requestAnimationFrame(() => requestAnimationFrame(callback));

  /* ---------- Заглушки для проектов без реальных фото ---------- */
  // Пустая строка / null / undefined не попадают в src, поэтому запроса к несуществующему файлу и 404 нет
  const isImageSrc = (value) => typeof value === 'string' && value.trim() !== '';
  const imagesOf = (project) => {
    const gallery = (Array.isArray(project.gallery) ? project.gallery : [])
      .filter(isImageSrc)
      .map((src) => src.trim());
    if (!isImageSrc(project.cover)) return gallery;

    // Обложка всегда первая; если она уже есть в gallery, не дублируем её
    const cover = project.cover.trim();
    return [cover, ...gallery.filter((src) => src !== cover)];
  };
  function projectPlaceholder(project, variant = 'card') {
    const preset = {
      kind: 'interior',
      mark: 'T',
      note: 'Фото проекта скоро появятся',
      ...(project.placeholder || {}),
    };
    const kind = preset.kind === 'branding' ? 'branding' : 'interior';
    const note = preset.note || 'Фото проекта скоро появятся';
    const label = preset.label || project.title || 'TOTAL';
    const mark = preset.mark || 'T';
    const a11y = variant === 'modal'
      ? `role="img" aria-label="${esc(`${project.title}: ${note}`)}"`
      : 'aria-hidden="true"';

    return `
      <div class="project-placeholder project-placeholder--${kind} project-placeholder--${variant}" ${a11y}>
        <span class="project-placeholder__ring" aria-hidden="true"></span>
        <span class="project-placeholder__arch" aria-hidden="true"><span class="project-placeholder__mark">${esc(mark)}</span></span>
        <span class="project-placeholder__text" aria-hidden="true">
          <span class="project-placeholder__label">${esc(label)}</span>
          <span class="project-placeholder__note">${esc(note)}</span>
        </span>
      </div>`;
  }

  /* ---------- 0. Переключатель темы ---------- */
  function initTheme() {
    const root = document.documentElement;
    const toggle = document.getElementById('theme-toggle');
    const meta = document.querySelector('meta[name="theme-color"]');

    const applyTheme = (theme, persist = false) => {
      const isDark = theme === 'dark';

      if (isDark) root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');

      if (persist) {
        try {
          localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
        } catch (error) {}
      }

      if (meta) meta.setAttribute('content', isDark ? THEME_COLORS.dark : THEME_COLORS.light);

      if (toggle) {
        const label = isDark ? 'Включить светлую тему' : 'Включить тёмную тему';
        toggle.setAttribute('aria-label', label);
        toggle.setAttribute('title', label);
        toggle.setAttribute('aria-pressed', String(isDark));
      }
    };

    // До первой отрисовки тему применяет inline-скрипт в <head>, здесь синхронизируем состояние
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

    if (toggle) {
      toggle.addEventListener('click', () => {
        const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme, true);
      });
    }

    // Если тему переключили в соседней вкладке — обновляем и эту
    window.addEventListener('storage', (event) => {
      if (event.key !== THEME_KEY) return;
      applyTheme(event.newValue === 'dark' ? 'dark' : 'light');
    });
  }

  /* ---------- 1. Мобильное меню ---------- */
  function initMenu() {
    const burger = document.querySelector('.burger');
    const menu = document.getElementById('mobile-menu');
    if (!burger || !menu) return;

    const setMenu = (open, restoreFocus = false) => {
      menu.classList.toggle('is-open', open);
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      menu.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('menu-open', open);

      if (open) {
        menu.removeAttribute('inert');
        const firstLink = menu.querySelector('.mobile-menu__list a');
        if (firstLink) {
          afterPaint(() => {
            if (menu.classList.contains('is-open')) firstLink.focus({ preventScroll: true });
          });
        }
      } else {
        menu.setAttribute('inert', '');
        if (restoreFocus) burger.focus({ preventScroll: true });
      }
    };

    burger.addEventListener('click', () => {
      setMenu(!menu.classList.contains('is-open'));
    });

    menu.addEventListener('click', (event) => {
      if (event.target.closest('[data-menu-close]')) {
        setMenu(false, true);
      } else if (event.target.closest('a[href]')) {
        // Закрываем без возврата фокуса, чтобы не мешать переходу по якорю
        setMenu(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false, true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1080 && menu.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ---------- 2. Портфолио и фильтр ---------- */
  function initPortfolio() {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;

    const status = document.getElementById('portfolio-status');
    const filters = [...document.querySelectorAll('[data-filter]')];
    const allCount = document.querySelector('[data-filter="all"] .filter-btn__count');
    if (allCount) allCount.textContent = String(PROJECTS.length);

    grid.innerHTML = PROJECTS.map((project, index) => {
      const cover = isImageSrc(project.cover) ? project.cover.trim() : '';
      const media = cover
        ? `<img src="${esc(cover)}" alt="${esc(project.title)}" loading="lazy" decoding="async" data-fallback-hide>`
        : projectPlaceholder(project, 'card');

      return `
      <article class="project-card" role="button" tabindex="0" data-index="${index}" data-category="${esc(project.category)}" aria-label="Открыть кейс: ${esc(project.title)}">
        <div class="project-card__media">
          ${media}
          <span class="project-card__tag">${esc(CATEGORY_LABELS[project.category] || project.category)}</span>
        </div>
        <div class="project-card__body">
          <h3 class="project-card__title">${esc(project.title)}</h3>
          <p class="project-card__desc">${esc(project.description)}</p>
          <span class="project-card__more">Смотреть кейс <svg class="icon icon--arrow" aria-hidden="true"><use href="#icon-arrow"></use></svg></span>
        </div>
      </article>`;
    }).join('') + '<p class="portfolio-empty" hidden>В этой категории пока нет проектов.</p>';

    const cards = [...grid.querySelectorAll('.project-card')];
    const empty = grid.querySelector('.portfolio-empty');

    const applyFilter = (filter) => {
      let shown = 0;
      cards.forEach((card) => {
        const visible = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !visible);
        if (visible) shown += 1;
      });
      filters.forEach((btn) => {
        const active = btn.dataset.filter === filter;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (empty) empty.hidden = shown > 0;
      if (status) status.textContent = `Показано проектов: ${shown}`;
    };

    filters.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });

    applyFilter('all');
  }

  /* ---------- 3. Модальное окно кейса ---------- */
  function initModal() {
    const modal = document.getElementById('project-modal');
    const grid = document.getElementById('portfolio-grid');
    if (!modal) return;

    const dialog = modal.querySelector('.modal__dialog');
    const stage = document.getElementById('modal-stage');
    const dots = document.getElementById('modal-dots');
    const counter = document.getElementById('modal-counter');
    const prevBtn = document.getElementById('modal-prev');
    const nextBtn = document.getElementById('modal-next');
    const categoryEl = document.getElementById('modal-category');
    const titleEl = document.getElementById('modal-title');
    const shortEl = document.getElementById('modal-short');
    const taskEl = document.getElementById('modal-task');
    const solutionEl = document.getElementById('modal-solution');
    const scopeEl = document.getElementById('modal-scope');
    const ctaEl = document.getElementById('modal-cta');

    let current = -1;
    let photo = 0;
    let trigger = null;

    const isOpen = () => modal.classList.contains('is-open');
    const pad = (n) => String(n).padStart(2, '0');

    function renderPhoto(index) {
      const project = PROJECTS[current];
      if (!project) return;

      const images = imagesOf(project);
      if (!images.length) {
        // У проекта пока нет реальных фото — показываем CSS-заглушку вместо пустого кадра
        photo = 0;
        stage.innerHTML = projectPlaceholder(project, 'modal');
        counter.textContent = '00 / 00';
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        return;
      }

      photo = (index + images.length) % images.length;
      stage.innerHTML = `<img src="${esc(images[photo])}" alt="${esc(project.title)} — фото ${photo + 1} из ${images.length}" data-fallback-hide>`;
      counter.textContent = `${pad(photo + 1)} / ${pad(images.length)}`;

      const multiple = images.length > 1;
      prevBtn.disabled = !multiple;
      nextBtn.disabled = !multiple;

      dots.querySelectorAll('.modal__dot').forEach((dot, i) => {
        const active = i === photo;
        dot.classList.toggle('is-active', active);
        if (active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }

    function openModal(index, fromEl) {
      const project = PROJECTS[index];
      if (!project) return;

      current = index;
      trigger = fromEl || null;

      categoryEl.textContent = CATEGORY_LABELS[project.category] || project.category;
      titleEl.textContent = project.title;
      shortEl.textContent = project.description;
      taskEl.textContent = project.task || '';
      solutionEl.textContent = project.solution || '';
      taskEl.closest('.modal__block').hidden = !project.task;
      solutionEl.closest('.modal__block').hidden = !project.solution;

      const scope = project.scope || [];
      scopeEl.innerHTML = scope.map((item) => `<li>${esc(item)}</li>`).join('');
      scopeEl.hidden = scope.length === 0;

      ctaEl.href = waLink(`Здравствуйте! Меня заинтересовал кейс «${project.title}». Хочу обсудить похожий проект.`);

      const images = imagesOf(project);
      dots.innerHTML = images
        .map((_, i) => `<button type="button" class="modal__dot" data-dot="${i}" aria-label="Фото ${i + 1}"></button>`)
        .join('');

      renderPhoto(0);
      dialog.scrollTop = 0;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');

      afterPaint(() => {
        if (isOpen()) dialog.focus({ preventScroll: true });
      });
    }

    function closeModal() {
      if (!isOpen()) return;

      const backTo = trigger;
      trigger = null;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');

      if (backTo && document.contains(backTo) && backTo.offsetParent !== null) {
        backTo.focus({ preventScroll: true });
      }
    }

    prevBtn.addEventListener('click', () => renderPhoto(photo - 1));
    nextBtn.addEventListener('click', () => renderPhoto(photo + 1));

    dots.addEventListener('click', (event) => {
      const dot = event.target.closest('[data-dot]');
      if (dot) renderPhoto(Number(dot.dataset.dot));
    });

    modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-modal-close]')) closeModal();
    });

    if (grid) {
      grid.addEventListener('click', (event) => {
        const card = event.target.closest('.project-card');
        if (card) openModal(Number(card.dataset.index), card);
      });

      grid.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const card = event.target.closest('.project-card');
        if (!card) return;
        event.preventDefault();
        openModal(Number(card.dataset.index), card);
      });
    }

    document.addEventListener('keydown', (event) => {
      if (!isOpen()) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        renderPhoto(photo - 1);
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        renderPhoto(photo + 1);
        return;
      }
      if (event.key === 'Tab') {
        const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled])')]
          .filter((el) => el.offsetParent !== null);
        if (!focusable.length) {
          event.preventDefault();
          dialog.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- 4. Мини-квиз ---------- */
  function initQuiz() {
    const form = document.getElementById('quiz-form');
    if (!form) return;

    const card = document.getElementById('quiz-card');
    const steps = [...form.querySelectorAll('.quiz-step')];
    const total = steps.length;
    if (!total) return;

    const stepLabel = document.getElementById('quiz-step-label');
    const percentEl = document.getElementById('quiz-percent');
    const progress = document.getElementById('quiz-progress');
    const bar = document.getElementById('quiz-progress-bar');
    const summary = document.getElementById('quiz-summary');
    const backBtn = document.getElementById('quiz-back');
    const hint = document.getElementById('quiz-hint');
    const submitBtn = document.getElementById('quiz-submit');

    const answers = new Array(total).fill('');
    let step = 0;

    function setHint(text, isError = false) {
      hint.textContent = text;
      hint.classList.toggle('is-error', isError);
      if (isError) hint.dataset.state = 'error';
      else delete hint.dataset.state;
    }

    function markSelected(index, value) {
      steps[index].querySelectorAll('.quiz-option').forEach((btn) => {
        const selected = btn.dataset.value === value;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', String(selected));
      });
    }

    function focusOption(index) {
      const fieldset = steps[index];
      const target = fieldset.querySelector('.quiz-option.is-selected') || fieldset.querySelector('.quiz-option');
      if (target) target.focus({ preventScroll: true });
    }

    function update() {
      steps.forEach((fieldset, i) => fieldset.classList.toggle('is-active', i === step));

      const percent = Math.round(((step + 1) / total) * 100);
      stepLabel.textContent = `Шаг ${step + 1} из ${total}`;
      percentEl.textContent = `${percent}%`;
      progress.setAttribute('aria-valuenow', String(percent));
      bar.style.width = `${percent}%`;

      backBtn.hidden = step === 0;
      submitBtn.hidden = step !== total - 1;

      const previous = answers
        .slice(0, step)
        .map((answer, i) => (answer ? `<span>${esc(ANSWER_LABELS[i] || `Ответ ${i + 1}`)}: ${esc(answer)}</span>` : ''))
        .filter(Boolean);
      summary.innerHTML = previous.join('<br>');
      summary.hidden = previous.length === 0;

      setHint(step === total - 1 ? 'Выберите вариант и отправьте расчёт в WhatsApp' : DEFAULT_HINT);
    }

    function goTo(index, focus = true) {
      step = Math.max(0, Math.min(total - 1, index));
      update();
      if (focus) focusOption(step);
    }

    steps.forEach((fieldset, stepIndex) => {
      fieldset.addEventListener('click', (event) => {
        const btn = event.target.closest('.quiz-option');
        if (!btn || !fieldset.contains(btn)) return;

        answers[stepIndex] = btn.dataset.value || '';
        markSelected(stepIndex, answers[stepIndex]);

        if (stepIndex < total - 1) {
          goTo(stepIndex + 1);
        } else {
          update();
          setHint('Вариант выбран. Нажмите кнопку, чтобы отправить расчёт в WhatsApp.');
        }
      });
    });

    backBtn.addEventListener('click', () => goTo(step - 1));

    // «Обсудить задачу» в карточках услуг: предвыбираем услугу и переходим ко 2-му шагу
    document.querySelectorAll('[data-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const service = (btn.dataset.service || '').trim();
        if (!service) return;

        answers[0] = service;
        for (let i = 1; i < total; i += 1) {
          answers[i] = '';
          markSelected(i, '');
        }
        markSelected(0, service);

        goTo(Math.min(1, total - 1), false);
        if (card) {
          card.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
          card.focus({ preventScroll: true });
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const missing = answers.findIndex((answer) => !answer);
      if (missing !== -1) {
        goTo(missing);
        setHint('Пожалуйста, выберите вариант ответа', true);
        return;
      }

      const lines = answers.map((answer, i) => `${ANSWER_LABELS[i] || `Ответ ${i + 1}`}: ${answer}`);
      const text = [
        'Здравствуйте! Хочу обсудить проект в TOTAL.',
        '',
        ...lines,
        '',
        'Подскажите, пожалуйста, сроки и стоимость.',
      ].join('\n');

      const link = document.createElement('a');
      link.href = waLink(text);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      link.remove();

      setHint('Заявка сформирована — открываем WhatsApp.');
    });

    update();
  }

  /* ---------- 5. Появление секций при скролле ---------- */
  function initReveal() {
    // Карточки портфолио фильтруются и перерисовываются — наблюдатель на них не вешаем
    const items = [...document.querySelectorAll('.reveal')].filter((el) => !el.closest('#portfolio-grid'));
    if (!items.length) return;

    const revealAll = () => items.forEach((el) => el.classList.add('is-visible'));

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      revealAll();
      return;
    }

    // В CSS .reveal уже анимируется при загрузке; переводим появление на скролл через inline-стили
    items.forEach((el) => {
      el.style.animation = 'none';
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
    });
    void document.body.offsetHeight; // фиксируем стартовое состояние для transition

    let observer;
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        observer.unobserve(el);

        const delay = parseFloat(el.style.getPropertyValue('--delay')) || 0;
        el.classList.add('is-visible');
        el.style.transition = `opacity .65s var(--ease) ${delay}ms, transform .65s var(--ease) ${delay}ms`;
        el.style.opacity = '1';
        el.style.transform = 'none';

        // Снимаем inline-стили после анимации, чтобы не мешать hover-эффектам
        window.setTimeout(() => {
          el.style.removeProperty('transition');
          el.style.removeProperty('opacity');
          el.style.removeProperty('transform');
        }, delay + 700);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    items.forEach((el) => observer.observe(el));
  }

  /* ---------- 6. Заглушки для отсутствующих изображений ---------- */
  function initImageFallback() {
    document.addEventListener('error', (event) => {
      const img = event.target;
      if (!img || img.tagName !== 'IMG') return;
      if (img.hasAttribute('data-fallback-hide')) img.hidden = true;
      else if (img.dataset.fallback === 'hide') img.classList.add('is-hidden');
    }, true);

    document.querySelectorAll('img[data-fallback="hide"]').forEach((img) => {
      if (img.complete && img.naturalWidth === 0) img.classList.add('is-hidden');
    });
  }

  function boot() {
    [initTheme, initMenu, initPortfolio, initModal, initQuiz, initReveal, initImageFallback].forEach((init) => {
      try {
        init();
      } catch (error) {
        console.error('[TOTAL] Ошибка инициализации:', error);
      }
    });

    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
