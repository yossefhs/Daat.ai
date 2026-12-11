const byId = id => document.getElementById(id);
const today = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Jerusalem'}).format(new Date());
const formatDate = date => new Intl.DateTimeFormat('fr-FR', {dateStyle:'full', timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
const normalize = text => text.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
let archive = [];
let selected;
function itemUrl(item) { return '/limoud/editions/'+item.date+'.html'; }
function selectEdition() {
  const date = document.body.dataset.editionDate || new URLSearchParams(location.search).get('date');
  selected = date ? archive.find(item => item.date === date) : archive.find(item => item.date <= today);
  byId('feature').hidden = !selected;
  byId('empty').textContent = date && !selected ? 'Cette édition est introuvable. Choisissez une date dans les archives.' : '';
  if (!selected) return;
  const item = selected;
  byId('label').textContent = item.date === today ? 'Édition du jour' : date ? 'Édition archivée' : 'Dernière édition illustrée';
  byId('date').textContent = formatDate(item.date);
  byId('title').textContent = item.title;
  byId('ref').textContent = 'Jour '+item.day+'/272 · Siman '+item.siman+' · Sé’ifim '+item.seifim;
  byId('study').href = '/limoud/jour-'+String(item.day).padStart(3,'0')+'.html';
  byId('edition-link').href = itemUrl(item);
  byId('download').href = byId('enlarge').href = item.day+'.png';
  byId('poster').src = item.day+'.webp';
  byId('poster').alt = 'Affiche du '+formatDate(item.date)+' — '+item.title;
  byId('message').textContent = item.text;
  byId('feedback').textContent = '';
}
function renderCards() {
  const term = normalize(byId('search').value.trim());
  const matches = archive.filter(item => normalize([item.date, formatDate(item.date), item.title, 'siman '+item.siman, 'jour '+item.day].join(' ')).includes(term));
  byId('cards').replaceChildren();
  for (const item of matches) {
    const link = document.createElement('a');
    link.className = 'card'; link.href = itemUrl(item);
    const img = document.createElement('img');
    img.src = item.day+'.webp'; img.alt = ''; img.loading = 'lazy';
    const copy = document.createElement('span');
    for (const [tag, value] of [['small',formatDate(item.date)],['strong',item.title],['small','Jour '+item.day+' · Siman '+item.siman]]) {
      const part = document.createElement(tag); part.textContent = value; copy.append(part);
    }
    link.append(img,copy); byId('cards').append(link);
  }
  byId('empty').textContent = matches.length ? '' : 'Aucune édition pour cette recherche.';
}
byId('search').addEventListener('input',renderCards);
byId('edition-link').addEventListener('click',async event => {
  if (!selected || !navigator.clipboard || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  try {
    await navigator.clipboard.writeText(new URL(itemUrl(selected),location.origin).href);
    byId('feedback').textContent = 'Lien avec l’affiche copié.';
  } catch {
    location.assign(itemUrl(selected));
  }
});
byId('share').addEventListener('click',async () => {
  try {
    await navigator.clipboard.writeText(selected.text);
    byId('feedback').textContent = 'Texte WhatsApp copié.';
  } catch {
    document.querySelector('details').open = true;
    const range = document.createRange();
    range.selectNodeContents(byId('message'));
    const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
    byId('feedback').textContent = 'Le texte est sélectionné. Utilisez la commande Copier.';
  }
});
async function loadEditions() {
  const response = await fetch('./editions.json',{cache:'no-cache'});
  if (!response.ok) throw new Error();
  archive = (await response.json()).sort((a,b) => b.date.localeCompare(a.date));
  renderCards(); selectEdition();
}
async function showToday() {
  const response = await fetch('/limoud/');
  if (!response.ok) return;
  const page = new DOMParser().parseFromString(await response.text(),'text/html');
  const [year,month,day] = today.split('-').map(Number);
  // This calendar spans June 2026 to June 2027. Resolve the year from each week's heading.
  const match = Array.from(page.querySelectorAll('.day-item')).find(link => {
    const week = link.closest('.week')?.querySelector('.week-range')?.textContent || '';
    const years = week.match(/20\d{2}/g) || [];
    const yearForDay = month === 1 ? years.at(-1) : years[0];
    return Number(yearForDay) === year && link.querySelector('.day-date')?.textContent.trim() === day+'/'+month;
  });
  if (match) {
    const link = document.createElement('a'); link.href = match.getAttribute('href');
    link.textContent = match.querySelector('.day-title').textContent;
    byId('today').replaceChildren('Au programme du '+formatDate(today)+' · ',link);
  }
}
loadEditions().catch(() => byId('empty').textContent = 'Les éditions sont indisponibles. Le calendrier des études reste accessible.');
showToday().catch(() => {});
