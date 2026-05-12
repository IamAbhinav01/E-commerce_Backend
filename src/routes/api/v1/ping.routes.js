async function pingCheck(fastify, options) {
  fastify.get('/', (req, reply) => {
    return reply.status(200).send({
      success: true,
      data: `successfully checked the data routes`,
      error: {},
    });
  });
}
module.exports = pingCheck;
