const http = require('http');
const { PORT } = require('./config');
const { route } = require('./router');
const { readAll, withLock } = require('./storage');
const { HttpError, sendError } = require('./utils');

function logRequest(req, res) {
  const startedAt = new Date();
  res.on('finish', () => {
    const duration = Date.now() - startedAt.getTime();
    console.log(
      `[${startedAt.toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`,
    );
  });
}
function handleError(res, error) {
  if (error instanceof HttpError) {
    sendError(res, error.status, error.message, error.details);
    return;
  }
  console.error(error);
  if (res.headersSent) {
    res.destroy();
    return;
  }
  sendError(res, 500, 'Internal server error');
}
const server = http.createServer(async (req, res) => {
  logRequest(req, res);
  try {
    await route(req, res);
  } catch (error) {
    handleError(res, error);
  }
});
async function start() {
  await withLock(readAll);
  server.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
}
function exitOnStartupError(error) {
  console.error(`Cannot start the server: ${error.message}`);
  process.exit(1);
}
server.on('error', exitOnStartupError);
start().catch(exitOnStartupError);
