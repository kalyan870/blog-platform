// Vercel's Node runtime loads this function as CommonJS. Keep the Express app
// itself as ESM, but load it dynamically so the runtime does not translate an
// ESM re-export into `require()` (which crashes with ERR_REQUIRE_ESM).
module.exports = async function handler(request, response) {
  const { default: app } = await import('../server/index.js');
  return app(request, response);
};
