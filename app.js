import 'dotenv/config';
import http from 'http';
import url from 'url';
import EventEmitter from 'events';

import authorsHandler from './handlers/authors.js';
import postsHandler from './handlers/posts.js';
import commentsHandler from './handlers/comments.js';
import statsHandler from './handlers/stats.js';

const { PORT } = process.env;

const emitter = new EventEmitter();

authorsHandler(emitter);
postsHandler(emitter);
commentsHandler(emitter);
statsHandler(emitter);

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  const pathname = parsed.pathname;
  const query = parsed.query;

  res.setHeader('Content-Type', 'application/json');

  emitter.emit(pathname, req, res, query);
});

function aaa(){

}
aaa()


server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});