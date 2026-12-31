'use strict';

/**
 * Новогодний «Стоп-кадр» — данные уровней и логика конкурса.
 *
 * Примечания по соответствию файлов в папке Images:
 * - Уровень 1: файлы 1о.JPG (с белой маской) и 1.PNG (ответ) имеют обратное именование.
 * - Уровни 3 и 9: кадры «Один дома» (ужин — 9.JPG/9о.PNG и ловушка — 3.JPG/3о.PNG)
 *   сопоставлены с соответствующими вопросами из PDF.
 * - Уровень 5: два парных кадра (два подарка: 5 1 / 5 2).
 */

const LEVEL_DURATION_SEC = 30;
const TIMER_CIRCUMFERENCE = 2 * Math.PI * 43; // r = 43 in SVG

const LEVELS = [
  {
    id: 1,
    movie: '«Ирония судьбы, или С лёгким паром!»',
    question: 'Что именно Женя держит в руках, когда поднимается в чужую квартиру?',
    frames: [
      { masked: '1о.JPG', answer: '1.PNG', aspect: 1490 / 1080 }
    ],
    options: [
      'Чёрный портфель и бутылку шампанского',
      'Чёрный портфель и веник, завёрнутый в газету',
      'Коричневый чемодан и веник, завёрнутый в газету',
      'Коричневый чемодан и авоську с мандаринами'
    ],
    correctIndex: 1 // B
  },
  {
    id: 2,
    movie: '«Девчата»',
    question: 'Из чего состоит знаменитый гигантский бутерброд Тоси?',
    frames: [
      { masked: '2.JPG', answer: '2о.PNG', aspect: 1920 / 813 }
    ],
    options: [
      'Батон, сливочное масло и сгущёнка',
      'Батон, сливочное масло и сахар',
      'Батон, сливочное масло и варенье',
      'Батон, сгущёнка и варенье'
    ],
    correctIndex: 2 // C
  },
  {
    id: 3,
    movie: '«Один дома»',
    question: 'Что стоит перед Кевином на этом праздничном ужине?',
    frames: [
      { masked: '9.JPG', answer: '9о.PNG', aspect: 1920 / 1038 }
    ],
    options: [
      'Макароны с сыром и стакан молока',
      'Макароны с сыром и стакан колы',
      'Кусок пиццы и стакан молока',
      'Кусок пиццы и стакан колы'
    ],
    correctIndex: 0 // A
  },
  {
    id: 4,
    movie: '«Гарри Поттер и философский камень»',
    question: 'Какого цвета свитер подарила миссис Уизли Рону и какая буква на нём вывязана?',
    frames: [
      { masked: '4.JPG', answer: '4о.PNG', aspect: 1920 / 1041 }
    ],
    options: [
      'Тёмно-зелёный с буквой «R»',
      'Бордовый с буквой «W»',
      'Тёмно-зелёный с буквой «W»',
      'Бордовый с буквой «R»'
    ],
    correctIndex: 3 // D
  },
  {
    id: 5,
    movie: '«Ирония судьбы, или С лёгким паром!»',
    question: 'Какие именно два подарка Надя и Ипполит дарят друг другу?',
    frames: [
      { masked: '5 1.JPG', answer: '5 1о.PNG', aspect: 1489 / 1080, tag: 'Подарок для Нади' },
      { masked: '5 2.JPG', answer: '5 2о.PNG', aspect: 1486 / 1080, tag: 'Подарок для Ипполита' }
    ],
    options: [
      'Электробритву и наручные часы',
      'Электробритву и французские духи',
      'Наручные часы и французские духи',
      'Галстук и французские духи'
    ],
    correctIndex: 1 // B
  },
  {
    id: 6,
    movie: '«Зима в Простоквашино»',
    question: 'Что именно Шарик нарисует на печке в следующем кадре?',
    frames: [
      { masked: '6.JPG', answer: '6о.PNG', aspect: 1420 / 1080 }
    ],
    options: [
      'Портрет Матроскина',
      'Большую кость',
      'Индейскую избу (вигвам)',
      'Новогоднюю ёлку'
    ],
    correctIndex: 2 // C
  },
  {
    id: 7,
    movie: '«Карнавальная ночь»',
    question: 'На фоне какой огромной декорации выступает Леночка Крылова?',
    frames: [
      { masked: '7.JPG', answer: '7о.PNG', aspect: 1479 / 1080 }
    ],
    options: [
      'Гигантского циферблата часов',
      'Огромной наряженной ёлки',
      'Большой серебряной звезды',
      'Макетной снежной горки'
    ],
    correctIndex: 0 // A
  },
  {
    id: 8,
    movie: '«Служебный роман»',
    question: 'Что именно Новосельцев тащит по лестнице?',
    frames: [
      { masked: '8.JPG', answer: '8о.PNG', aspect: 1452 / 1080 }
    ],
    options: [
      'Большой фикус',
      'Бронзовый бюст',
      'Бронзовую статую льва',
      'Бронзовую статую лошади'
    ],
    correctIndex: 3 // D
  },
  {
    id: 9,
    movie: '«Один дома»',
    question: 'Что именно Кевин рассыпает на полу прямо под окном?',
    frames: [
      { masked: '3.JPG', answer: '3о.PNG', aspect: 1920 / 1036 }
    ],
    options: [
      'Мелкие игрушечные машинки',
      'Стеклянные ёлочные игрушки',
      'Металлические кнопки и гвозди',
      'Стеклянные шарики'
    ],
    correctIndex: 1 // B
  },
  {
    id: 10,
    movie: '«Гарри Поттер и философский камень»',
    question: 'Во что играют Гарри и Рон, когда к ним подходит Гермиона?',
    frames: [
      { masked: '10.JPG', answer: '10о.PNG', aspect: 1920 / 1031 }
    ],
    options: [
      'В волшебные шашки',
      'В волшебные нарды',
      'В волшебные шахматы',
      'В магические карты'
    ],
    correctIndex: 2 // C
  }
];

const LETTERS = ['A', 'B', 'C', 'D'];

// ==================== APPLICATION STATE ====================

const state = {
  screen: 'welcome', // 'welcome' | 'play' | 'between' | 'review' | 'finale'
  levelIndex: 0,
  isRevealed: false,

  // Timer state
  timerRafId: null,
  timerPaused: false,
  remainingMs: LEVEL_DURATION_SEC * 1000,
  lastTickTs: 0,
  autoAdvanceTimeoutId: null
};

// ==================== DOM REFERENCES ====================

const dom = {
  screens: {
    welcome: document.getElementById('screen-welcome'),
    stage: document.getElementById('screen-stage'),
    between: document.getElementById('screen-between'),
    finale: document.getElementById('screen-finale')
  },
  btnStartGame: document.getElementById('btn-start-game'),

  // Stage
  stageBadge: document.getElementById('stage-badge'),
  stageBadgeText: document.getElementById('stage-badge-text'),
  movieTitle: document.getElementById('movie-title'),
  questionText: document.getElementById('question-text'),
  mediaFrame: document.getElementById('media-frame'),
  revealBanner: document.getElementById('reveal-banner'),
  revealBannerText: document.getElementById('reveal-banner-text'),
  answerLozenges: Array.from(document.querySelectorAll('.answer-lozenge')),
  optionTexts: [
    document.getElementById('opt-text-0'),
    document.getElementById('opt-text-1'),
    document.getElementById('opt-text-2'),
    document.getElementById('opt-text-3')
  ],

  // Timer widget
  timerWidget: document.getElementById('timer-widget'),
  timerProgress: document.getElementById('timer-progress'),
  timerSeconds: document.getElementById('timer-seconds'),
  btnPauseTimer: document.getElementById('btn-pause-timer'),
  btnFinishLevel: document.getElementById('btn-finish-level'),

  // Review widget
  reviewWidget: document.getElementById('review-widget'),
  btnReviewPrev: document.getElementById('btn-review-prev'),
  btnRevealAnswer: document.getElementById('btn-reveal-answer'),
  btnReviewNext: document.getElementById('btn-review-next'),
  btnReviewNextLabel: document.getElementById('btn-review-next-label'),

  // Between screen
  betweenProgressDots: document.getElementById('between-progress-dots'),
  betweenEyebrow: document.getElementById('between-eyebrow'),
  betweenTitle: document.getElementById('between-title'),
  betweenSubtitle: document.getElementById('between-subtitle'),
  btnNextLevel: document.getElementById('btn-next-level'),
  btnNextLevelLabel: document.getElementById('btn-next-level-label'),
  btnReplayLevel: document.getElementById('btn-replay-level'),

  // Finale
  btnRestartAll: document.getElementById('btn-restart-all'),
  btnReviewAgain: document.getElementById('btn-review-again'),

  // Utility & Host modal
  btnMenu: document.getElementById('btn-menu'),
  btnFullscreen: document.getElementById('btn-fullscreen'),
  hostModal: document.getElementById('host-modal'),
  hostModalBackdrop: document.getElementById('host-modal-backdrop'),
  btnCloseModal: document.getElementById('btn-close-modal'),
  hostGoWelcome: document.getElementById('host-go-welcome'),
  hostGoReview1: document.getElementById('host-go-review-1'),
  hostPlayGrid: document.getElementById('host-play-grid'),
  hostReviewGrid: document.getElementById('host-review-grid')
};

// ==================== HELPERS ====================

function imgUrl(filename) {
  return encodeURI(`Images/${filename}`);
}

function preloadAllImages() {
  LEVELS.forEach((level) => {
    level.frames.forEach((frame) => {
      const m = new Image();
      m.src = imgUrl(frame.masked);
      const a = new Image();
      a.src = imgUrl(frame.answer);
    });
  });
}

function showScreen(screenKey) {
  Object.entries(dom.screens).forEach(([key, el]) => {
    el.classList.toggle('active', key === screenKey);
  });
}

// ==================== FRAME SIZING (EXACT FIT, ZERO LETTERBOXING) ====================

function fitMediaFrames() {
  if (state.screen !== 'play' && state.screen !== 'review') return;

  const container = dom.mediaFrame;
  const slots = Array.from(container.querySelectorAll('.frame-slot'));
  if (!slots.length) return;

  const rect = container.getBoundingClientRect();
  const availW = Math.max(120, rect.width - 8);
  const availH = Math.max(120, rect.height - 8);

  if (slots.length === 1) {
    const aspect = parseFloat(slots[0].dataset.aspect) || 16 / 9;
    const h = Math.min(availH, availW / aspect);
    const w = h * aspect;
    slots[0].style.width = `${Math.floor(w)}px`;
    slots[0].style.height = `${Math.floor(h)}px`;
  } else {
    const gap = 14;
    const aspects = slots.map((s) => parseFloat(s.dataset.aspect) || 4 / 3);
    const totalAspect = aspects.reduce((acc, r) => acc + r, 0);
    const h = Math.min(availH, (availW - gap * (slots.length - 1)) / totalAspect);
    slots.forEach((slot, idx) => {
      slot.style.width = `${Math.floor(h * aspects[idx])}px`;
      slot.style.height = `${Math.floor(h)}px`;
    });
  }
}

// ==================== TIMER MANAGEMENT (SILENT) ====================

function stopTimer() {
  if (state.timerRafId !== null) {
    cancelAnimationFrame(state.timerRafId);
    state.timerRafId = null;
  }
  if (state.autoAdvanceTimeoutId !== null) {
    clearTimeout(state.autoAdvanceTimeoutId);
    state.autoAdvanceTimeoutId = null;
  }
}

function renderTimerVisual() {
  const secFloat = Math.max(0, state.remainingMs / 1000);
  const secDisplay = Math.ceil(secFloat);
  const fraction = secFloat / LEVEL_DURATION_SEC;

  dom.timerSeconds.textContent = String(secDisplay);
  const offset = TIMER_CIRCUMFERENCE * (1 - fraction);
  dom.timerProgress.style.strokeDashoffset = String(offset);

  dom.timerWidget.classList.toggle('warning', secDisplay <= 10 && secDisplay > 5);
  dom.timerWidget.classList.toggle('danger', secDisplay <= 5);
  dom.timerWidget.classList.toggle('paused', state.timerPaused);
  dom.btnPauseTimer.textContent = state.timerPaused ? 'Продолжить' : 'Пауза';
}

function timerLoop(now) {
  if (state.screen !== 'play' || state.timerPaused) return;

  const delta = now - state.lastTickTs;
  state.lastTickTs = now;
  state.remainingMs = Math.max(0, state.remainingMs - delta);

  renderTimerVisual();

  if (state.remainingMs <= 0) {
    state.timerRafId = null;
    // Brief visual beat at 0 before transitioning calmly to intermediate screen
    state.autoAdvanceTimeoutId = setTimeout(() => {
      if (state.screen === 'play') {
        enterBetweenScreen();
      }
    }, 450);
    return;
  }

  state.timerRafId = requestAnimationFrame(timerLoop);
}

function startTimer() {
  stopTimer();
  state.timerPaused = false;
  state.remainingMs = LEVEL_DURATION_SEC * 1000;
  dom.timerProgress.style.strokeDasharray = String(TIMER_CIRCUMFERENCE);
  renderTimerVisual();

  state.lastTickTs = performance.now();
  state.timerRafId = requestAnimationFrame(timerLoop);
}

function toggleTimerPause() {
  if (state.screen !== 'play' || state.remainingMs <= 0) return;
  state.timerPaused = !state.timerPaused;
  renderTimerVisual();
  if (!state.timerPaused) {
    state.lastTickTs = performance.now();
    state.timerRafId = requestAnimationFrame(timerLoop);
  } else if (state.timerRafId !== null) {
    cancelAnimationFrame(state.timerRafId);
    state.timerRafId = null;
  }
}

// ==================== STAGE RENDERING (SHARED FOR PLAY & REVIEW) ====================

function renderStageContent(level, mode) {
  const isReview = mode === 'review';

  dom.stageBadge.classList.toggle('review-badge', isReview);
  dom.stageBadgeText.textContent = isReview
    ? `Ответ ${level.id} / ${LEVELS.length}`
    : `Уровень ${level.id} / ${LEVELS.length}`;

  dom.movieTitle.textContent = level.movie;
  dom.questionText.textContent = level.question;

  // Toggle header widgets
  dom.timerWidget.classList.toggle('hidden', isReview);
  dom.reviewWidget.classList.toggle('hidden', !isReview);

  // Reset reveal UI
  dom.revealBanner.classList.add('hidden');
  dom.answerLozenges.forEach((el, idx) => {
    el.classList.remove('is-correct', 'is-dimmed');
    dom.optionTexts[idx].textContent = level.options[idx];
  });

  // Render 1 or 2 photo frames
  dom.mediaFrame.innerHTML = '';
  dom.mediaFrame.classList.toggle('dual', level.frames.length > 1);

  level.frames.forEach((frame) => {
    const slot = document.createElement('div');
    slot.className = 'frame-slot';
    slot.dataset.aspect = String(frame.aspect);

    const stack = document.createElement('div');
    stack.className = 'frame-img-stack';

    const maskedImg = document.createElement('img');
    maskedImg.className = 'frame-img-masked';
    maskedImg.src = imgUrl(frame.masked);
    maskedImg.alt = `${level.movie} — стоп-кадр`;
    maskedImg.draggable = false;
    stack.appendChild(maskedImg);

    // Only attach answer image layer in review mode (never leak answer file in play DOM)
    if (isReview) {
      const answerImg = document.createElement('img');
      answerImg.className = 'frame-img-answer';
      answerImg.src = imgUrl(frame.answer);
      answerImg.alt = `${level.movie} — правильный ответ`;
      answerImg.draggable = false;
      stack.appendChild(answerImg);
    }

    if (frame.tag) {
      const tag = document.createElement('div');
      tag.className = 'frame-tag';
      tag.textContent = frame.tag;
      stack.appendChild(tag);
    }

    slot.appendChild(stack);
    dom.mediaFrame.appendChild(slot);
  });

  if (isReview) {
    dom.btnReviewPrev.disabled = state.levelIndex === 0;
    dom.btnRevealAnswer.classList.remove('hidden');
    dom.btnReviewNext.classList.add('hidden');
    dom.btnReviewNextLabel.textContent =
      state.levelIndex === LEVELS.length - 1 ? 'Завершить 🎄' : 'Следующий →';
  }

  // Fit frames cleanly after layout updates
  requestAnimationFrame(() => {
    fitMediaFrames();
  });
}

// ==================== SCREEN TRANSITIONS ====================

function enterWelcome() {
  stopTimer();
  state.screen = 'welcome';
  state.levelIndex = 0;
  state.isRevealed = false;
  showScreen('welcome');
}

function enterPlayLevel(index) {
  stopTimer();
  state.screen = 'play';
  state.levelIndex = index;
  state.isRevealed = false;

  const level = LEVELS[index];
  renderStageContent(level, 'play');
  showScreen('stage');
  startTimer();
}

function enterBetweenScreen(finishedEarly = false) {
  stopTimer();
  state.screen = 'between';

  const completedNum = state.levelIndex + 1;
  const isLastLevel = completedNum >= LEVELS.length;

  // Render progress dots
  dom.betweenProgressDots.innerHTML = '';
  for (let i = 0; i < LEVELS.length; i++) {
    const dot = document.createElement('span');
    dot.className = 'progress-dot';
    if (i < completedNum) {
      dot.classList.add('done');
    } else if (i === completedNum) {
      dot.classList.add('next');
    }
    dom.betweenProgressDots.appendChild(dot);
  }

  if (isLastLevel) {
    dom.betweenEyebrow.textContent = `Все ${LEVELS.length} уровней пройдены`;
    dom.betweenTitle.textContent = 'Отлично сыграли!';
    dom.betweenSubtitle.textContent =
      'Все ответы записаны на листочках? Пора открыть секретные кадры, сверить буквы и раздать заслуженные конфетки!';
    dom.btnNextLevelLabel.textContent = 'Перейти к ответам';
  } else {
    dom.betweenEyebrow.textContent = `Уровень ${completedNum} из ${LEVELS.length} завершён`;
    dom.betweenTitle.textContent = finishedEarly ? 'Ответы записаны!' : 'Время вышло!';
    dom.betweenSubtitle.textContent =
      'Успели записать букву ответа на листочек? Переведите дух — следующий стоп-кадр запустится, когда все будут готовы.';
    dom.btnNextLevelLabel.textContent = `Начать уровень ${completedNum + 1}`;
  }

  showScreen('between');
}

function enterReviewLevel(index) {
  stopTimer();
  state.screen = 'review';
  state.levelIndex = index;
  state.isRevealed = false;

  const level = LEVELS[index];
  renderStageContent(level, 'review');
  showScreen('stage');
}

function revealCurrentAnswer() {
  if (state.screen !== 'review' || state.isRevealed) return;
  state.isRevealed = true;

  const level = LEVELS[state.levelIndex];
  const slots = dom.mediaFrame.querySelectorAll('.frame-slot');
  slots.forEach((slot) => slot.classList.add('is-revealed'));

  dom.answerLozenges.forEach((el, idx) => {
    if (idx === level.correctIndex) {
      el.classList.add('is-correct');
      el.classList.remove('is-dimmed');
    } else {
      el.classList.add('is-dimmed');
      el.classList.remove('is-correct');
    }
  });

  const correctLetter = LETTERS[level.correctIndex];
  dom.revealBannerText.textContent = `Правильный ответ — ${correctLetter}! У кого совпало — берите конфетку!`;
  dom.revealBanner.classList.remove('hidden');

  dom.btnRevealAnswer.classList.add('hidden');
  dom.btnReviewNext.classList.remove('hidden');
}

function enterFinale() {
  stopTimer();
  state.screen = 'finale';
  showScreen('finale');
}

// ==================== HOST NAVIGATION MODAL ====================

function openHostModal() {
  // Pause play timer automatically while host menu is open
  if (state.screen === 'play' && !state.timerPaused && state.remainingMs > 0) {
    toggleTimerPause();
  }

  dom.hostPlayGrid.innerHTML = '';
  dom.hostReviewGrid.innerHTML = '';

  LEVELS.forEach((level, idx) => {
    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'host-chip';
    if (state.screen === 'play' && state.levelIndex === idx) {
      playBtn.classList.add('active-chip');
    }
    playBtn.textContent = String(level.id);
    playBtn.title = level.movie;
    playBtn.addEventListener('click', () => {
      closeHostModal();
      enterPlayLevel(idx);
    });
    dom.hostPlayGrid.appendChild(playBtn);

    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'host-chip';
    if (state.screen === 'review' && state.levelIndex === idx) {
      revBtn.classList.add('active-chip');
    }
    revBtn.textContent = String(level.id);
    revBtn.title = level.movie;
    revBtn.addEventListener('click', () => {
      closeHostModal();
      enterReviewLevel(idx);
    });
    dom.hostReviewGrid.appendChild(revBtn);
  });

  dom.hostModal.classList.remove('hidden');
}

function closeHostModal() {
  dom.hostModal.classList.add('hidden');
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    const el = document.documentElement;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (el.webkitRequestFullscreen) {
      el.webkitRequestFullscreen();
    }
  } else if (document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  } else if (document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  }
}

// ==================== FESTIVE SNOWFALL CANVAS ====================

function initSnowfall() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const flakes = [];
  const FLAKE_COUNT = 52;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createFlake(randomY) {
    const isGold = Math.random() < 0.28;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      r: 1.1 + Math.random() * 2.5,
      vy: 0.28 + Math.random() * 0.58,
      vx: (Math.random() - 0.5) * 0.35,
      driftPhase: Math.random() * Math.PI * 2,
      driftSpeed: 0.008 + Math.random() * 0.015,
      alpha: 0.22 + Math.random() * 0.55,
      color: isGold ? '245, 220, 140' : '236, 250, 244'
    };
  }

  resize();
  for (let i = 0; i < FLAKE_COUNT; i++) {
    flakes.push(createFlake(true));
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.driftPhase += f.driftSpeed;
      f.x += f.vx + Math.sin(f.driftPhase) * 0.32;
      f.y += f.vy;

      if (f.y > height + 10) {
        flakes[i] = createFlake(false);
        continue;
      }
      if (f.x < -10) f.x = width + 10;
      if (f.x > width + 10) f.x = -10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${f.color}, ${f.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  requestAnimationFrame(animate);
}

// ==================== EVENT BINDINGS ====================

function bindEvents() {
  dom.btnStartGame.addEventListener('click', () => {
    enterPlayLevel(0);
  });

  dom.btnPauseTimer.addEventListener('click', toggleTimerPause);

  dom.btnFinishLevel.addEventListener('click', () => {
    if (state.screen === 'play') {
      enterBetweenScreen(true);
    }
  });

  dom.btnNextLevel.addEventListener('click', () => {
    if (state.levelIndex + 1 < LEVELS.length) {
      enterPlayLevel(state.levelIndex + 1);
    } else {
      enterReviewLevel(0);
    }
  });

  dom.btnReplayLevel.addEventListener('click', () => {
    enterPlayLevel(state.levelIndex);
  });

  dom.btnRevealAnswer.addEventListener('click', revealCurrentAnswer);

  dom.btnReviewNext.addEventListener('click', () => {
    if (state.levelIndex + 1 < LEVELS.length) {
      enterReviewLevel(state.levelIndex + 1);
    } else {
      enterFinale();
    }
  });

  dom.btnReviewPrev.addEventListener('click', () => {
    if (state.levelIndex > 0) {
      enterReviewLevel(state.levelIndex - 1);
    }
  });

  dom.btnRestartAll.addEventListener('click', enterWelcome);
  dom.btnReviewAgain.addEventListener('click', () => enterReviewLevel(0));

  // Host modal & utility
  dom.btnMenu.addEventListener('click', openHostModal);
  dom.btnCloseModal.addEventListener('click', closeHostModal);
  dom.hostModalBackdrop.addEventListener('click', closeHostModal);
  dom.btnFullscreen.addEventListener('click', toggleFullscreen);

  dom.hostGoWelcome.addEventListener('click', () => {
    closeHostModal();
    enterWelcome();
  });

  dom.hostGoReview1.addEventListener('click', () => {
    closeHostModal();
    enterReviewLevel(0);
  });

  // Resize listener to keep image frames pixel-fitted on orientation / window changes
  window.addEventListener('resize', () => {
    requestAnimationFrame(fitMediaFrames);
  });

  // Keyboard shortcuts for convenience (Space / Enter / Arrow keys / Escape)
  window.addEventListener('keydown', (e) => {
    if (!dom.hostModal.classList.contains('hidden')) {
      if (e.key === 'Escape') closeHostModal();
      return;
    }

    if (e.key === ' ' || e.key === 'Enter') {
      if (state.screen === 'welcome') {
        e.preventDefault();
        enterPlayLevel(0);
      } else if (state.screen === 'between') {
        e.preventDefault();
        dom.btnNextLevel.click();
      } else if (state.screen === 'review') {
        e.preventDefault();
        if (!state.isRevealed) {
          revealCurrentAnswer();
        } else {
          dom.btnReviewNext.click();
        }
      } else if (state.screen === 'play' && e.key === ' ') {
        e.preventDefault();
        toggleTimerPause();
      }
    } else if (e.key === 'ArrowRight' && state.screen === 'review' && state.isRevealed) {
      dom.btnReviewNext.click();
    } else if (e.key === 'ArrowLeft' && state.screen === 'review' && state.levelIndex > 0) {
      dom.btnReviewPrev.click();
    }
  });
}

// ==================== BOOT ====================

function init() {
  preloadAllImages();
  initSnowfall();
  bindEvents();
  enterWelcome();
}

document.addEventListener('DOMContentLoaded', init);
