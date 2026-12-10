/* MiniWeb gallery: reads miniweb.json and lists every project as a card.
   Search and category choices are kept in the address bar (?q=clock&category=Time),
   so coming back from a project, or sharing a link, keeps the same view. */

(() => {
  /* how tech names from miniweb.json read on a card; anything else shows as written */
  const TECH_LABELS = {
    html5: "HTML",
    css3: "CSS",
    javascript: "JS",
    typescript: "TS",
    react: "React",
    nodejs: "Node.js",
    python: "Python",
    tailwindcss: "Tailwind",
    sass: "Sass",
    bootstrap: "Bootstrap",
  };

  const search = document.getElementById("search");
  const status = document.getElementById("status");
  const grid = document.getElementById("grid");
  const range = document.getElementById("range");

  const dropdown = document.getElementById("category");
  const dropdownButton = dropdown.querySelector(".dropdown-button");
  const dropdownValue = dropdown.querySelector(".dropdown-value");
  const dropdownList = dropdown.querySelector(".dropdown-list");

  let projects = [];

  /* the dropdown's entries as { value, label, node }, "all" first */
  let categories = [];
  let categoryValue = "all";
  let activeIndex = 0;

  const pad = (n) => String(n).padStart(2, "0");
  const techLabel = (name) => TECH_LABELS[name] ?? name;
  const plural = (n) => `${n} project${n === 1 ? "" : "s"}`;

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  /* everything a search can match on, lower-cased once */
  const searchText = (project) =>
    [project.title, project.description, project.category, pad(project.id), ...project.tech.map(techLabel)]
      .join(" ")
      .toLowerCase();

  /* ________ Address bar ________ */
  const readUrl = () => {
    const params = new URLSearchParams(location.search);
    return { query: params.get("q") ?? "", category: params.get("category") ?? "all" };
  };

  const writeUrl = () => {
    const params = new URLSearchParams();
    if (search.value.trim()) params.set("q", search.value.trim());
    if (categoryValue !== "all") params.set("category", categoryValue);

    const query = params.toString();
    history.replaceState(null, "", query ? `?${query}` : location.pathname);
  };

  /* ________ Category dropdown ________ */
  const isOpen = () => !dropdownList.hidden;

  /* highlights an option for the keyboard and mouse, without choosing it yet */
  const setActive = (index) => {
    activeIndex = (index + categories.length) % categories.length;

    categories.forEach((entry, i) => entry.node.classList.toggle("is-active", i === activeIndex));
    dropdownList.setAttribute("aria-activedescendant", categories[activeIndex].node.id);
    categories[activeIndex].node.scrollIntoView({ block: "nearest" });
  };

  const openDropdown = () => {
    dropdownList.hidden = false;
    dropdown.classList.add("is-open");
    dropdownButton.setAttribute("aria-expanded", "true");

    setActive(Math.max(0, categories.findIndex((entry) => entry.value === categoryValue)));
    dropdownList.focus();
  };

  const closeDropdown = ({ returnFocus = true } = {}) => {
    if (!isOpen()) return;

    dropdownList.hidden = true;
    dropdown.classList.remove("is-open");
    dropdownButton.setAttribute("aria-expanded", "false");

    if (returnFocus) dropdownButton.focus();
  };

  /* shows a category as chosen; an unknown one, say from an old link, falls back to all */
  const setCategory = (value) => {
    categoryValue = categories.some((entry) => entry.value === value) ? value : "all";

    const chosen = categories.find((entry) => entry.value === categoryValue);
    if (chosen) dropdownValue.textContent = chosen.label;

    categories.forEach((entry) => entry.node.setAttribute("aria-selected", String(entry.value === categoryValue)));
  };

  const chooseCategory = (value) => {
    setCategory(value);
    closeDropdown();
    update();
  };

  const buildDropdown = () => {
    const counts = new Map();
    projects.forEach((project) => {
      if (project.category) counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
    });

    const entries = [
      { value: "all", label: "All projects", count: projects.length },
      ...[...counts.keys()]
        .sort((a, b) => a.localeCompare(b))
        .map((name) => ({ value: name, label: name, count: counts.get(name) })),
    ];

    categories = entries.map((entry, i) => {
      const node = element("li", "dropdown-option");
      node.id = `category-option-${i}`;
      node.setAttribute("role", "option");
      node.append(element("span", "", entry.label), element("span", "dropdown-count", String(entry.count)));

      node.addEventListener("click", () => chooseCategory(entry.value));
      node.addEventListener("mousemove", () => {
        if (activeIndex !== i) setActive(i);
      });

      return { ...entry, node };
    });

    dropdownList.replaceChildren(...categories.map((entry) => entry.node));
  };

  dropdownButton.addEventListener("click", () => (isOpen() ? closeDropdown() : openDropdown()));

  /* the arrow keys open the list from the button, like a normal select */
  dropdownButton.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openDropdown();
    }
  });

  dropdownList.addEventListener("keydown", (event) => {
    switch (event.key) {
      case "ArrowDown":
        setActive(activeIndex + 1);
        break;
      case "ArrowUp":
        setActive(activeIndex - 1);
        break;
      case "Home":
        setActive(0);
        break;
      case "End":
        setActive(categories.length - 1);
        break;
      case "Enter":
      case " ":
        chooseCategory(categories[activeIndex].value);
        break;
      case "Escape":
        closeDropdown();
        break;
      case "Tab":
        closeDropdown({ returnFocus: false });
        return;
      default: {
        /* typing a letter jumps to the next category starting with it */
        if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;

        const letter = event.key.toLowerCase();
        for (let step = 1; step <= categories.length; step++) {
          const index = (activeIndex + step) % categories.length;
          if (categories[index].label.toLowerCase().startsWith(letter)) {
            setActive(index);
            break;
          }
        }
      }
    }

    event.preventDefault();
  });

  /* clicking or tabbing anywhere else closes the list */
  document.addEventListener("mousedown", (event) => {
    if (isOpen() && !dropdown.contains(event.target)) closeDropdown({ returnFocus: false });
  });

  dropdown.addEventListener("focusout", (event) => {
    if (isOpen() && !dropdown.contains(event.relatedTarget)) closeDropdown({ returnFocus: false });
  });

  /* ________ Cards ________ */
  const buildCard = (project) => {
    const card = element("a", "card");
    card.href = `${encodeURIComponent(project.folder)}/`;

    const thumb = element("div", "card-thumb");
    const img = element("img");
    img.src = `thumbnails/${encodeURIComponent(project.thumbnail ?? `${project.folder}.png`)}`;
    /* the title sits right under the image, so the image itself needs no description */
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 640;
    img.height = 360;
    thumb.append(img);

    const body = element("div", "card-body");

    const top = element("div", "card-top");
    top.append(element("span", "card-number", pad(project.id)));
    if (project.category) top.append(element("span", "card-tag", project.category));

    const foot = element("div", "card-foot");
    foot.append(element("span", "card-tech", project.tech.map(techLabel).join(" · ")));

    const open = element("span", "card-open", "Open project ");
    open.append(element("span", "", "↗"));
    foot.append(open);

    body.append(top, element("h2", "card-title", project.title), element("p", "card-desc", project.description), foot);
    card.append(thumb, body);

    return card;
  };

  /* ________ Filtering ________ */
  const render = () => {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);

    const shown = projects.filter(
      (project) =>
        (categoryValue === "all" || project.category === categoryValue) &&
        words.every((word) => project.searchText.includes(word))
    );

    grid.replaceChildren(...shown.map((project) => project.card));

    const filtered = words.length > 0 || categoryValue !== "all";
    status.textContent = filtered ? `Showing ${shown.length} of ${plural(projects.length)}` : plural(projects.length);

    if (shown.length === 0) {
      const empty = element("div", "notice");
      empty.append(element("p", "", "No projects match that search."));

      const clear = element("button", "", "Clear search and category");
      clear.type = "button";
      clear.addEventListener("click", () => {
        search.value = "";
        setCategory("all");
        update();
        search.focus();
      });
      empty.append(clear);

      grid.replaceChildren(empty);
    }
  };

  const update = () => {
    render();
    writeUrl();
  };

  /* ________ Loading ________ */
  const showError = () => {
    const box = element("div", "notice");

    if (location.protocol === "file:") {
      /* browsers block reading miniweb.json from a page opened straight from disk */
      box.innerHTML =
        "The project list can't load from a file opened directly.<br />" +
        "Run <code>python -m http.server</code> in this folder, then open <code>http://localhost:8000</code>.";
    } else {
      box.textContent = "The project list couldn't be loaded. Please refresh the page to try again.";
    }

    status.textContent = "";
    grid.replaceChildren(box);
  };

  const load = async () => {
    try {
      /* no-cache still uses the browser's copy, but checks with the server first,
         so a fresh push shows up on the next visit */
      const response = await fetch("miniweb.json", { cache: "no-cache" });
      if (!response.ok) throw new Error(`miniweb.json: ${response.status}`);

      const data = await response.json();

      projects = data.miniwebs.map((project) => {
        const item = { ...project, tech: project.tech ?? [] };
        item.searchText = searchText(item);
        item.card = buildCard(item);
        return item;
      });

      if (projects.length > 0) {
        range.textContent = `${plural(projects.length)} · ${pad(projects[0].id)} to ${pad(projects.at(-1).id)}`;
        range.hidden = false;
      }

      buildDropdown();

      const saved = readUrl();
      search.value = saved.query;
      setCategory(saved.category);

      render();
    } catch (error) {
      console.error(error);
      showError();
    }
  };

  search.addEventListener("input", update);

  /* ________ Theme ________
     until a visitor picks a theme the page follows their system, live.
     the key is named for this site because every GitHub Pages site under the
     same account shares one storage area */
  const THEME_KEY = "miniweb-theme";
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const storage = {
    get: () => {
      try {
        return localStorage.getItem(THEME_KEY);
      } catch {
        return null;
      }
    },
    set: (value) => {
      try {
        if (value) localStorage.setItem(THEME_KEY, value);
        else localStorage.removeItem(THEME_KEY);
      } catch {
        /* private browsing can block storage, the toggle still works for this visit */
      }
    },
  };

  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    /* the browser's own toolbar colour on phones follows the page */
    themeColor?.setAttribute("content", getComputedStyle(document.body).getPropertyValue("--paper").trim());
  };

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);

    /* switching back to the system's own theme hands control back to the system */
    const system = systemDark.matches ? "dark" : "light";
    storage.set(next === system ? null : next);
  });

  systemDark.addEventListener("change", (event) => {
    if (!storage.get()) applyTheme(event.matches ? "dark" : "light");
  });

  applyTheme(document.documentElement.dataset.theme ?? "light");

  /* "/" jumps to the search box, as on many sites, unless you are already typing or in the list */
  document.addEventListener("keydown", (event) => {
    const busy = event.target instanceof HTMLElement && event.target.closest("input, textarea, [role='listbox']");
    if (event.key === "/" && !busy && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      search.focus();
    }
  });

  load();
})();
