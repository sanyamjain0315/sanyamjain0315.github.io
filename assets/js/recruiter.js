(() => {
  const $ = id => document.getElementById(id);
  const { name, firstName, initials, location, headline, summary, contact, resumes, capabilities, sections } = window.portfolioProfile;
  const siteRoot = new URL('../', document.baseURI);
  const order = ['upcoming', 'experience', 'projects', 'education', 'leadership', 'skills'];
  const orderedSections = [...order.map(id => sections.find(section => section.id === id)).filter(Boolean),
    ...sections.filter(section => !order.includes(section.id))];

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function anchor(text, url) {
    const link = element('a', text);
    link.href = url;
    return link;
  }

  document.title = `${name} — Engineering portfolio`;
  $('monogram').textContent = initials;
  $('monogram').title = name;
  $('greeting').textContent = `Hi, I’m ${firstName}.`;
  $('headline').textContent = headline;
  $('summary').textContent = summary;
  const emailUrl = `mailto:${contact.email}`;
  $('header-email').href = emailUrl;
  $('header-email').setAttribute('aria-label', `Email ${name}`);
  $('contact-address').append(element('strong', name), ` · ${location}`, element('br'), anchor(contact.email, emailUrl));
  $('contact-links').append(
    anchor(contact.phone, `tel:${contact.phoneHref}`),
    anchor('GitHub', contact.github),
    anchor('LinkedIn', contact.linkedin),
  );
  for (const resume of resumes) {
    const link = anchor(resume.title, new URL(resume.url, siteRoot));
    link.append(' ', element('small', 'PDF'));
    $('resumes').append(link);
  }
  const icons = new Map([...$('capability-icons').content.querySelectorAll('[data-icon]')]
    .map(svg => [svg.dataset.icon, svg]));
  for (const capability of capabilities) {
    const card = element('div');
    const icon = icons.get(capability.icon);
    if (icon) card.append(icon.cloneNode(true));
    card.append(element('h3', capability.title), element('p', capability.body));
    $('capability-list').append(card);
  }

  for (const { id, title: label, items } of orderedSections) {
    if (!items?.length) continue;
    const section = element('section', '', 'chapter');
    section.id = id;
    const heading = element('h2', label);
    const entries = element('div', '', 'entries');
    for (const item of items) {
      const article = element('article');
      const title = element('h3', item.title);
      if (item.url) {
        title.replaceChildren(anchor(item.title, new URL(item.url, siteRoot)));
      }
      article.append(title);
      if (id !== 'skills' && item.meta) article.append(element('p', item.meta, 'meta'));
      if (item.body) article.append(element('p', item.body, 'copy'));
      entries.append(article);
    }
    section.append(heading, entries);
    $('work').append(section);
  }
})();
