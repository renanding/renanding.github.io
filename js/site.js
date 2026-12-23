/* Builds the gallery and artwork pages from ARTWORKS (js/artworks.js). */

const COLUMNS = 3;

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value !== undefined) node.setAttribute(key, value);
  }
  node.append(...children);
  return node;
}

function image(item, attrs = {}) {
  return el("img", {
    src: item.image, alt: item.alt || "",
    width: item.width, height: item.height, ...attrs,
  });
}

const pageFor = (work) => `artwork.html?work=${encodeURIComponent(work.id)}`;

/* Gallery ----------------------------------------------------------
   Works are dealt left to right into three columns, and each keeps its
   own proportions. Positions are written as CSS calc() so the layout
   scales by itself, while the HTML (and so the Tab key) keeps the order
   of the list. */

function layOutGallery(gallery) {
  const columns = Array.from({ length: COLUMNS }, () => ({ ratio: 0, gaps: 0 }));

  [...gallery.children].forEach((link, i) => {
    const img = link.querySelector("img");
    const w = img.naturalWidth || Number(img.getAttribute("width")) || 1;
    const h = img.naturalHeight || Number(img.getAttribute("height")) || 1;
    const column = columns[i % COLUMNS];
    link.style.setProperty("--column", i % COLUMNS);
    link.style.setProperty("--above", column.ratio);
    link.style.setProperty("--gaps", column.gaps);
    link.style.setProperty("--ratio", h / w);
    column.ratio += h / w;
    column.gaps += 1;
  });

  const heights = columns.map(({ ratio, gaps }) =>
    `calc(var(--col) * ${ratio} + var(--gutter) * ${Math.max(gaps - 1, 0)})`);
  gallery.style.height = `max(${heights.join(", ")})`;
}

function renderGallery(gallery) {
  ARTWORKS.forEach((work, i) => {
    const img = image(work, { loading: i < COLUMNS * 2 ? "eager" : "lazy" });
    img.addEventListener("load", () => layOutGallery(gallery));
    gallery.append(
      el("a", { class: "piece", id: work.id, href: pageFor(work), "aria-label": `${work.title}. ${work.alt || ""}` },
        img,
        el("span", { class: "piece-title", "aria-hidden": "true" }, work.title)));
  });
  layOutGallery(gallery);
}

/* Artwork page ----------------------------------------------------- */

function renderArtwork(main) {
  const id = new URLSearchParams(location.search).get("work");
  const index = ARTWORKS.findIndex((work) => work.id === id);

  if (index === -1) {
    main.append(
      el("div", { class: "artwork-info" },
        el("h1", {}, "Artwork not found"),
        el("p", {}, el("a", { class: "text-link", href: "index.html" }, "Back to work"))));
    return;
  }

  const work = ARTWORKS[index];
  const previous = ARTWORKS[index - 1];
  const next = ARTWORKS[index + 1];
  document.title = `${work.title} | Rena`;

  main.append(
    el("div", { class: "artwork-image" }, image(work)),
    el("div", { class: "artwork-info" },
      el("h1", {}, work.title),
      el("dl", {},
        ...[["Year", work.year], ["Medium", work.medium], ["Dimensions", work.dimensions]]
          .filter(([, value]) => value)
          .map(([label, value]) => el("div", {}, el("dt", {}, label), el("dd", {}, value)))),
      ...(work.description ? [el("p", { class: "description" }, work.description)] : [])));

  if (work.details?.length) {
    main.append(
      el("section", { class: "artwork-details", "aria-label": "Detail and process images" },
        ...work.details.map((detail) =>
          el("figure", {}, image(detail, { loading: "lazy" }),
            ...(detail.caption ? [el("figcaption", {}, detail.caption)] : [])))));
  }

  const step = (label, target, className) => target
    ? el("a", { class: className, href: pageFor(target), rel: className },
        el("span", {}, label), el("strong", {}, target.title))
    : "";
  main.append(
    el("nav", { class: "artwork-nav", "aria-label": "More artwork" },
      step("← Previous", previous, "prev"), step("Next →", next, "next")));
}

const gallery = document.querySelector("[data-gallery]");
const artwork = document.querySelector("[data-artwork]");
if (gallery) renderGallery(gallery);
if (artwork) renderArtwork(artwork);
