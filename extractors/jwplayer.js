// extractors/jwplayer.js

const axios = require("axios");

/**
 * Handles JWPlayer-style embeds
 */
async function extractJWPlayer(url) {
  const res = await axios.get(url, {
    headers: { "User-Agent": "Mozilla/5.0" }
  });

  const text = res.data;
  const streams = [];
  const seen = new Set();

  const regex = /"file"\s*:\s*"(https?:\/\/[^"]+)"/g;
  let m;

  while ((m = regex.exec(text))) {
    const videoUrl = m[1];
    if (seen.has(videoUrl)) continue;
    seen.add(videoUrl);

    streams.push({
      title: "CineStream • JWPlayer",
      url: videoUrl,
      type: "direct",
      quality: videoUrl.includes("1080") ? "1080p" : "HD",
      contentType: videoUrl.includes(".m3u8")
        ? "application/x-mpegURL"
        : "video/mp4",
      infoHash: null,
      behaviorHints: { bingeGroup: "cinestream" }
    });
  }

  return streams;
}

module.exports = { extractJWPlayer };
