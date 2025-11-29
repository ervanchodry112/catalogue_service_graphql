/** @format */

import React, { useState } from 'react';
import { Category } from '../types';
import { graphqlRequest } from '../utils/graphql';

interface CategoryFormProps {
	category: Category | null;
	onClose: () => void;
}

interface CategoryInput {
	name: string;
	description?: string;
}

const CREATE_CATEGORY = `
  mutation CreateCategory($input: CategoryInput!) {
    createCategory(input: $input) {
      id
      name
      description
    }
  }
`;

const UPDATE_CATEGORY = `
  mutation UpdateCategory($id: ID!, $input: CategoryInput!) {
    updateCategory(id: $id, input: $input) {
      id
      name
      description
    }
  }
`;

const CategoryForm: React.FC<CategoryFormProps> = ({ category, onClose }) => {
	const [formData, setFormData] = useState<CategoryInput>({
		name: category?.name || '',
		description: category?.description || '',
	});
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError(null);

		try {
			if (category) {
				await graphqlRequest(UPDATE_CATEGORY, {
					id: category.id,
					input: formData,
				});
			} else {
				await graphqlRequest(CREATE_CATEGORY, {
					input: formData,
				});
			}
			onClose();
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div
			style={{
				position: 'fixed',
				top: 0,
				left: 0,
				right: 0,
				bottom: 0,
				backgroundColor: 'rgba(0,0,0,0.5)',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				zIndex: 1000,
			}}
		>
			<div
				style={{
					backgroundColor: 'white',
					padding: '30px',
					borderRadius: '8px',
					maxWidth: '500px',
					width: '90%',
				}}
			>
				<h2>{category ? 'Edit Category' : 'Add Category'}</h2>
				{error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
				<form onSubmit={handleSubmit}>
					<div style={{ marginBottom: '15px' }}>
						<label style={{ display: 'block', marginBottom: '5px' }}>Name *</label>
						<input
							type="text"
							value={formData.name}
							onChange={(e) => setFormData({ ...formData, name: e.target.value })}
							required
							style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
						/>
					</div>

					<div style={{ marginBottom: '15px' }}>
						<label style={{ display: 'block', marginBottom: '5px' }}>Description</label>
						<textarea
							value={formData.description}
							onChange={(e) => setFormData({ ...formData, description: e.target.value })}
							style={{ width: '100%', padding: '8px', boxSizing: 'border-box', minHeight: '80px' }}
						/>
					</div>

					<div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
						<button
							type="button"
							onClick={onClose}
							disabled={loading}
							style={{
								padding: '8px 16px',
								backgroundColor: '#6c757d',
								color: 'white',
								border: 'none',
								borderRadius: '4px',
								cursor: 'pointer',
							}}
						>
							Cancel
						</button>
						<button
							type="submit"
							disabled={loading}
							style={{
								padding: '8px 16px',
								backgroundColor: '#007bff',
								color: 'white',
								border: 'none',
								borderRadius: '4px',
								cursor: 'pointer',
							}}
						>
							{loading ? 'Saving...' : category ? 'Update' : 'Create'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default CategoryForm;
