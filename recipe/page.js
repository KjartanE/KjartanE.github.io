import { read } from './read.js';

const main = document.querySelector('main');
/** What's behind the # in the link. Browsers keep it to themselves, so no website ever gets the recipe. */
const content = location.hash.slice(1).match(/^\w*/)[0];

/** Text only ever goes in as text, so nothing in a link can turn into a part of the page. */
function add(parent, tag, className, ...children) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.append(...children);
  parent.append(element);
  return element;
}

const isAndroid = /Android/i.test(navigator.userAgent);
const isPhone = isAndroid || /iPhone|iPod/i.test(navigator.userAgent);

/** Android goes to `back` when the app isn't there, or it would look for it in its store. */
function appAddress() {
  if (!isAndroid) return `recipebook://add/${content}`;
  const back = encodeURIComponent(`${location.origin}${location.pathname}?without-app#${content}`);
  return `intent://add/${content}#Intent;scheme=recipebook;package=app.mamma.recipebook;S.browser_fallback_url=${back};end`;
}

function addButton() {
  if (!isPhone) return add(main, 'p', 'hint', 'Open the link on your phone to add this to your recipe book.');
  const button = add(main, 'a', 'open', 'Add to my recipe book');
  button.href = appAddress();
  const hint = add(main, 'p', 'hint');
  const explain = () => hint.replaceChildren('Nothing happened? It needs the Recipes app. If you have that, open this page in your browser and try again there.');
  if (location.search === '?without-app') explain();
  // Nobody can tell this page whether the app opened. If it did, the page isn't in front any more.
  button.addEventListener('click', () => setTimeout(() => document.hidden || explain(), 2500));
}

const duration = (minutes) => (minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60}` : ''}`);

function show({ title, servings, time, lines, steps, notes, source }) {
  document.title = title;
  add(main, 'h1', '', title);
  const facts = [servings && `Serves ${servings}`, time && `${duration(time)} in total`].filter(Boolean).join(' · ');
  if (facts) add(main, 'p', 'facts', facts);
  addButton();

  if (lines.length) {
    add(main, 'h2', '', 'Ingredients');
    const all = add(main, 'ul', 'ingredients');
    for (const { heading, name, note, amount } of lines) {
      const line = add(all, 'li', heading ? 'group' : '');
      if (heading) line.append(heading);
      if (amount) add(line, 'b', '', `${amount} `);
      if (name) line.append(name);
      if (note) add(line, 'small', '', note);
    }
  }
  if (steps.length) {
    add(main, 'h2', '', 'Steps');
    const all = add(main, 'ol', 'steps');
    steps.forEach((step, i) => {
      const line = add(all, 'li', '');
      add(line, 'span', '', String(i + 1));
      add(line, 'div', '', step);
    });
  }
  if (notes) add(main, 'p', 'notes', notes);
  if (source) {
    const link = add(add(main, 'p', 'source', 'From '), 'a', '', new URL(source).hostname.replace(/^www\./, ''));
    link.href = source;
  }
}

/** The app may still be able to open what this page can't, such as when the browser is old. */
function showProblem() {
  add(main, 'h1', '', content ? 'This recipe can’t be shown here' : 'There’s no recipe in this link');
  if (content) addButton();
  add(main, 'p', 'hint', 'Something may be missing in the link. Ask for it again, or for the recipe as a file.');
}

main.replaceChildren();
read(content).then(show, showProblem);
// Another recipe in the same window.
addEventListener('hashchange', () => location.reload());
