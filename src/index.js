const fastify = require('fastify')({
  logger: true,
});

const app = require('./app');
const serverConfig = require('./config/server.config');

fastify.register(app); //registering the app to main index.js

fastify.listen({ port: serverConfig.PORT }, () => {
  console.log(`server started at port ${3000}`);
});
