/** @format */

import React, { useState, useEffect } from 'react';
import { Category } from '../types';
import { graphqlRequest } from '../utils/graphql';
import CategoryForm from './CategoryForm';

const GET_CATEGORIES = `
  query {
    categories {
      id
      name
      description
    }
  }
`;

const DELETE_CATEGORY = `
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id)
  }
`;

const CategoryList: React.FC = () => {
	const [categories, setCategories] = useState<Category[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [editingCategory, setEditingCategory] = useState<Category | null>(null);
	const [showForm, setShowForm] = useState(false);

	const fetchCategories = async () => {
		try {
			setLoading(true);
			const data = await graphqlRequest(GET_CATEGORIES);
			setCategories(data.categories || []);
			setError(null);
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchCategories();
	}, []);

	const handleDelete = async (id: string) => {
		if (!confirm('Are you sure you want to delete this category?')) return;

		try {
			await graphqlRequest(DELETE_CATEGORY, { id });
			fetchCategories();
		} catch (err: any) {
			setError(err.message);
		}
	};

	const handleEdit = (category: Category) => {
		setEditingCategory(category);
		setShowForm(true);
	};

	const handleFormClose = () => {
		setShowForm(false);
		setEditingCategory(null);
		fetchCategories();
	};

	if (loading && categories.length === 0) return <div>Loading...</div>;
	if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

	return (
		<div>
			<div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
				<h2 style={{ margin: 0 }}>Categories</h2>
				<button
					onClick={() => setShowForm(true)}
					style={{
						padding: '8px 16px',
						backgroundColor: '#007bff',
						color: 'white',
						border: 'none',
						borderRadius: '4px',
						cursor: 'pointer',
					}}
				>
					Add Category
				</button>
			</div>

			{showForm && <CategoryForm category={editingCategory} onClose={handleFormClose} />}

			<table style={{ width: '100%', borderCollapse: 'collapse' }}>
				<thead>
					<tr style={{ backgroundColor: '#f8f9fa' }}>
						<th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>
							ID
						</th>
						<th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>
							Name
						</th>
						<th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>
							Description
						</th>
						<th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>
							Actions
						</th>
					</tr>
				</thead>
				<tbody>
					{categories.map((category) => (
						<tr key={category.id}>
							<td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
								{category.id}
							</td>
							<td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
								{category.name}
							</td>
							<td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
								{category.description || '-'}
							</td>
							<td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
								<button
									onClick={() => handleEdit(category)}
									style={{
										padding: '4px 8px',
										marginRight: '8px',
										backgroundColor: '#28a745',
										color: 'white',
										border: 'none',
										borderRadius: '4px',
										cursor: 'pointer',
									}}
								>
									Edit
								</button>
								<button
									onClick={() => handleDelete(category.id)}
									style={{
										padding: '4px 8px',
										backgroundColor: '#dc3545',
										color: 'white',
										border: 'none',
										borderRadius: '4px',
										cursor: 'pointer',
									}}
								>
									Delete
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>

			{categories.length === 0 && <p>No categories found.</p>}
		</div>
	);
};

export default CategoryList;
