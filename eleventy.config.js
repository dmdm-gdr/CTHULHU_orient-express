module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/img");

  // Collezione ordinata per numero di sessione e data
  eleventyConfig.addCollection("diari", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/diari/*.md").sort((a, b) => {
      return (a.data.sessione || 0) - (b.data.sessione || 0);
    });
  });

  return {
    dir: {
      input: "src",
      output: "_site"
    }
  };
};
