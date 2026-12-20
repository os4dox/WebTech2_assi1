const handlers = require('./handlers');
const { sendError } = require('./utils');

const ROUTES = [
  { pattern: /^\/$/, methods: { GET: handlers.getInfo } },
  {
    pattern: /^\/api\/products$/,
    methods: { GET: handlers.listProducts, POST: handlers.createProduct },
  },
  {
    pattern: /^\/api\/products\/(?<id>[^/]+)$/,
    methods: {
      GET: handlers.getProduct,
      PUT: handlers.replaceProduct,
      PATCH: handlers.patchProduct,
      DELETE: handlers.deleteProduct,
    },
  },
];

async function route(req, res) {
  const url = new URL(`http://localhost${req.url.startsWith('/') ? req.url : '/*'}`);
  for (const { pattern, methods } of ROUTES) {
    const match = url.pathname.match(pattern);
    if (!match) continue;
    if (!Object.hasOwn(methods, req.method)) {
      const allow = Object.keys(methods).join(', ');
      sendError(res, 405, 'Method not allowed', undefined, { Allow: allow });
      return;
    }
    await methods[req.method](req, res, { ...match.groups, query: url.searchParams });
    return;
  }
  sendError(res, 404, 'Route not found');
}
module.exports = { route };
