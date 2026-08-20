const typeDefs = `
  type Product {
    id: ID
    name: String
    quantity: Int
    inStock: Boolean
  }

  type Query {
    products: [Product]
    product(id: ID!): Product
  }
`;module.exports = { typeDefs };