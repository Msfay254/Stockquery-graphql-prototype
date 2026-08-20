const { products } = require('./data.js');

const resolvers = {
  Query: {
    products: () => {
      return products;
    },
    product: (parent, args) => {
      const found = products.find(p => p.id === args.id);
      if (!found) {
        throw new Error(`Product with id ${args.id} not found`);
      }
      return found;
    }
  }
};

module.exports = { resolvers };