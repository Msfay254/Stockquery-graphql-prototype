const { getCachedProducts } = require('./warehouse.js');

const resolvers = {
  Query: {
    products: () => {
      return getCachedProducts();
    },
    product: (parent, args) => {
      const currentProducts = getCachedProducts();
      const found = currentProducts.find(p => p.id === args.id);
      if (!found) {
        throw new Error(`Product with id ${args.id} not found`);
      }
      return found;
    }
  }
};

module.exports = { resolvers };