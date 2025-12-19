// cine/cinestream.js

const axios = require("axios");
const cheerio = require("cheerio");

/**
 * Equivalent to CineStreamProvider in CloudStream
 * Returns EMBED / SERVER URLs, NOT final videos
 */
async function getEmbedLinks(pageUrl) {
  const res = await axios.get(pageUrl, {
    headers: { "User-Agent": "Mozilla/5.0" }
  });

  const $ = cheerio.load(res.data);
  const servers = new Set();

  // iframe embeds
  $("iframe").each((_, el) => {
    const src = $(el).attr("src");
    if (src && src.startsWith("http")) servers.add(src);
  });

  // data attributes
  $("[data-embed]").each((_, el) => {
    const url = $(el).attr("data-embed");
    if (url) servers.add(url);
  });

  // raw links
  $("a[href]").each((_, el) => {
    const href = $(el).attr("href");
    if (href && href.startsWith("http")) servers.add(href);
  });

  return [...servers];
}

module.exports = { getEmbedLinks };
