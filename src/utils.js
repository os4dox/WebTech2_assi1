const MAX_BODY_BYTES = 1024 * 1024;
class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}
function sendJson(res, status, payload, headers = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    ...headers,
  });
  res.end(body);
}
function sendError(res, status, message, details, headers) {
  sendJson(res, status, { error: { status, message, details } }, headers);
}
function sendNoContent(res) {
  res.writeHead(204);
  res.end();
}
async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size <= MAX_BODY_BYTES) chunks.push(chunk);
  }
  if (size > MAX_BODY_BYTES) throw new HttpError(400, 'Request body is too large');
  return Buffer.concat(chunks).toString('utf8');
}
async function parseBody(req) {
  const text = await readBody(req);
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    throw new HttpError(400, 'Invalid JSON');
  }
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Request body must be a JSON object');
  }
  return body;
}
module.exports = { HttpError, sendJson, sendError, sendNoContent, parseBody };
