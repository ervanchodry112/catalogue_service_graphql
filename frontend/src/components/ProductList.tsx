/** @format */

import React, { useState, useEffect } from 'react';
import { Product, Category } from '../types';
import {
	graphqlRequest,
	GET_PRODUCTS,
	FILTER_PRODUCTS_BY_NAME,
	FILTER_PRODUCTS_BY_CATEGORY,
	DELETE_PRODUCT,
	GET_CATEGORIES,
} from '../utils/graphql';
import ProductForm from './ProductForm';
import { formatToRupiah } from '../utils/formatter';

const ProductList: React.FC = () => {
	const [products, setProducts] = useState<Product[]>([]);
	const [categories, setCategories] = useState<Category[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [editingProduct, setEditingProduct] = useState<Product | null>(
		null
	);
	const [showForm, setShowForm] = useState(false);
	const [nameFilter, setNameFilter] = useState('');
	const [categoryFilter, setCategoryFilter] = useState('');

	const fetchProducts = async () => {
		try {
			setLoading(true);
			const data = await graphqlRequest(GET_PRODUCTS);
			setProducts(data.products);
			setError(null);
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	const fetchCategories = async () => {
		try {
			const data = await graphqlRequest(GET_CATEGORIES);
			setCategories(data.categories || []);
		} catch (err: any) {
			console.error('Failed to fetch categories:', err);
		}
	};

	useEffect(() => {
		fetchProducts();
		fetchCategories();
	}, []);

	const handleFilterByName = async () => {
		if (!nameFilter.trim()) {
			fetchProducts();
			return;
		}
		try {
			setLoading(true);
			const data = await graphqlRequest(
				FILTER_PRODUCTS_BY_NAME,
				{
					name: nameFilter,
				}
			);
			setProducts(data.productByName);
			setError(null);
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	const handleFilterByCategory = async () => {
		if (!categoryFilter) {
			fetchProducts();
			return;
		}
		try {
			setLoading(true);
			const data = await graphqlRequest(
				FILTER_PRODUCTS_BY_CATEGORY,
				{
					categoryId: categoryFilter,
				}
			);
			setProducts(data.productsByCategory);
			setError(null);
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	const handleDelete = async (id: string) => {
		if (!confirm('Are you sure you want to delete this product?'))
			return;

		try {
			await graphqlRequest(DELETE_PRODUCT, { id });
			fetchProducts();
		} catch (err: any) {
			setError(err.message);
		}
	};

	const handleEdit = (product: Product) => {
		setEditingProduct(product);
		setShowForm(true);
	};

	const handleFormClose = () => {
		setShowForm(false);
		setEditingProduct(null);
		fetchProducts();
	};

	const handleClearFilters = () => {
		setNameFilter('');
		setCategoryFilter('');
		fetchProducts();
	};

	if (loading && products.length === 0) return <div>Loading...</div>;
	if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

	return (
		<div>
			<div
				style={{
					marginBottom: '20px',
					display: 'flex',
					gap: '10px',
					alignItems: 'center',
					flexWrap: 'wrap',
				}}>
				<h2 style={{ margin: 0, width: '100%' }}>
					Products
				</h2>
				<input
					type="text"
					placeholder="Cari berdasarkan nama..."
					value={nameFilter}
					onChange={(e) =>
						setNameFilter(e.target.value)
					}
					style={{
						padding: '8px',
						flex: '1',
						minWidth: '200px',
					}}
				/>
				<button
					onClick={handleFilterByName}
					style={{ padding: '8px 16px' }}>
					Cari
				</button>

				<select
					value={categoryFilter}
					onChange={(e) =>
						setCategoryFilter(
							e.target.value
						)
					}
					style={{
						padding: '8px',
						flex: '1',
						minWidth: '200px',
					}}>
					<option value="">Semua Kategori</option>
					{categories.map((cat) => (
						<option
							key={cat.id}
							value={cat.id}>
							{cat.name}
						</option>
					))}
				</select>
				<button
					onClick={handleFilterByCategory}
					style={{ padding: '8px 16px' }}>
					Filter
				</button>

				<button
					onClick={handleClearFilters}
					style={{ padding: '8px 16px' }}>
					Reset Filter
				</button>

				<button
					onClick={() => setShowForm(true)}
					style={{
						padding: '8px 16px',
						backgroundColor: '#007bff',
						color: 'white',
						border: 'none',
						borderRadius: '4px',
					}}>
					Tambah Produk
				</button>
			</div>

			{showForm && (
				<ProductForm
					product={editingProduct}
					categories={categories}
					onClose={handleFormClose}
				/>
			)}

			<table
				style={{
					width: '100%',
					borderCollapse: 'collapse',
					marginTop: '20px',
				}}>
				<thead>
					<tr
						style={{
							backgroundColor:
								'#f8f9fa',
						}}>
						<th
							style={{
								padding: '12px',
								textAlign: 'left',
								border: '1px solid #dee2e6',
							}}>
							Name
						</th>
						<th
							style={{
								padding: '12px',
								textAlign: 'left',
								border: '1px solid #dee2e6',
							}}>
							Description
						</th>
						<th
							style={{
								padding: '12px',
								textAlign: 'left',
								border: '1px solid #dee2e6',
							}}>
							Price
						</th>
						<th
							style={{
								padding: '12px',
								textAlign: 'left',
								border: '1px solid #dee2e6',
							}}>
							Stock
						</th>
						<th
							style={{
								padding: '12px',
								textAlign: 'left',
								border: '1px solid #dee2e6',
							}}>
							Category
						</th>
						<th
							style={{
								padding: '12px',
								textAlign: 'left',
								border: '1px solid #dee2e6',
							}}>
							Actions
						</th>
					</tr>
				</thead>
				<tbody>
					{products.map((product) => (
						<tr key={product.id}>
							<td
								style={{
									padding: '12px',
									border: '1px solid #dee2e6',
								}}>
								{product.name}
							</td>
							<td
								style={{
									padding: '12px',
									border: '1px solid #dee2e6',
								}}>
								{product.description ||
									'-'}
							</td>
							<td
								style={{
									padding: '12px',
									border: '1px solid #dee2e6',
								}}>
								{formatToRupiah(
									product.price
								)}
							</td>
							<td
								style={{
									padding: '12px',
									border: '1px solid #dee2e6',
								}}>
								{product.stock}
							</td>
							<td
								style={{
									padding: '12px',
									border: '1px solid #dee2e6',
								}}>
								{product
									.category
									?.name ||
									'-'}
							</td>
							<td
								style={{
									padding: '12px',
									border: '1px solid #dee2e6',
								}}>
								<button
									onClick={() =>
										handleEdit(
											product
										)
									}
									style={{
										padding: '4px 8px',
										marginRight:
											'8px',
										backgroundColor:
											'#28a745',
										color: 'white',
										border: 'none',
										borderRadius:
											'4px',
										cursor: 'pointer',
									}}>
									Edit
								</button>
								<button
									onClick={() =>
										handleDelete(
											product.id
										)
									}
									style={{
										padding: '4px 8px',
										backgroundColor:
											'#dc3545',
										color: 'white',
										border: 'none',
										borderRadius:
											'4px',
										cursor: 'pointer',
									}}>
									Delete
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>

			{products.length === 0 && <p>No products found.</p>}
		</div>
	);
};

export default ProductList;
