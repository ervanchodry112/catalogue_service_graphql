/** @format */

import React, { useState } from 'react';
import { Product, Category, ProductInput } from '../types';
import {
	graphqlRequest,
	CREATE_PRODUCT,
	UPDATE_PRODUCT,
} from '../utils/graphql';

interface ProductFormProps {
	product: Product | null;
	categories: Category[];
	onClose: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({
	product,
	categories,
	onClose,
}) => {
	const [formData, setFormData] = useState<ProductInput>({
		name: product?.name || '',
		categoryId: product?.category.id || '',
		description: product?.description || '',
		price: product?.price || 0,
		stock: product?.stock || 0,
	});
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError(null);

		try {
			if (product) {
				await graphqlRequest(UPDATE_PRODUCT, {
					id: product.id,
					input: formData,
				});
			} else {
				await graphqlRequest(CREATE_PRODUCT, {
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
			}}>
			<div
				style={{
					backgroundColor: 'white',
					padding: '30px',
					borderRadius: '8px',
					maxWidth: '500px',
					width: '90%',
				}}>
				<h2>
					{product
						? 'Edit Produk'
						: 'Tambah Produk'}
				</h2>
				{error && (
					<div
						style={{
							color: 'red',
							marginBottom: '10px',
						}}>
						{error}
					</div>
				)}
				<form onSubmit={handleSubmit}>
					<div style={{ marginBottom: '15px' }}>
						<label
							style={{
								display: 'block',
								marginBottom:
									'5px',
							}}>
							Nama *
						</label>
						<input
							type="text"
							value={formData.name}
							onChange={(e) =>
								setFormData({
									...formData,
									name: e
										.target
										.value,
								})
							}
							required
							style={{
								width: '100%',
								padding: '8px',
								boxSizing: 'border-box',
							}}
						/>
					</div>

					<div style={{ marginBottom: '15px' }}>
						<label
							style={{
								display: 'block',
								marginBottom:
									'5px',
							}}>
							Kategori *
						</label>
						<select
							value={
								formData.categoryId
							}
							onChange={(e) =>
								setFormData({
									...formData,
									categoryId: e
										.target
										.value,
								})
							}
							required
							style={{
								width: '100%',
								padding: '8px',
								boxSizing: 'border-box',
							}}>
							<option value="">
								Pilih kategori
							</option>
							{categories.map(
								(cat) => (
									<option
										key={
											cat.id
										}
										value={
											cat.id
										}>
										{
											cat.name
										}
									</option>
								)
							)}
						</select>
					</div>

					<div style={{ marginBottom: '15px' }}>
						<label
							style={{
								display: 'block',
								marginBottom:
									'5px',
							}}>
							Deskripsi
						</label>
						<textarea
							value={
								formData.description
							}
							onChange={(e) =>
								setFormData({
									...formData,
									description:
										e
											.target
											.value,
								})
							}
							style={{
								width: '100%',
								padding: '8px',
								boxSizing: 'border-box',
								minHeight: '80px',
							}}
						/>
					</div>

					<div style={{ marginBottom: '15px' }}>
						<label
							style={{
								display: 'block',
								marginBottom:
									'5px',
							}}>
							Harga *
						</label>
						<input
							type="number"
							step="0.01"
							value={formData.price}
							onChange={(e) =>
								setFormData({
									...formData,
									price: parseFloat(
										e
											.target
											.value
									),
								})
							}
							required
							style={{
								width: '100%',
								padding: '8px',
								boxSizing: 'border-box',
							}}
						/>
					</div>

					<div style={{ marginBottom: '15px' }}>
						<label
							style={{
								display: 'block',
								marginBottom:
									'5px',
							}}>
							Stok *
						</label>
						<input
							type="number"
							value={formData.stock}
							onChange={(e) =>
								setFormData({
									...formData,
									stock: parseInt(
										e
											.target
											.value
									),
								})
							}
							required
							style={{
								width: '100%',
								padding: '8px',
								boxSizing: 'border-box',
							}}
						/>
					</div>

					<div
						style={{
							display: 'flex',
							gap: '10px',
							justifyContent:
								'flex-end',
						}}>
						<button
							type="button"
							onClick={onClose}
							disabled={loading}
							style={{
								padding: '8px 16px',
								backgroundColor:
									'#6c757d',
								color: 'white',
								border: 'none',
								borderRadius:
									'4px',
								cursor: 'pointer',
							}}>
							Cancel
						</button>
						<button
							type="submit"
							disabled={loading}
							style={{
								padding: '8px 16px',
								backgroundColor:
									'#007bff',
								color: 'white',
								border: 'none',
								borderRadius:
									'4px',
								cursor: 'pointer',
							}}>
							{loading
								? 'Menyimpan...'
								: product
								? 'Update'
								: 'Simpan'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default ProductForm;
