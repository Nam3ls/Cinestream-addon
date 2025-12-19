// extractors/hls.js

async function extractHLS(url) {
  return [{
    title: "CineStream • HLS",
    url,
    type: "direct",
    quality: "HD",
    contentType: "application/x-mpegURL",
    infoHash: null,
    behaviorHints: { bingeGroup: "cinestream" }
  }];
}

module.exports = { extractHLS };
