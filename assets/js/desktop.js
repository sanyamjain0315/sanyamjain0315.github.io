(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const desktop = $('desktop'), explorer = $('explorer'), tour = $('tour');
  const search = $('search'), results = $('results'), task = $('task');
  const make = (tag, text) => {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    return el;
  };
  function icon(id) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    const use = document.createElementNS(ns, 'use');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', `assets/images/shell.svg#${id}`);
    svg.append(use);
    return svg;
  }

  const images = {profile: 'pc', education: 'books', experience: 'case', projects: 'folder', upcoming: 'calendar', leadership: 'people', skills: 'chip'};
  const profile = window.portfolioProfile;
  const { name, firstName, location, headline, summary, contact, resumes, capabilities, sections, welcome } = profile;
  document.title = `${name} — Portfolio Desktop`;
  $('tour-caption').textContent = `Welcome to ${firstName}’s desktop`;
  const folders = [
    {id: 'bin', title: 'Recycle Bin', image: 'bin', items: []},
    {id: 'profile', title: 'Profile', image: 'pc', items: [
      {title: name, meta: location, body: `${headline.replace(/\n/g, ' ')}\n\n${summary}`},
      ...capabilities,
    ]},
    ...sections.map(section => ({...section, image: images[section.id] || 'folder'})),
    {id: 'resumes', title: 'Résumés', image: 'doc', items: resumes.map(resume => ({...resume, meta: 'PDF document'}))},
    {id: 'contact', title: 'Contact', image: 'mail', items: [
      {title: `Email ${firstName}`, meta: contact.email, url: `mailto:${contact.email}`},
      {title: contact.phone, meta: 'Phone', url: `tel:${contact.phoneHref}`},
      {title: 'GitHub', url: contact.github},
      {title: 'LinkedIn', url: contact.linkedin},
    ]},
  ];
  const home = {id: 'home', title: 'Portfolio', image: 'explorer', items: folders};
  const directory = new Map([home, ...folders].map(f => [f.id, f]));
  let history = [home.id], cursor = 0, sorted = false, detailed = true;
  let opener = task, desktopRestore = null;

  function folderButton(folder, className) {
    const button = make('button');
    button.className = className;
    button.append(icon(folder.image), make('span', folder.title));
    button.dataset.folder = folder.id;
    button.onclick = () => openFolder(folder.id, button);
    return button;
  }
  for (const folder of folders) $('shortcuts').append(folderButton(folder, 'shortcut'));
  for (const folder of [home, ...folders]) $('library').append(folderButton(folder, 'nav-folder'));

  function render() {
    const folder = directory.get(history[cursor]);
    const atHome = folder === home;
    $('crumb').textContent = atHome ? '' : `› ${folder.title}`;
    $('root-crumb').disabled = atHome;
    $('folder-title').textContent = folder.title;
    search.placeholder = `Search ${folder.title}`;
    search.setAttribute('aria-label', search.placeholder);
    $('back').disabled = cursor === 0;
    $('forward').disabled = cursor === history.length - 1;
    for (const button of $('library').children) {
      if (button.dataset.folder === folder.id) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
    const query = search.value.trim().toLocaleLowerCase();
    const matches = folder.items.filter(item =>
      [item.title, item.meta, item.body].some(text => text?.toLocaleLowerCase().includes(query)));
    if (sorted) matches.sort((a, b) => a.title.localeCompare(b.title));
    const list = $('items');
    list.replaceChildren();
    for (const item of matches) {
      if (atHome) {
        const row = folderButton(item, 'folder-row');
        if (detailed) row.append(make('small', 'File folder'));
        list.append(row);
      } else {
        const row = make('section'), heading = make('h3');
        if (item.url) {
          const link = make('a', item.title);
          link.href = item.url;
          if (folder.id === 'resumes') { link.target = '_blank'; link.rel = 'noopener'; }
          heading.append(link);
        } else heading.textContent = item.title;
        row.append(heading);
        if (detailed && item.meta) {
          const meta = make('p', item.meta);
          meta.className = 'meta';
          row.append(meta);
        }
        if (detailed && item.body) row.append(make('p', item.body));
        list.append(row);
      }
    }
    if (!matches.length) list.append(make('p', query ? 'No items match your search.' : 'This folder is empty.'));
    $('status').textContent = `${matches.length} ${matches.length === 1 ? 'item' : 'items'}`;
    results.scrollTop = 0;
  }
  function setExplorer(visible) {
    explorer.hidden = !visible;
    task.setAttribute('aria-expanded', String(visible));
    task.setAttribute('aria-label', `${visible ? 'Minimize' : 'Open'} Portfolio Explorer`);
    if (visible) { constrainPosition(); results.focus(); }
  }
  function openFolder(id, trigger) {
    if (!explorer.contains(trigger)) opener = trigger;
    forgetDesktop();
    hideTour();
    if (history[cursor] !== id) {
      history.splice(cursor + 1, Infinity, id);
      cursor++;
    }
    search.value = '';
    render();
    setExplorer(true);
  }
  function traverse(delta) {
    cursor += delta;
    search.value = '';
    render();
    results.focus();
  }
  $('back').onclick = () => traverse(-1);
  $('forward').onclick = () => traverse(1);
  $('root-crumb').onclick = () => openFolder(home.id, $('root-crumb'));
  search.oninput = render;
  $('sort').onclick = () => {
    sorted = !sorted;
    $('sort').setAttribute('aria-pressed', String(sorted));
    render();
  };
  $('details').onclick = () => {
    detailed = !detailed;
    $('details').setAttribute('aria-pressed', String(detailed));
    render();
  };
  function minimize() { setExplorer(false); task.focus(); }
  function maximize(on) {
    explorer.classList.toggle('maximized', on);
    const button = $('maximize');
    button.textContent = on ? '❐' : '□';
    button.title = on ? 'Restore size' : 'Maximize';
    button.setAttribute('aria-label', button.title);
    constrainPosition();
  }
  function closeExplorer() {
    setExplorer(false);
    history = [home.id]; cursor = 0; search.value = '';
    maximize(false);
    explorer.style.removeProperty('top'); explorer.style.removeProperty('left');
    render(); opener.focus();
  }
  $('minimize').onclick = minimize;
  $('maximize').onclick = () => maximize(!explorer.classList.contains('maximized'));
  $('close').onclick = closeExplorer;
  task.onclick = () => {
    if (!explorer.hidden) return minimize();
    forgetDesktop(); hideTour(); opener = task; setExplorer(true);
  };
  $('resumes-pin').onclick = e => openFolder('resumes', e.currentTarget);
  $('contact-pin').onclick = e => openFolder('contact', e.currentTarget);

  const handle = $('drag-handle');
  let drag = null;
  function position(x, y) {
    explorer.style.left = `${Math.max(0, Math.min(x, desktop.clientWidth - explorer.offsetWidth))}px`;
    explorer.style.top = `${Math.max(0, Math.min(y, desktop.clientHeight - explorer.offsetHeight))}px`;
  }
  function constrainPosition() {
    if (!explorer.hidden && explorer.style.left && !explorer.classList.contains('maximized'))
      position(explorer.offsetLeft, explorer.offsetTop);
  }
  handle.onpointerdown = e => {
    if (e.button !== 0 || e.target.closest('button') || explorer.classList.contains('maximized')) return;
    drag = {id: e.pointerId, x: e.clientX - explorer.offsetLeft, y: e.clientY - explorer.offsetTop};
    handle.setPointerCapture(e.pointerId);
  };
  handle.onpointermove = e => {
    if (drag?.id === e.pointerId) position(e.clientX - drag.x, e.clientY - drag.y);
  };
  handle.onlostpointercapture = () => { drag = null; };
  handle.ondblclick = e => { if (!e.target.closest('button')) $('maximize').click(); };
  window.addEventListener('resize', constrainPosition);

  const stages = welcome;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let step = 0, paused = reduced.matches, timer;
  function schedule() {
    clearTimeout(timer);
    if (!tour.hidden && !document.hidden && !paused && step < stages.length - 1)
      timer = setTimeout(() => { step++; paintTour(); }, 10500);
  }
  function paintTour() {
    const { title, body, prop } = stages[step];
    $('tour-title').textContent = title;
    $('speech').textContent = body;
    tour.dataset.prop = prop || '';
    const last = step === stages.length - 1;
    tour.classList.toggle('paused', paused || last);
    if (last && document.activeElement === $('pause')) $('next').focus();
    $('pause').hidden = last;
    $('pause').textContent = paused ? 'Play' : 'Pause';
    $('next').textContent = last ? 'Done' : 'Next ›';
    schedule();
  }
  function hideTour(restore = false) {
    tour.hidden = true;
    clearTimeout(timer);
    if (restore) $('start').focus();
  }
  function startTour() {
    forgetDesktop(); setExplorer(false);
    step = 0; paused = reduced.matches; tour.hidden = false;
    paintTour(); $('next').focus();
  }
  $('start').onclick = startTour;
  $('pause').onclick = () => { paused = !paused; paintTour(); };
  $('next').onclick = () => {
    if (step === stages.length - 1) return hideTour(true);
    step++; paintTour();
  };
  $('dismiss').onclick = () => hideTour(true);
  reduced.addEventListener('change', () => { if (reduced.matches) { paused = true; paintTour(); } });
  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!tour.hidden) hideTour(true);
    else if (!explorer.hidden) {
      if (e.target === search && search.value) { e.preventDefault(); search.value = ''; render(); }
      else closeExplorer();
    }
  });

  const peek = $('show-desktop');
  function forgetDesktop() {
    desktopRestore = null;
    peek.setAttribute('aria-pressed', 'false');
    peek.title = 'Show desktop'; peek.setAttribute('aria-label', peek.title);
  }
  peek.onclick = () => {
    if (desktopRestore) {
      if (desktopRestore === tour) { tour.hidden = false; paintTour(); $('next').focus(); }
      else setExplorer(true);
      forgetDesktop();
    } else if (!tour.hidden || !explorer.hidden) {
      desktopRestore = tour.hidden ? explorer : tour;
      hideTour(); setExplorer(false);
      peek.setAttribute('aria-pressed', 'true');
      peek.title = 'Restore window'; peek.setAttribute('aria-label', peek.title);
      peek.focus();
    }
  };
  function tick() {
    const now = new Date();
    $('clock').dateTime = now.toISOString();
    $('clock').textContent = `${now.toLocaleTimeString([], {hour: 'numeric', minute: '2-digit'})}\n${now.toLocaleDateString()}`;
  }
  tick(); setInterval(tick, 15000);
  render(); startTour();
})();
