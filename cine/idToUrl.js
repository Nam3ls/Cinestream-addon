// cine/idToUrl.js

function getCineStreamUrl(imdbId) {
  // YOUR backend / site
  return `http://127.0.0.1:8000/watch/${imdbId}`;
}

module.exports = { getCineStreamUrl };
