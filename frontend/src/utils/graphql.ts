/** @format */

const GRAPHQL_URL = 'http://localhost:4000/graphql';

export async function graphqlRequest(query: string, variables?: any) {
	const response = await fetch(GRAPHQL_URL, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			query,
			variables,
		}),
	});

	const result = await response.json();

	if (result.errors) {
		throw new Error(result.errors[0].message);
	}

	return result.data;
}

// Product queries
export const GET_PRODUCTS = `
  query {
    products {
      id
      name
      description
      price
      stock
      category {
        id
        name
      }
    }
  }
`;

export const GET_PRODUCT = `
  query GetProduct($id: ID!) {
    product(id: $id) {
      id
      name
      description
      price
      stock
      category {
        id
        name
      }
    }
  }
`;

export const FILTER_PRODUCTS_BY_NAME = `
  query FilterByName($name: String!) {
    productByName(name: $name) {
      id
      name
      description
      price
      stock
      category {
        id
        name
      }
    }
  }
`;

export const FILTER_PRODUCTS_BY_CATEGORY = `
  query FilterByCategory($categoryId: ID!) {
    productsByCategory(categoryId: $categoryId) {
      id
      name
      description
      price
      stock
      category {
        id
        name
      }
    }
  }
`;

export const CREATE_PRODUCT = `
  mutation CreateProduct($input: ProductInput!) {
    createProduct(input: $input) {
      id
      name
      description
      price
      stock
      category {
        id
        name
      }
    }
  }
`;

export const UPDATE_PRODUCT = `
  mutation UpdateProduct($id: ID!, $input: ProductInput!) {
    updateProduct(id: $id, input: $input) {
      id
      name
      description
      price
      stock
      category {
        id
        name
      }
    }
  }
`;

export const DELETE_PRODUCT = `
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id)
  }
`;

// Category queries (you'll need to add these to your GraphQL schema)
export const GET_CATEGORIES = `
  query {
    categories {
      id
      name
      description
    }
  }
`;
