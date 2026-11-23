/* Works stay in one data file so adding a project does not require changing layouts. */
const grid = document.querySelector('#grid');
const count = document.querySelector('#count');
const labels = {games:'GAME', apps:'APP', tools:'TOOL', websites:'WEBSITE'};
const graphics = {
  'Haskell Lab':['haskell','λ'],
  'EMBER ISLE — 灯りの島':['ember','▰'],
  'SIGNAL RUSH':['signal','≋'],
  '残響迷路':['maze','◇']
};
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
function card(work) {
  const article = element('article','card');
  const link = element('a','thumb');
  link.href = work.url;
  link.setAttribute('aria-label',work.title + 'を開く');
  if (work.image) {
    const img = element('img');
    img.src = work.image;
    img.alt = work.title + 'の画面';
    img.loading = 'lazy';
    link.append(img);
  } else {
    // These are title illustrations, not screenshots of the running app.
    const [theme,symbol] = graphics[work.title] || ['', '>_'];
    const art = element('div','graphic ' + theme);
    art.setAttribute('aria-hidden','true');
    art.append(element('span','graphic-symbol',symbol),element('span','',work.title));
    link.append(art);
  }
  const body = element('div','card-body');
  body.append(element('span','card-meta',labels[work.categories.find(c=>labels[c])] || 'PROJECT'));
  const heading = element('h3');
  const titleLink = element('a','',work.title);
  titleLink.href = work.url;
  heading.append(titleLink);
  body.append(heading,element('p','',work.description),element('p','stack',work.stack));
  article.append(link,body);
  return article;
}
async function start() {
  try {
    const response = await fetch('works.json');
    if (!response.ok) throw new Error('Unable to load projects');
    const works = await response.json();
    function render(filter) {
      const selected = works.filter(work=>filter==='all'||work.categories.includes(filter));
      grid.replaceChildren(...selected.map(card));
      count.textContent = selected.length + ' PROJECTS';
    }
    document.querySelectorAll('[data-filter]').forEach(button=>{
      button.addEventListener('click',()=>{
        document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
        render(button.dataset.filter);
      });
    });
    render('all');
  } catch (error) {
    document.querySelector('#load-error').hidden = false;
  }
}
start();
