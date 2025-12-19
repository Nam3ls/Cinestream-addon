// extractors/index.js

const { extractJWPlayer } = require("./jwplayer");
const { extractHLS } = require("./hls");
const { extractGeneric } = require("./generic");

/**
 * Order matters (same as CloudStream)
 */
const extractors = [
  {
    match: /jwplayer|player/i,
    handler: extractJWPlayer
  },
  {
    match: /\.m3u8/i,
    handler: extractHLS
  }
];

async function resolve(serverUrl) {
  for (const ex of extractors) {
    if (ex.match.test(serverUrl)) {
      return await ex.handler(serverUrl);
    }
  }

  // fallback
  return await extractGeneric(serverUrl);
}

module.exports = { resolve };
