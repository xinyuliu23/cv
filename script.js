const portfolioSections = [
  {
    id: 'copy',
    number: '01',
    label: 'COPY STUDIES',
    title: '临摹作品',
    description: '循古人法度，体会笔墨章法。',
    cover: 'artworks/copy-peacock-bamboo.jpg',
    works: [
      { title: '临《孔雀竹石图》', image: 'artworks/copy-peacock-bamboo.jpg' },
      { title: '临《桃竹锦鸡图》', image: 'artworks/copy-peach-bamboo.jpg' },
      { title: '临《竹石图》', image: 'artworks/copy-bamboo-rock.jpg' },
      { title: '临《竹石集禽图》', image: 'artworks/copy-birds-bamboo.jpg' },
      { title: '临《起居平安图》', image: 'artworks/copy-peace.jpg' },
      { title: '临《雪山寒鸡图》', image: 'artworks/copy-snow-chicken.jpg' },
      { title: '临《双鹰图》', image: 'artworks/copy-double-eagles.jpg' }
    ]
  },
  {
    id: 'creation',
    number: '02',
    label: 'ORIGINAL WORKS',
    title: '创作作品',
    description: '四幅中国画作品以叠放的方式呈现。点击画作，继续翻阅。',
    cover: 'artworks/jiaoyu-yu.jpg',
    works: [
      { title: '粉黛佳人', image: 'artworks/fendai-beauty.jpg', orientation: 'landscape' },
      { title: '娇欲语', image: 'artworks/jiaoyu-yu.jpg', orientation: 'landscape' },
      { title: '清远', image: 'artworks/qingyuan.jpg', orientation: 'landscape' },
      { title: '竹石图', image: 'artworks/bamboo-and-rock.jpg', orientation: 'portrait' }
    ]
  },
  {
    id: 'line-drawing',
    number: '03',
    label: 'LINE DRAWING',
    title: '线描写生',
    description: '以线写形，在观察与描绘中体会花木生意。',
    cover: 'artworks/line-peony.jpg',
    works: [
      { title: '写生洋桔梗', image: 'artworks/sketch-lisianthus.jpg' },
      { title: '写生百合', image: 'artworks/sketch-lily.jpg' },
      { title: '写生百合其二', image: 'artworks/sketch-lily-study.jpg' },
      { title: '写生芙蓉', image: 'artworks/sketch-hibiscus.jpg' },
      { title: '写生荷花', image: 'artworks/sketch-lotus.jpg' },
      { title: '白描芍药', image: 'artworks/line-peony.jpg' },
      { title: '白描菊花', image: 'artworks/line-chrysanthemum.jpg' },
      { title: '白描萱草', image: 'artworks/line-daylily.jpg' }
    ]
  },
  {
    id: 'restoration',
    number: '04',
    label: 'RESTORATION',
    title: '修复作品',
    description: '记录作品修护过程与细节。',
    cover: 'artworks/restoration-process.jpg',
    works: [
      { title: '修复作品', image: 'artworks/restoration.jpg' },
      { title: '修复前后对比', image: 'artworks/restoration-comparison.jpg' },
      { title: '修复扫描记录', image: 'artworks/restoration-process.jpg' }
    ]
  },
  {
    id: 'practice',
    number: '05',
    label: 'PROJECTS & PRACTICE',
    title: '参与项目与实践',
    description: '在现场实践中观察壁画、传统图像与绘制过程。',
    cover: 'artworks/dunhuang-mural-study.jpg',
    works: [
      { title: '敦煌莫高窟榆林窟第25窟菩萨像局部', image: 'artworks/dunhuang-mural-study.jpg' }
    ]
  }
];

const sectionContainer = document.querySelector('#portfolio-sections');

function renderGallery(works) {
  return `<div class="portfolio-gallery">${works.map((work) => `
    <figure class="portfolio-work">
      <img src="${work.image}" alt="${work.title}" loading="lazy" decoding="async" />
      <figcaption>${work.title}</figcaption>
    </figure>`).join('')}
  </div>`;
}

function renderArtworkDeck(section) {
  return `<div class="artwork-feature" aria-labelledby="artwork-heading">
    <div class="artwork-stage">
      <button class="artwork-deck" id="artwork-deck" type="button" aria-label="当前作品：${section.works[0].title}，点击切换到下一幅">
        <span class="artwork-stack" aria-hidden="true">
          ${section.works.map((work, index) => `<span class="artwork-card ${work.orientation}" data-depth="${index}"><img src="${work.image}" alt="" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" /></span>`).join('')}
        </span>
        <span class="artwork-deck-mark">点击翻阅 <span>↗</span></span>
      </button>
    </div>
    <div class="artwork-copy">
      <p class="eyebrow">${section.label} / 04</p>
      <h3 id="artwork-heading">笔墨之间，<br /><em>自有山河。</em></h3>
      <p class="artwork-description">${section.description}</p>
      <div class="artwork-current" aria-live="polite" aria-atomic="true">
        <span class="artwork-counter" id="artwork-counter">01 / 04</span>
        <strong id="artwork-title">${section.works[0].title}</strong>
      </div>
      <div class="artwork-progress" id="artwork-progress" aria-hidden="true">${section.works.map((_, index) => `<span class="${index === 0 ? 'active' : ''}"></span>`).join('')}</div>
    </div>
  </div>`;
}

sectionContainer.innerHTML = portfolioSections.map((section) => {
  const sectionTitleId = `${section.id}-title`;
  const content = section.id === 'creation' ? renderArtworkDeck(section) : renderGallery(section.works);

  return `<section class="portfolio-section page-grid" id="${section.id}" aria-labelledby="${sectionTitleId}">
    <div class="section-label"><span>${section.number}</span><span>${section.label}</span></div>
    <div class="section-content">
      <figure class="portfolio-divider">
        <img src="${section.cover}" alt="" loading="lazy" decoding="async" />
        <figcaption class="portfolio-divider-caption">
          <span>${section.number} / ${String(portfolioSections.length).padStart(2, '0')}</span>
          <h2 id="${sectionTitleId}">${section.title}</h2>
          <p>${section.description}</p>
        </figcaption>
      </figure>
      ${content}
    </div>
  </section>`;
}).join('');

const artworkDeck = document.querySelector('#artwork-deck');
const artworkCards = [...document.querySelectorAll('.artwork-card')];
const artworkTitle = document.querySelector('#artwork-title');
const artworkCounter = document.querySelector('#artwork-counter');
const artworkProgress = [...document.querySelectorAll('#artwork-progress span')];
const creationWorks = portfolioSections.find((section) => section.id === 'creation').works;
let activeArtwork = 0;

function renderArtwork() {
  artworkCards.forEach((card, index) => {
    card.dataset.depth = String((index - activeArtwork + artworkCards.length) % artworkCards.length);
  });
  artworkTitle.textContent = creationWorks[activeArtwork].title;
  artworkCounter.textContent = `${String(activeArtwork + 1).padStart(2, '0')} / ${String(creationWorks.length).padStart(2, '0')}`;
  artworkDeck.setAttribute('aria-label', `当前作品：${creationWorks[activeArtwork].title}，点击切换到下一幅`);
  artworkProgress.forEach((item, index) => item.classList.toggle('active', index === activeArtwork));
}

artworkDeck.addEventListener('click', () => {
  activeArtwork = (activeArtwork + 1) % creationWorks.length;
  renderArtwork();
});
renderArtwork();

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.style.display = open ? '' : 'flex';
  nav.style.position = 'absolute';
  nav.style.top = '64px';
  nav.style.right = '7vw';
  nav.style.flexDirection = 'column';
  nav.style.gap = '18px';
  nav.style.background = 'var(--paper)';
  nav.style.padding = '18px 20px';
  nav.style.border = '1px solid var(--line)';
});

const heroVisual = document.querySelector('.hero-visual');
const heroArtwork = document.querySelector('.hero-artwork');
const heroInteraction = document.querySelector('.hero-interaction');
const heroInkCanvas = document.querySelector('.hero-ink-canvas');
let isDispersing = false;

heroInteraction.addEventListener('click', (event) => {
  if (isDispersing) return;
  if (!heroArtwork.complete || !heroArtwork.naturalWidth) {
    throw new Error('The homepage artwork is not ready for the ink effect.');
  }

  const bounds = heroVisual.getBoundingClientRect();
  const width = bounds.width;
  const height = bounds.height;
  if (!width || !height) throw new Error('The homepage artwork has no visible area.');

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const canvasWidth = Math.round(width * pixelRatio);
  const canvasHeight = Math.round(height * pixelRatio);
  heroInkCanvas.width = canvasWidth;
  heroInkCanvas.height = canvasHeight;

  const context = heroInkCanvas.getContext('2d');
  const sourceCanvas = document.createElement('canvas');
  sourceCanvas.width = canvasWidth;
  sourceCanvas.height = canvasHeight;
  const sourceContext = sourceCanvas.getContext('2d', { willReadFrequently: true });
  if (!context || !sourceContext) throw new Error('Unable to create the ink particle canvas.');
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const imageScale = Math.max(width / heroArtwork.naturalWidth, height / heroArtwork.naturalHeight);
  const imageWidth = heroArtwork.naturalWidth * imageScale;
  const imageHeight = heroArtwork.naturalHeight * imageScale;
  sourceContext.scale(pixelRatio, pixelRatio);
  sourceContext.translate(width / 2, height / 2);
  if (window.matchMedia('(min-width: 761px)').matches) sourceContext.scale(1.08, 1);
  sourceContext.drawImage(heroArtwork, -imageWidth / 2, -imageHeight / 2, imageWidth, imageHeight);

  const pixels = sourceContext.getImageData(0, 0, canvasWidth, canvasHeight).data;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sampleStep = Math.round((reducedMotion ? 8 : 5) * pixelRatio);
  const originX = event.detail === 0
    ? width / 2
    : Math.max(0, Math.min(width, event.clientX - bounds.left));
  const originY = event.detail === 0
    ? height / 2
    : Math.max(0, Math.min(height, event.clientY - bounds.top));
  const particles = [];

  for (let y = 0; y < canvasHeight; y += sampleStep) {
    for (let x = 0; x < canvasWidth; x += sampleStep) {
      const pixelIndex = (y * canvasWidth + x) * 4;
      const red = pixels[pixelIndex];
      const green = pixels[pixelIndex + 1];
      const blue = pixels[pixelIndex + 2];
      const brightness = (red * 299 + green * 587 + blue * 114) / 1000;
      const maxChannel = Math.max(red, green, blue);
      const saturation = maxChannel === 0
        ? 0
        : ((maxChannel - Math.min(red, green, blue)) / maxChannel) * 255;

      if (brightness > 190 && saturation < 55) continue;
      const pigment = Math.min(1, Math.max((190 - brightness) / 90, saturation / 230));
      if (Math.random() > Math.max(.15, pigment)) continue;

      const xPosition = x / pixelRatio;
      const yPosition = y / pixelRatio;
      const direction = Math.atan2(yPosition - originY, xPosition - originX);
      const angle = direction + (Math.random() - .5) * .8;
      const speed = (1.2 + Math.random() * (reducedMotion ? 1.5 : 4.8)) * (reducedMotion ? .6 : 1);

      particles.push({
        x: xPosition,
        y: yPosition,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: .6 + Math.random() * 1.8,
        alpha: .35 + pigment * .55,
        color: `rgb(${red}, ${green}, ${blue})`
      });
    }
  }

  if (!particles.length) throw new Error('No ink pigment was found in the homepage artwork.');

  isDispersing = true;
  heroInteraction.disabled = true;
  heroInteraction.setAttribute('aria-busy', 'true');
  heroVisual.classList.add('is-dispersing');

  const startedAt = performance.now();
  const duration = reducedMotion ? 700 : 1300;
  function drawParticles(timestamp) {
    const progress = Math.min(1, (timestamp - startedAt) / duration);
    context.clearRect(0, 0, width, height);

    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vx *= .986;
      particle.vy = particle.vy * .986 + .018;
      context.fillStyle = particle.color;
      context.globalAlpha = particle.alpha * (1 - progress);
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius * (1 - progress * .45), 0, Math.PI * 2);
      context.fill();
    });

    context.globalAlpha = 1;
    if (progress < 1) {
      requestAnimationFrame(drawParticles);
      return;
    }

    context.clearRect(0, 0, width, height);
    heroVisual.classList.remove('is-dispersing');
    heroInteraction.disabled = false;
    heroInteraction.removeAttribute('aria-busy');
    isDispersing = false;
  }

  requestAnimationFrame(drawParticles);
});
