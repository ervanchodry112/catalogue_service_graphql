/** @format */
import { prisma } from '../lib/prisma.js';

const CATALOG_URL = 'http://localhost:5000';

export const root = {
	products: async () => {
		const products = await prisma.products.findMany({
			include: { category: true },
		});
		return products;
	},
	product: async ({ id }: any) => {
		return await prisma.products.findUnique({
			where: { id: Number(id) },
			include: { category: true },
		});
	},
	productsByCategory: async ({ categoryId }: any) => {
		return await prisma.products.findMany({
			where: { categoryId: Number(categoryId) },
			include: { category: true },
		});
	},
	productByName: async ({ name }: any) => {
		return await prisma.products.findMany({
			where: { name: { contains: name } },
			include: { category: true },
		});
	},
	categories: async () => {
		return await prisma.categories.findMany();
	},
	category: async ({ id }: any) => {
		return await prisma.categories.findUnique({
			where: { id: Number(id) },
		});
	},
	createProduct: async ({ input }: any) => {
		const res = await prisma.products.create({
			data: {
				name: input.name,
				description: input.description,
				price: input.price,
				stock: input.stock,
				categoryId: Number(input.categoryId),
			},
			include: { category: true },
		});
		return res;
	},
	updateProduct: async ({ id, input }: any) => {
		const res = await prisma.products.update({
			where: { id: Number(id) },
			data: {
				name: input.name,
				description: input.description,
				price: input.price,
				stock: input.stock,
				categoryId: Number(input.categoryId),
			},
			include: { category: true },
		});
		return res;
	},
	deleteProduct: async ({ id }: any) => {
		await prisma.products.delete({
			where: { id: Number(id) },
		});
		return true;
	},
	createCategory: async ({ input }: any) => {
		const res = await prisma.categories.create({
			data: {
				name: input.name,
				description: input.description,
			},
		});
		return res;
	},
	updateCategory: async ({ id, input }: any) => {
		const res = await prisma.categories.update({
			where: { id: Number(id) },
			data: {
				name: input.name,
				description: input.description,
			},
		});
		return res;
	},
	deleteCategory: async ({ id }: any) => {
		await prisma.categories.delete({
			where: { id: Number(id) },
		});
		return true;
	},
};
