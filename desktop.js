(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const node = (tag, text) => {
    const el = document.createElement(tag);
    if (text != null) el.textContent = String(text);
    return el;
  };
  const svgNS = "http://www.w3.org/2000/svg";
  function icon(name) {
    const svg = document.createElementNS(svgNS, "svg");
    const use = document.createElementNS(svgNS, "use");
    svg.classList.add("small-icon");
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", "#" + name);
    svg.append(use);
    return svg;
  }

  const entries = [
    ["profile", "Profile", "pc"],
    ["education", "Education", "books"],
    ["experience", "Experience", "case"],
    ["projects", "Projects", "folder"],
    ["upcoming", "Upcoming", "calendar"],
    ["leadership", "Leadership", "people"],
    ["skills", "Skills", "chip"],
  ];
  const sections = Array.isArray(window.profileSections)
    ? window.profileSections
    : [];
  const shortcuts = new Map();
  const library = new Map();
  const explorer = $("explorer");
  let selected = "profile";
  let opener;
  for (const [id, fallback, image] of entries) {
    const title = sections.find((s) => s?.id === id)?.title || fallback;
    for (const [parent, map] of [
      ["shortcuts", shortcuts],
      ["library", library],
    ]) {
      const button = node("button");
      button.type = "button";
      if (parent === "shortcuts") button.className = "shortcut";
      button.append(icon(image), node("span", title));
      button.addEventListener("click", () => openSection(id, button));
      $(parent).append(button);
      map.set(id, button);
    }
  }

  function openSection(id, trigger) {
    if (!explorer.contains(trigger)) opener = trigger;
    closeStart();
    hideTour(false);
    selected = id;
    const data = sections.find((s) => s?.id === id);
    const title = shortcuts.get(id).textContent;
    const items = Array.isArray(data?.items) ? data.items.filter(Boolean) : [];
    $("crumb").textContent = title;
    for (const [key, button] of library) {
      if (key === id) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    }
    const heading = node("h2", title);
    heading.id = "section-title";
    const content = $("content");
    content.replaceChildren(heading);
    for (const item of items) {
      const group = node("section");
      if (item.title) group.append(node("h3", item.title));
      if (item.meta) {
        const meta = node("p", item.meta);
        meta.className = "meta";
        group.append(meta);
      }
      if (item.body) group.append(node("p", item.body));
      if (item.url) {
        const repo = node("a", "View on GitHub ↗");
        repo.href = item.url;
        repo.setAttribute("aria-label", `${item.title} on GitHub`);
        group.append(repo);
      }
      content.append(group);
    }
    if (!items.length)
      content.append(node("p", "There are no items in this section yet."));
    if (id === "profile") {
      const link = node("a", "View simple profile ↗");
      link.href = "recruiter.html";
      link.target = "_top";
      content.append(link);
    }
    $("statusline").textContent =
      `${items.length} ${items.length === 1 ? "item" : "items"}`;
    explorer.hidden = false;
    setTask(true);
    content.scrollTop = 0;
    content.focus();
  }
  function setTask(open) {
    $("task").setAttribute("aria-expanded", String(open));
    $("task").setAttribute(
      "aria-label",
      (open ? "Minimize" : "Open") + " Portfolio Explorer",
    );
  }
  function hideWindow(reset = false) {
    explorer.hidden = true;
    setTask(false);
    if (reset) {
      selected = "profile";
      setMax(false);
      explorer.style.removeProperty("left");
      explorer.style.removeProperty("top");
    }
    (reset && opener && opener.getClientRects().length
      ? opener
      : $("task")
    ).focus();
  }
  function setMax(on) {
    explorer.classList.toggle("maximized", on);
    $("maximize").setAttribute("aria-label", on ? "Restore size" : "Maximize");
    $("maximize").textContent = on ? "❐" : "□";
  }
  $("minimize").onclick = () => hideWindow();
  $("maximize").onclick = () =>
    setMax(!explorer.classList.contains("maximized"));
  $("close").onclick = () => hideWindow(true);
  $("task").onclick = () =>
    explorer.hidden ? openSection(selected, $("task")) : hideWindow();
  $("show-desktop").onclick = () => {
    closeStart();
    hideTour(false);
    if (!explorer.hidden) hideWindow();
    shortcuts.get(selected).focus();
  };

  const titlebar = explorer.querySelector(".titlebar");
  const compact = matchMedia("(max-width:680px)");
  let drag;
  function position(x, y) {
    const area = explorer.parentElement;
    explorer.style.left = `${Math.max(0, Math.min(x, area.clientWidth - explorer.offsetWidth))}px`;
    explorer.style.top = `${Math.max(0, Math.min(y, area.clientHeight - explorer.offsetHeight))}px`;
  }
  titlebar.onpointerdown = (e) => {
    if (
      e.button !== 0 ||
      e.target.closest("button") ||
      compact.matches ||
      explorer.classList.contains("maximized")
    )
      return;
    drag = {
      id: e.pointerId,
      x: e.clientX - explorer.offsetLeft,
      y: e.clientY - explorer.offsetTop,
    };
    titlebar.setPointerCapture(e.pointerId);
  };
  titlebar.onpointermove = (e) => {
    if (drag?.id === e.pointerId)
      position(e.clientX - drag.x, e.clientY - drag.y);
  };
  titlebar.onlostpointercapture = () => {
    drag = null;
  };
  window.addEventListener("resize", () => {
    if (
      !explorer.hidden &&
      !compact.matches &&
      !explorer.classList.contains("maximized")
    )
      position(explorer.offsetLeft, explorer.offsetTop);
  });

  const panel = $("start-panel");
  function closeStart(restore = false) {
    panel.hidden = true;
    $("menu-toggle").setAttribute("aria-expanded", "false");
    if (restore) $("menu-toggle").focus();
  }
  $("menu-toggle").onclick = () => {
    if (!panel.hidden) return closeStart(true);
    panel.hidden = false;
    $("menu-toggle").setAttribute("aria-expanded", "true");
    $("browse").focus();
  };
  for (const event of ["pointerdown", "focusin"]) {
    document.addEventListener(event, (e) => {
      if (
        !panel.hidden &&
        !panel.contains(e.target) &&
        !$("menu-toggle").contains(e.target)
      )
        closeStart();
    });
  }
  $("browse").onclick = () => openSection("profile", $("start"));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!panel.hidden) closeStart(true);
    else if (!explorer.hidden) hideWindow(true);
    else if (!$("tour").hidden) hideTour(true);
  });

  const stages = [
    [
      "Welcome home",
      "Hello! Welcome to my humble abode! I hope you like this Windows 7 aesthetic because I sure do.",
      "profile",
    ],
    [
      "Behind the scenes",
      "I build backend systems. In one Go streaming engine, I used prefetching and caching to cut batch latency to a fifth of the baseline.",
      "experience",
    ],
    [
      "A different lens",
      "I also train vision models. At Talks.ai, I work on recognizing American Sign Language in video, where the movement between signs matters too.",
      "projects",
    ],
    [
      "Make yourself at home",
      "Select any desktop icon to open its folder. Prefer a single page? Choose Simple profile at the top right. Press the Start orb to replay the tour.",
      null,
    ],
  ];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let step = 0,
    paused = false,
    timer;
  function drawSprite(stage) {
    // A tiny explorer, with a different prop for each stop on the tour.
    const pixels = [
      "      hhhhhh",
      "     hhhhhhhh",
      "     hhsssshh",
      "     hskssks",
      "      ssssss",
      "       ssss",
      "     tttttttt",
      "    ttcttttctt",
      "    sscttttcss",
      "    ssccccccss",
      "      cccccc",
      "      ccccc c",
      "      bbb bbb",
    ];
    const colors = {
      h: "#4e3734",
      s: "#f2bc89",
      k: "#282b36",
      t: "#e6f7ff",
      c: "#326ea4",
      b: "#3f4254",
    };
    const svg = $("sprite");
    svg.replaceChildren();
    function rect(x, y, w, h, color) {
      const r = document.createElementNS(svgNS, "rect");
      for (const [attr, val] of Object.entries({
        x,
        y,
        width: w,
        height: h,
        fill: color,
      }))
        r.setAttribute(attr, val);
      svg.append(r);
    }
    pixels.forEach((row, y) =>
      Array.from(row).forEach((pixel, x) => {
        if (colors[pixel]) rect(x + 1, y + 6, 1, 1, colors[pixel]);
      }),
    );
    if (stage === 0) {
      rect(15, 12, 2, 2, colors.t);
      rect(16, 10, 2, 3, colors.s);
    }
    if (stage === 1) {
      rect(8, 13, 9, 5, "#395368");
      rect(9, 14, 7, 3, "#93d9e8");
      rect(7, 18, 11, 1, "#728a9c");
    }
    if (stage === 2) {
      rect(7, 9, 8, 2, "#27465c");
      rect(8, 9, 2, 2, "#8de7ff");
      rect(12, 9, 2, 2, "#8de7ff");
    }
    if (stage === 3) {
      rect(12, 13, 3, 1, "#cea03c");
      rect(12, 14, 6, 4, "#ffd46c");
    }
  }
  function schedule() {
    clearTimeout(timer);
    if (
      !$("tour").hidden &&
      !paused &&
      !document.hidden &&
      step < stages.length - 1
    ) {
      timer = setTimeout(() => {
        step++;
        paintTour();
      }, 10500);
    }
  }
  function paintTour() {
    const [title, speech, spot] = stages[step];
    $("tour-step").textContent = `DESKTOP TOUR  /  0${step + 1} OF 04`;
    $("tour-title").textContent = title;
    $("speech").textContent = speech;
    drawSprite(step);
    $("sprite").classList.toggle(
      "paused",
      paused || step === stages.length - 1,
    );
    $("dots").replaceChildren(
      ...stages.map((_, i) => {
        const dot = node("i");
        if (i === step) dot.className = "current";
        return dot;
      }),
    );
    for (const [id, button] of shortcuts)
      button.classList.toggle("spotlight", id === spot);
    const last = step === stages.length - 1;
    if (last && document.activeElement === $("pause")) $("next").focus();
    $("pause").hidden = last;
    $("pause").textContent = paused ? "Play" : "Pause";
    $("next").textContent = last ? "Done" : "Next ›";
    schedule();
  }
  function hideTour(restore) {
    clearTimeout(timer);
    $("tour").hidden = true;
    shortcuts.forEach((button) => button.classList.remove("spotlight"));
    if (restore) $("start").focus();
  }
  function startTour(replay) {
    step = 0;
    paused = reduced.matches;
    $("tour").hidden = false;
    paintTour();
    if (replay) $("next").focus();
  }
  $("start").onclick = $("replay").onclick = () => {
    closeStart();
    if (!explorer.hidden) hideWindow();
    startTour(true);
  };
  $("next").onclick = () => {
    if (step === stages.length - 1) return hideTour(true);
    step++;
    paintTour();
  };
  $("pause").onclick = () => {
    paused = !paused;
    paintTour();
  };
  $("dismiss").onclick = () => hideTour(true);
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", () => {
    if (reduced.matches && !$("tour").hidden) {
      paused = true;
      paintTour();
    }
  });
  function tick() {
    const now = new Date();
    $("clock").dateTime = now.toISOString();
    $("clock").textContent =
      `${now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}\n${now.toLocaleDateString()}`;
  }
  tick();
  setInterval(tick, 15000);
  startTour(false);
})();
