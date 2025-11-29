/** @format */

import React, { useState } from 'react';
import ProductList from './components/ProductList';
import CategoryList from './components/CategoryList';
import './App.css';

function App() {
	const [activeTab, setActiveTab] = useState<'products' | 'categories'>('products');

	return (
		<div className="app">
			<header className="header">
				<h1>Product Management System</h1>
				<div className="tabs">
					<button
						className={activeTab === 'products' ? 'active' : ''}
						onClick={() => setActiveTab('products')}
					>
						Products
					</button>
					<button
						className={activeTab === 'categories' ? 'active' : ''}
						onClick={() => setActiveTab('categories')}
					>
						Categories
					</button>
				</div>
			</header>
			<main className="main-content">
				{activeTab === 'products' ? <ProductList /> : <CategoryList />}
			</main>
		</div>
	);
}

export default App;
