const portfolio = {
  filters: ['全部', '品牌识别', '数字体验', '创意开发'],
  projects: [
    { title: '作品概览', type: '品牌识别', year: '2025', description: '为当代茶品牌重构一套可呼吸的东方视觉语言。', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=85' },
    { title: '创作历程', type: '数字体验', year: '2025', description: '一场关于观看与被观看的线上实验展览。', image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85' },
    { title: '参加项目', type: '品牌识别', year: '2024', description: '给一家独立建筑事务所设计新的身份和工作方式。', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85' },
    { title: '实习经历', type: '创意开发', year: '2024', description: '用实时数据生成一件关于城市节奏的动态作品。', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85' }
  ],
  experience: [
    { date: '2024 — 至今', role: '独立设计师 / 创意开发者', company: '北京 · 自由职业' },
    { date: '2022 — 2024', role: '视觉设计师', company: '未然设计研究所' },
    { date: '2018 — 2022', role: '视觉传达设计', company: '本科 · 设计学院' }
  ]
};

const projectList = document.querySelector('#project-list');
const filters = document.querySelector('.filters');
const timeline = document.querySelector('#timeline');

function renderFilters(active = '全部') {
  filters.innerHTML = portfolio.filters.map((filter) => `<button class="filter ${filter === active ? 'active' : ''}" type="button" data-filter="${filter}">${filter}</button>`).join('');
  filters.querySelectorAll('.filter').forEach((button) => button.addEventListener('click', () => renderProjects(button.dataset.filter)));
}

function renderProjects(active = '全部') {
  renderFilters(active);
  const visibleProjects = active === '全部' ? portfolio.projects : portfolio.projects.filter((project) => project.type === active);
  projectList.innerHTML = visibleProjects.map((project, index) => `<article class="project reveal" style="animation-delay:${index * 80}ms"><div class="project-image"><img src="${project.image}" alt="${project.title} 项目预览" loading="lazy"><div class="project-overlay">VIEW PROJECT ↗</div></div><div class="project-meta"><span class="project-title">${project.title}</span><span class="project-type">${project.type} / ${project.year}</span></div><p class="project-description">${project.description}</p></article>`).join('');
}

timeline.innerHTML = portfolio.experience.map((item) => `<div class="timeline-item"><span class="timeline-date">${item.date}</span><strong class="timeline-role">${item.role}</strong><span class="timeline-company">${item.company}</span></div>`).join('');
renderProjects();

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