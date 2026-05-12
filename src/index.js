const fastify = require('fastify')({
  logger: true,
});

const app = require('./app');

fastify.register(app); //registering the app to main index.js

fastify.listen({ port: 3000 }, () => {
  console.log(`server started at port ${3000}`);
});
