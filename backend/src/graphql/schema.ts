/** @format */

import { buildSchema } from 'graphql';

const gql = String.raw;
const typeDefs = gql`
	type Product {
		id: ID!
		name: String!
      category: Category!
		description: String
		price: Float!
		stock: Int!
	}

	type Category {
		id: ID!
		name: String!
		description: String
		products(limit: Int, offset: Int): [Product!]
	}

   input ProductInput {
      name: String!
      categoryId: ID!
      description: String
      price: Float!
      stock: Int!
   }

   input CategoryInput {
      name: String!
      description: String
   }

   input ProductFilter {
      minPrice: Float
      maxPrice: Float
      categoryIds: [ID!]
      keyword: String
   }

	type Query {
		products: [Product!]!
		product(id: ID!): Product
		productsByCategory(
			categoryId: ID!
		): [Product!]!
      productByName(name: String!): [Product!]

		categories: [Category!]!
		category(id: ID!): Category
	}

	type Mutation {
		createProduct(input: ProductInput!): Product!
      updateProduct(id: ID!, input: ProductInput!): Product!
      deleteProduct(id: ID!): Boolean!

		createCategory(input: CategoryInput!): Category!
		updateCategory(id: ID!, input: CategoryInput!): Category!
		deleteCategory(id: ID!): Boolean!
	}
`;

export default buildSchema(typeDefs);
