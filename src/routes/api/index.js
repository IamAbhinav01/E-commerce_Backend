const v1Plugin = require('./v1/index.js');

async function apiPlugin(fastify, options) {
  fastify.register(v1Plugin, { prefix: '/v1' });
}

module.exports = apiPlugin;
