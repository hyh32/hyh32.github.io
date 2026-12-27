const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '收起导航' : '展开导航');
}

menuButton.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
document.addEventListener('click', (event) => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('.site-header')) setMenu(false);
});

const themeButtons = document.querySelectorAll('[data-theme-toggle]');

function updateThemeLabels() {
  const dark = document.documentElement.dataset.theme === 'dark';
  for (const button of themeButtons) {
    const cottage = button.classList.contains('cottage');
    const label = cottage ? (dark ? '迎接清晨' : '点亮小屋') : (dark ? '切换到日间模式' : '切换到夜间模式');
    button.setAttribute('aria-label', label);
    button.title = label;
  }
}

for (const button of themeButtons) {
  button.addEventListener('click', () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    updateThemeLabels();
  });
}
updateThemeLabels();

const topButton = document.querySelector('.back-to-top');
function updateTopButton() {
  topButton.hidden = window.scrollY < Math.min(window.innerHeight * 0.6, 400);
}
window.addEventListener('scroll', updateTopButton, { passive: true });
window.addEventListener('pageshow', updateTopButton);
window.addEventListener('resize', updateTopButton);
topButton.addEventListener('click', () => {
  document.querySelector('#top').focus({ preventScroll: true });
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
});

const filters = document.querySelectorAll('.filters button');
const entries = document.querySelectorAll('.entry');
function filterPosts(category) {
  let count = 0;
  for (const option of filters) option.setAttribute('aria-pressed', String(option.dataset.category === category));
  for (const entry of entries) {
    const match = !category || category === entry.dataset.category;
    entry.hidden = !match || (!category && count >= 6);
    if (match) count++;
  }
}
filterPosts('');
for (const filter of filters) {
  filter.addEventListener('click', () => filterPosts(filter.dataset.category));
}

const search = document.querySelector('#search');
const input = search.querySelector('input');
const results = document.querySelector('#results');
const statusLine = document.querySelector('#search-status');
let posts;

function showResults() {
  if (!posts) return;
  const query = input.value.trim().toLowerCase();
  const words = query.split(/\s+/);
  const matches = posts.filter(post => words.every(word => post.content.includes(word)));
  statusLine.textContent = query ? '找到 ' + matches.length + ' 篇文章' : '最近文章';
  if (matches.length === 0) statusLine.textContent = '没有找到文章，试试其他关键词。';
  results.replaceChildren();
  for (const post of query ? matches : matches.slice(0, 6)) {
    const link = document.createElement('a');
    const title = document.createElement('span');
    const date = document.createElement('time');
    link.href = post.url;
    title.textContent = post.title;
    date.textContent = post.date;
    link.append(title, date);
    results.append(link);
  }
  results.scrollTop = 0;
}

async function openSearch() {
  input.value = '';
  search.showModal();
  input.focus();
  if (!posts) {
    statusLine.textContent = '正在加载文章…';
    try {
      const response = await fetch('/index.json');
      if (!response.ok) throw new Error('Search index unavailable');
      const index = await response.json();
      posts = index.map(post => ({
        ...post,
        content: [post.title, post.category, ...(post.tags || []), post.text].join(' ').toLowerCase()
      }));
    } catch {
      statusLine.textContent = '文章加载失败，请重新打开搜索或前往归档。';
      return;
    }
  }
  showResults();
}

document.querySelector('#search-toggle').addEventListener('click', openSearch);
document.querySelector('#close-search').addEventListener('click', () => search.close());
search.addEventListener('click', (event) => {
  if (event.target === search) search.close();
});
input.addEventListener('input', showResults);
search.addEventListener('keydown', (event) => {
  if (event.isComposing) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    search.close();
    return;
  }
  const current = document.activeElement;
  if (event.key === 'Enter' && current === input) results.firstElementChild?.click();
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    if (event.key === 'ArrowDown') {
      const next = current === input ? results.firstElementChild : current.nextElementSibling;
      next?.focus();
    } else if (current !== input) {
      (current.previousElementSibling || input).focus();
    }
  }
});
document.addEventListener('keydown', (event) => {
  if (event.isComposing || search.open) return;
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
  const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
  if (shortcut || (event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey)) {
    event.preventDefault();
    openSearch();
  }
});
