const path = require("path");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/play": "play" });
  for (const f of ["favicon.svg", "favicon.ico", "favicon-32.png", "apple-touch-icon.png"]) {
    eleventyConfig.addPassthroughCopy({ [`src/${f}`]: f });
  }

  const newest = (a, b) => b.date - a.date;
  for (const name of ["writing", "projects", "art", "games", "shop"]) {
    eleventyConfig.addCollection(name, (c) =>
      c.getFilteredByGlob(`src/${name}/*.md`).sort(newest));
  }

  const json = (v) =>
    JSON.stringify(v).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, "");
  const month = (d) =>
    d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

  // Writing projects (categories). A piece's `project` field holds the
  // project's file path from Pages CMS (e.g. src/projects/my-book.md).
  const slugOf = (v) => (v ? path.basename(String(v)).replace(/\.md$/, "") : "");
  const projectOf = (piece, projects) => {
    const v = piece.data.project;
    if (!v) return null;
    return projects.find((p) => p.fileSlug === slugOf(v) || p.data.title === v) || null;
  };
  const inOrder = (a, b) =>
    (a.data.order ?? Infinity) - (b.data.order ?? Infinity) || a.date - b.date;
  const piecesIn = (pieces, project) =>
    pieces.filter((i) => projectOf(i, [project])).sort(inOrder);
  const pieceUrl = (piece, projects) => {
    const p = projectOf(piece, projects);
    return `/writing/${p ? p.fileSlug : "other"}/${piece.fileSlug}/`;
  };
  const kindDate = (i) => [i.data.kind, month(i.date)].filter(Boolean).join(", ");

  eleventyConfig.addFilter("projectOf", projectOf);
  eleventyConfig.addFilter("piecesIn", piecesIn);
  eleventyConfig.addFilter("pieceUrl", pieceUrl);
  eleventyConfig.addFilter("kindDate", kindDate);
  eleventyConfig.addFilter("year", () => new Date().getFullYear());
  eleventyConfig.addFilter("neighbors", (piece, list) => {
    const i = list.findIndex((x) => x.inputPath === piece.inputPath);
    return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null };
  });
  // Home page Writing list: projects first, then pieces not in a project.
  eleventyConfig.addFilter("writingIndexJSON", (projects, pieces) =>
    json([
      ...projects.map((p) => {
        const n = piecesIn(pieces, p).length;
        return {
          title: p.data.title || "Untitled",
          meta: [p.data.kind, `${n} ${n === 1 ? "piece" : "pieces"}`].filter(Boolean).join(", "),
          excerpt: p.data.description || "",
          url: `/writing/${p.fileSlug}/`,
        };
      }),
      ...pieces.filter((i) => !projectOf(i, projects)).map((i) => ({
        title: i.data.title || "Untitled",
        meta: kindDate(i),
        excerpt: i.data.excerpt || "",
        url: pieceUrl(i, projects),
      })),
    ]));
  eleventyConfig.addFilter("artJSON", (items) =>
    json(items.map((i) => ({
      title: i.data.title || "Untitled",
      medium: i.data.medium || "",
      year: i.data.year || "",
      image: i.data.image || "",
    }))));
  eleventyConfig.addFilter("gamesJSON", (items) =>
    json(items.map((i) => ({
      title: i.data.title || "Untitled",
      blurb: i.data.blurb || "",
      play: i.data.play || "",
      dl: i.data.download || "",
      cover: i.data.cover || "",
    }))));

  eleventyConfig.addFilter("shopJSON", (items) =>
    json(items.map((i) => ({
      title: i.data.title || "Untitled",
      price: i.data.price == null ? "" : String(i.data.price),
      blurb: i.data.blurb || "",
      image: i.data.image || "",
      buy: i.data.buy || "",
      label: i.data.button || "",
    }))));

  return { dir: { input: "src", output: "_site" } };
};
