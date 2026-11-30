(() => {
  const make = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  const sections = document.querySelector("#sections");
  const contents = document.querySelector("#contents");
  for (const { id, title, items } of window.profileSections) {
    if (id === "profile") {
      document.querySelector("#summary").textContent = items[0].body;
      continue;
    }
    const number = String(contents.children.length + 1).padStart(2, "0");
    const link = make("a", title);
    link.href = `#${id}`;
    const entry = make("li");
    entry.append(link);
    contents.append(entry);

    const section = make("section", undefined, "chapter");
    section.id = id;
    const heading = make("h2", title);
    const label = make("span", number, "number");
    label.setAttribute("aria-hidden", "true");
    heading.prepend(label);
    const list = make("div", undefined, "entries");
    for (const item of items) {
      const article = make("article");
      article.append(
        make("h3", item.title),
        make("p", item.meta, "meta"),
        make("p", item.body, "body-copy"),
      );
      if (item.url) {
        const repo = make("a", "View on GitHub ↗");
        repo.setAttribute("aria-label", `${item.title} on GitHub`);
        repo.href = item.url;
        article.append(repo);
      }
      list.append(article);
    }
    section.append(heading, list);
    sections.append(section);
  }
})();
