const pl = document.documentElement.lang === 'pl';
const tr = (polish, english) => pl ? polish : english;
const categories = new Map([
  ['management', tr('Zarządzanie', 'Management')],
  ['combat', tr('Walka', 'Combat')],
  ['interface', tr('Interfejs', 'Interface')],
  ['graphics', tr('Grafika', 'Graphics')],
  ['tutorials', tr('Samouczki', 'Tutorials')],
  ['languages', tr('Języki', 'Languages')],
  ['core', tr('Pakiety podstawowe', 'Core packages')]
]);

// Translate exact Store strings so that changed descriptions never silently go stale.
const polish = new Map([
  ['Hire accountants and set rules for transfers between colony budgets.', 'Zatrudniaj księgowych i ustalaj zasady przelewów między budżetami kolonii.'],
  ['Expand the selection of weapons and ammunition.', 'Rozbuduj arsenał o nowe rodzaje broni i amunicji.'],
  ['Assign keyboard shortcuts to jump to your asteroids.', 'Przypisz asteroidom skróty klawiaturowe, żeby szybko przełączać się między nimi.'],
  ['Reclaim abandoned colony infrastructure.', 'Odzyskaj infrastrukturę opuszczonych kolonii.'],
  ['Recruit three specialists for ship captures and false-flag missile attacks.', 'Zwerbuj trzech specjalistów od przejmowania statków i ataków rakietowych pod fałszywą flagą.'],
  ['Set recurring build orders in ground shipyards and orbital docks.', 'Zlecaj seryjną produkcję statków w stoczniach naziemnych i dokach orbitalnych.'],
  ['Add an interceptor missile to your defences.', 'Dodaj do obrony kolonii pocisk przechwytujący nadlatujące rakiety.'],
  ['Learn to use missiles through guided scenarios.', 'Naucz się korzystać z rakiet w scenariuszach szkoleniowych.'],
  ['Generate six rare asteroid types with unusual ore deposits, radiation or drift.', 'Dodaj sześć rzadkich typów asteroid o nietypowych złożach rud, promieniowaniu lub trajektorii lotu.'],
  ['Hire the Old Smuggler to get discounts on selected goods from visiting traders.', 'Zatrudnij starego przemytnika, żeby kupować wybrane towary taniej u odwiedzających kolonię handlarzy.'],
  ['Includes the base game rules, menus and English text.', 'Zawiera podstawowe zasady gry, menu i teksty w języku angielskim.'],
  ['Show building and ship condition bars, power status and screen protection.', 'Wyświetlaj paski stanu budynków i statków, informacje o zasilaniu oraz zasięg ekranu ochronnego.'],
  ['Add planning tools to the strategic map.', 'Dodaj narzędzia planowania na mapie strategicznej.'],
  ['Display planning overlays on the asteroid surface.', 'Wyświetlaj warstwy ułatwiające planowanie zabudowy na powierzchni asteroidy.'],
  ['Add visual effects to asteroid surfaces.', 'Włącz dodatkowe efekty graficzne na powierzchni asteroid.'],
  ['Buy unverified sector maps from visiting traders.', 'Kupuj niezweryfikowane mapy sektora od odwiedzających kolonię handlarzy.'],
  ['Review funding decisions in Funds and cover construction commitments in order.', 'W finansach kolonii sprawdzisz decyzje księgowego i kolejność finansowania budów.'],
  ['Polish labels for ship tracking, automation and budget decisions.', 'Polskie nazwy opcji śledzenia statków, automatyzacji i decyzji budżetowych.'],
  ['Follow ships from Quick Ships and review funding decisions in Funds.', 'Włącz śledzenie statku z listy statków. W finansach kolonii sprawdzisz, jak księgowi rozdysponowali pieniądze.']
]);

function localize(text) {
  if (pl) return polish.get(text) ?? text;
  return text === 'Polskie tłumaczenie interfejsu gry.' ? 'Polish translation of the game interface.' : text;
}

const search = document.querySelector('#package-search');
const language = document.querySelector('.language-switch');
const dialog = document.querySelector('#package-details');
const closeButton = dialog.querySelector('button');
const mobileCategory = document.querySelector('#category-select');
const imageRoot = new URL('images/', document.currentScript.src);
const packages = new Map();
let selectedCategory = '';
const listings = document.querySelector('#listings');
const navigation = document.querySelector('#categories');
const sourceLabel = document.querySelector('#source');
const results = document.querySelector('#results');
const download = /^https:\/\/github\.com\/ender-dev-pl\/openfa-updates\/releases\/download\/preview-[1-9]\d*\/[\w.+-]+\.ofapkg$/;

function validCatalog(data) {
  if (data?.schemaVersion !== 1 || !/^preview-[1-9]\d*$/.test(data.tag) ||
      !Array.isArray(data.packages) || !data.packages.length) return false;
  const ids = new Set();
  for (const pkg of data.packages) {
    if (!pkg || typeof pkg.id !== 'string' || typeof pkg.category !== 'string' || !/^[\w.-]+$/.test(pkg.id) || ids.has(pkg.id) ||
        ![pkg.title, pkg.category, pkg.description, pkg.version, pkg.url].every(s => typeof s === 'string' && s.trim()) ||
        !download.test(pkg.url) || !Number.isSafeInteger(pkg.size) || pkg.size <= 0 ||
        !Array.isArray(pkg.requires) || !pkg.requires.every(id => typeof id === 'string') ||
        (pkg.releaseNotes != null && typeof pkg.releaseNotes !== 'string')) return false;
    ids.add(pkg.id);
  }
  return true;
}

function el(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(text, href) {
  const a = el('a', text);
  a.href = href;
  return a;
}

function anchor(id) {
  return 'pkg-' + id;
}

// Store updates deliver the graphics set in parts, not as a downloadable package.
const openfa3d = {
  id: 'openfa.openfa3d',
  title: 'OpenFA3D',
  category: 'graphics',
  description: tr('Modele 3D budynków, statków i rakiet oraz nowy wygląd kolonii.',
    '3D building, ship and missile models and a new look for your colonies.'),
  version: '1.0.0',
  requires: ['openfa.standard']
};

// Bundled demo from the preview-6 manifest. It has no Store listing yet.
const automation = {
  id: 'openfa.automation-showcase',
  title: 'Colony Automation',
  category: 'tutorials',
  description: tr('Pokaz „Szlak zaopatrzenia” prowadzi od wysyłki selenu po pierwszy patrol myśliwców.',
    'The Supply Line demo follows a shipment of selenium through to the first fighter patrol.'),
  version: '1.0.0',
  requires: ['openfa.accountants', 'openfa.extended-ship-production', 'openfa.standard'],
  size: 50763,
  url: 'https://github.com/ender-dev-pl/openfa-updates/releases/download/preview-6/automation-showcase.ofapkg'
};

function screenshot(pkg, thumbnail) {
  const details = packageDetails.get(pkg.id);
  const img = new Image();
  img.src = new URL(details?.image ?? 'devlog-loading-screen.png', imageRoot);
  img.alt = thumbnail ? '' : details?.[document.documentElement.lang].caption ?? 'OpenFA';
  if (thumbnail) img.loading = 'lazy';
  return img;
}

function packageEntry(pkg) {
  const row = link('', '#' + anchor(pkg.id));
  row.className = 'package';
  row.setAttribute('aria-haspopup', 'dialog');
  const title = el('strong', pkg.title);
  title.append(el('span', pkg.version, 'version'));
  row.append(screenshot(pkg, true), title, el('small', categories.get(pkg.category)),
    el('span', localize(pkg.description), 'summary'));
  return row;
}

function showDetails(pkg) {
  const details = packageDetails.get(pkg.id)?.[document.documentElement.lang];
  const title = dialog.querySelector('h2');
  title.textContent = pkg.title;
  title.append(el('span', pkg.version, 'version'));
  dialog.querySelector('small').textContent = categories.get(pkg.category);
  const body = dialog.querySelector('.package-body');
  const img = screenshot(pkg, false);
  const full = link('', img.src);
  full.target = '_blank';
  full.rel = 'noopener';
  full.append(img);
  const figure = el('figure', '');
  figure.append(full, el('figcaption', img.alt));
  const info = el('div', '');
  info.append(el('p', details?.description ?? localize(pkg.description)));
  if (pkg.requires.length) {
    const required = el('p', tr('Wymaga ', 'Requires '), 'requires');
    pkg.requires.forEach((id, index) => {
      if (index) required.append(', ');
      const dependency = packages.get(anchor(id));
      required.append(dependency ? link(dependency.title, '#' + anchor(id)) : id);
    });
    info.append(required);
  }
  if (pkg.releaseNotes) info.append(el('p', localize(pkg.releaseNotes), 'notes'));

  if (pkg === openfa3d) {
    const gallery = link(tr('Obejrzyj modele 3D', 'Browse 3D models'),
      'https://ender-dev-pl.github.io/openfa-assets/index.html#type=buildings');
    gallery.className = 'download';
    const action = el('p', '', 'package-download');
    action.append(gallery);
    info.append(action, link(tr('Pobierz OpenFA', 'Download OpenFA'),
      'https://github.com/ender-dev-pl/openfa-preview/releases'));
  } else {
    addDownload(info, pkg);
  }
  body.replaceChildren(figure, info);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  closeButton.focus({ preventScroll: true });
}

function addDownload(info, pkg) {
  const size = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 1 })
    .format(pkg.size >= 1000000 ? pkg.size / 1000000 : pkg.size / 1000);
  const label = tr('Pobierz ', 'Download ') + pkg.url.split('/').pop();
  const action = el('p', '', 'package-download');
  const file = link(label, pkg.url);
  file.className = 'download';
  action.append(file, el('small', size + (pkg.size >= 1000000 ? ' MB' : ' kB')));
  info.append(action, link(tr('Jak zainstalować', 'How to install'), '#installation'));
}

function render(catalog) {
  const items = [...catalog.packages];
  for (const extra of [automation, openfa3d]) {
    if (!items.some(pkg => pkg.id === extra.id)) items.push(extra);
  }
  items.sort((a, b) => a.title.localeCompare(b.title, document.documentElement.lang));
  listings.replaceChildren();
  for (const pkg of items) {
    packages.set(anchor(pkg.id), pkg);
    if (!categories.has(pkg.category)) categories.set(pkg.category, pkg.category);
    listings.append(packageEntry(pkg));
  }

  for (const [key, name] of [['', tr('Wszystkie', 'All')], ...categories]) {
    const count = key ? items.filter(pkg => pkg.category === key).length : items.length;
    if (!count) continue;
    const a = link(name, key ? '#category-' + encodeURIComponent(key) : '#all');
    a.dataset.category = key;
    a.append(el('span', count));
    navigation.append(a);
    mobileCategory.add(new Option(name + ' (' + count + ')', key));
  }
  navigation.firstElementChild.setAttribute('aria-current', 'true');
  mobileCategory.disabled = search.disabled = false;
}

function updateLanguageLinks() {
  const params = new URLSearchParams();
  if (search.value) params.set('q', search.value);
  if (selectedCategory && !location.hash.startsWith('#category-')) params.set('category', selectedCategory);
  language.search = params.toString();
  language.hash = location.hash;
  dialog.querySelector('header a').href = language.href;
}

function filter() {
  updateLanguageLinks();
  const term = search.value.trim().toLocaleLowerCase();
  let count = 0;
  for (const row of listings.children) {
    const pkg = packages.get(row.hash.slice(1));
    const details = packageDetails.get(pkg.id);
    const text = [pkg.title, categories.get(pkg.category), pkg.description, localize(pkg.description),
      details?.pl.description, details?.en.description];
    row.hidden = (selectedCategory && selectedCategory !== pkg.category) ||
      !text.join(' ').toLocaleLowerCase().includes(term);
    if (!row.hidden) count++;
  }
  results.hidden = !term;
  results.textContent = count ? tr('Wyniki wyszukiwania: ', 'Search results: ') + count :
    tr('Brak wyników. Spróbuj innej nazwy.', 'No results. Try another name.');
}

function route() {
  let hash;
  try {
    hash = decodeURIComponent(location.hash.slice(1));
  } catch {
    hash = '';
  }
  const pkg = packages.get(hash === 'old-smuggler' ? 'pkg-openfa.smuggler' : hash);
  if (pkg) {
    updateLanguageLinks();
    showDetails(pkg);
    return;
  }
  const wasOpen = dialog.open;
  if (wasOpen) dialog.close();
  if (hash === 'installation') {
    updateLanguageLinks();
    if (!wasOpen || !history.state?.listPosition) document.getElementById(hash).scrollIntoView();
    return;
  }
  selectCategory(hash.startsWith('category-') ? hash.slice(9) : '');
}

function selectCategory(key) {
  selectedCategory = categories.has(key) ? key : '';
  mobileCategory.value = selectedCategory;
  for (const a of navigation.children) {
    if (a.dataset.category === selectedCategory) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  }
  filter();
}

function dismiss() {
  if (history.state?.fromList) {
    history.back();
  } else {
    const target = new URL(location.href);
    target.hash = selectedCategory ? 'category-' + encodeURIComponent(selectedCategory) : '';
    history.replaceState(null, '', target);
    route();
  }
}

async function start() {
  const snapshot = typeof catalogSnapshot !== 'undefined' && validCatalog(catalogSnapshot) ? catalogSnapshot : null;
  let catalog;
  sourceLabel.textContent = tr('Wczytywanie katalogu…', 'Loading catalogue…');
  if (location.protocol !== 'file:') {
    try {
      const response = await fetch('/openfa-updates/catalog.json', {
        mode: 'same-origin', cache: 'no-cache', signal: AbortSignal.timeout(6000)
      });
      if (response.ok) {
        const data = await response.json();
        if (validCatalog(data) && (!snapshot || Number(data.tag.slice(8)) >= Number(snapshot.tag.slice(8)))) {
          catalog = data;
        }
      }
    } catch {
      // The static snapshot also works when Pages is offline.
    }
  }
  const offline = !catalog;
  if (offline) catalog = snapshot;
  if (!catalog) {
    sourceLabel.textContent = tr('Katalog Store jest niedostępny.', 'Store catalogue unavailable.');
    return;
  }
  if (offline) sourceLabel.remove();
  else sourceLabel.textContent = 'OpenFA Store ' + catalog.tag;
  render(catalog);
  const params = new URLSearchParams(location.search);
  search.value = params.get('q') ?? '';
  selectCategory(params.get('category'));
  window.addEventListener('hashchange', route);
  route();
}

search.addEventListener('input', filter);
mobileCategory.addEventListener('change', () => {
  location.hash = mobileCategory.value ? 'category-' + encodeURIComponent(mobileCategory.value) : 'all';
});
navigation.addEventListener('click', event => {
  const catalog = document.querySelector('.catalog');
  if (event.target.closest('a') && catalog.getBoundingClientRect().top < 0) catalog.scrollIntoView();
});

// Treat dependency links as a change of detail within the same dialog.
document.addEventListener('click', event => {
  const a = event.target.closest('.package, .requires a');
  if (!a || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
  event.preventDefault();
  if (dialog.open) history.replaceState(history.state, '', a.hash);
  else {
    if (location.hash === '#installation') history.replaceState({ listPosition: true }, '', location.href);
    history.pushState({ fromList: true }, '', a.hash);
  }
  route();
});
closeButton.addEventListener('click', dismiss);
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  dismiss();
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dismiss();
});
start();
