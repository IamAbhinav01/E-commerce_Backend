const fastifyPlugin = require('fastify-plugin');
const apiPlugin = require('./routes/api');

async function App(fastify, options) {
  /* plugins for routes should be declared here  */
  fastify.register(apiPlugin, { prefix: '/api' });
}

module.exports = fastifyPlugin(App);
