const { createServer } = require('node:http');
const { createYoga, createSchema } = require('graphql-yoga');
const { typeDefs } = require('./schema.js');
const { resolvers } = require('./resolvers.js');

const yoga = createYoga({
  schema: createSchema({
    typeDefs: typeDefs,
    resolvers: resolvers
  })
});

const server = createServer(yoga);

server.listen(4000, () => {
  console.log('Server is running on http://localhost:4000/graphql');
});
