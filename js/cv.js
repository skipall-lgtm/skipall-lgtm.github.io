const $ = (x) => {
  const singleTags = ['body', 'head'];
  if (x.startsWith('#') || singleTags.includes(x)) {
    return document.querySelector(x);
  }
  return document.querySelectorAll(x);
};
const create = (str, text = '', parent = '') => {
  const parts = str.split(/(?=[#.])/);
  const tags = !parts[0].startsWith('#') && !parts[0].startsWith('.');
  const [tag, ...attrs] = tags ? parts : ['div', ...parts];
  const el = document.createElement(tag);
  attrs.forEach((attr) => {
    if (attr.startsWith('#')) el.id = attr.slice(1);
    if (attr.startsWith('.')) el.classList.add(attr.slice(1));
  });
  if (text) el.append(text);
  if (parent) {
    const target = 'length' in parent ? parent[0] : parent;
    if (target) target.append(el);
  }
  return el;
};
const contents = create('div.content#content', null, $('body'));
const bungkus = create('div.container', null, contents);
const isi = create('h2', 'Cv saya.html', bungkus);
