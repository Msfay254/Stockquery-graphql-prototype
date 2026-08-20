# StockQuery — GraphQL Inventory Query Prototype

 A small GraphQL API for querying mock inventory data, built as part of the PLP Meridian Pivot Assignment 1 solo recon on GraphQL.

## Context

- **Assignment:** PLP Meridian Pivot — Assignment 1 (Solo Recon)
- **Unfamiliar tool assigned:** GraphQL
- **Learner:** Faith Mokeira Ogaro
- **Purpose:** Explore GraphQL fundamentals in the context of querying mock inventory data, as prep for a chatbot stock-lookup feature."

## Tech Stack

- Node.js  v24.19.0
- [graphql-yoga](https://the-guild.dev/graphql/yoga-server) — GraphQL server
- graphql — core GraphQL library

## Project Structure

```
schema.js       - GraphQL type definitions (Product, Query)
data.js         - Mock inventory dataset
resolvers.js    - Resolver functions
index.js        - Server entry point

```

## Setup & Running

```bash
# 1. Clone the repo
git clone https://github.com/Msfay254/Stockquery-graphql-prototype
cd Stockquery-graphql-prototype

# 2. Install dependencies
npm install

# 3. Start the server
node index.js
```

Once running, open [FILL IN URL, e.g. http://localhost:4000/graphql] in your browser to access the GraphiQL playground.

## Example Queries

### Get all products

```graphql
{ id: "1", name: "Wireless Mouse", quantity: 12, inStock: true }

```

### Get a specific product by ID

```graphql
product(id: 1)
```

### Example: invalid / unsuccessful query

```graphql
product(id: "999")
```

## What I Learned

 Schema/type system, resolvers, how queries differ from REST, query validation, error handling. Keep it honest and specific to what you actually built.

## Known Limitations / Not Included

- No authentication
- No persistent/production database (in-memory mock data only)
- No frontend client

## Learning & Blocker Journal

See [`BLOCKER_JOURNAL.md`](./BLOCKER_JOURNAL.md) for the full record of blockers encountered and how they were resolved.
