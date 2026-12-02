module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/play": "play" });

  const newest = (a, b) => b.date - a.date;
  for (const name of ["writing", "art", "games", "shop"]) {
    eleventyConfig.addCollection(name, (c) =>
      c.getFilteredByGlob(`src/${name}/*.md`).sort(newest));
  }

  const json = (v) =>
    JSON.stringify(v).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, "");
  const month = (d) =>
    d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

  eleventyConfig.addFilter("writingJSON", (items) =>
    json(items.map((i) => ({
      title: i.data.title || "Untitled",
      kind: i.data.kind || "",
      date: month(i.date),
      excerpt: i.data.excerpt || "",
      body: i.templateContent || "",
    }))));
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
