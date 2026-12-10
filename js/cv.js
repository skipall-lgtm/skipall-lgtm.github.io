const $ = (x) => {
  const singleTags = ['body', 'head'];
  if (x.startsWith('#') || singleTags.includes(x)) {
    return document.querySelector(x);
  }
  return document.querySelectorAll(x);
};
const create = (str, text = '', parent = '', props = {}) => {
  const parts = str.split(/(?=[#.])/);
  const tags = !parts[0].startsWith('#') && !parts[0].startsWith('.');
  const [tag, ...attrs] = tags ? parts : ['div', ...parts];
  const el = document.createElement(tag);
  attrs.forEach((attr) => {
    if (attr.startsWith('#')) el.id = attr.slice(1);
    if (attr.startsWith('.')) el.classList.add(attr.slice(1));
  });
  Object.entries(props).forEach(([nama, nilai]) => {
    el.setAttribute(nama, nilai);
  });
  if (text !==null && text !== '') el.append(text);
  if (parent) {
    const target = 'length' in parent ? parent[0] : parent;
    if (target) target.append(el);
  }
  return el;
};
const contents = create('div.content#content', null, $('body'));
const header = create('div.header','',contents);
const topBar = create('div.topbar','',header);
const logo = create('div.logo','',topBar);
create('div.foto-bg','', logo, {role: 'img','aria-label': 'Photo profile'} );
const cek = document.querySelector('.foto-bg');
const s = cek && getComputedStyle(cek);
alert(cek ? s.width + ' | ' + s.backgroundImage : 'div tidak ada');
const biodata = [
  ['Nama','Yudi'],
  ['Alamat','Kp Tangsi RT 01/01 Mancak'],
  ['Tenpat/Tgl lahir', 'Sukabumi 11-08-1988'],
  ['Agama','Islam'],
  ['No Handphone', '087785097926']
];
const box = create('div.biodata','',contents);
biodata.forEach(([label, nilai]) => {
  create('span',label, box);
  create('span',' : '+ nilai, box);
});
