const pingCheck = require('./ping.routes');

async function V1Plugin(fastify, options) {
  fastify.register(pingCheck, { prefix: '/ping' });
}
module.exports = V1Plugin;
