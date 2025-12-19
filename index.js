// index.js

const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");
const { getCineStreamUrl } = require("./cine/idToUrl");
const { getEmbedLinks } = require("./cine/cinestream");
const { resolve } = require("./extractors");

process.on("unhandledRejection", console.error);

const builder = new addonBuilder({
  id: "org.cinestream.full",
  version: "1.0.0",
  name: "CineStream (CloudStream style)",
  description: "CineStream-like provider + extractor addon",
  resources: ["meta", "stream"],
  types: ["movie"],
  idPrefixes: ["tt"]
});

/* META */
builder.defineMetaHandler(async ({ id, type }) => ({
  meta: {
    id,
    type,
    name: "CineStream Movie",
    poster: "https://via.placeholder.com/300x450"
  }
}));

/* STREAM */
builder.defineStreamHandler(async ({ id }) => {
  const pageUrl = getCineStreamUrl(id);
  if (!pageUrl) return { streams: [] };

  const servers = await getEmbedLinks(pageUrl);
  const streams = [];

  for (const server of servers) {
    const extracted = await resolve(server);
    if (Array.isArray(extracted)) {
      streams.push(...extracted);
    }
  }

  return { streams };
});

/* SERVER */
serveHTTP(builder.getInterface(), { port: 7000 });
console.log("✅ CineStream addon running on http://127.0.0.1:7000");
