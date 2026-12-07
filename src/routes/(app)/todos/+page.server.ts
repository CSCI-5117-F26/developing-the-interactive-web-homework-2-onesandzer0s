import { fail, redirect } from '@sveltejs/kit';
import { MongoServerError, ObjectId } from 'mongodb';
import {
	getCategoriesCollection,
	getTodosCollection,
	parseCategoryId,
	parseTodoId
} from '#lib/server/todos.ts';
import { requireUser } from '#lib/server/require-user.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const user = requireUser(locals);
	const [todosCollection, categoriesCollection] = await Promise.all([
		getTodosCollection(),
		getCategoriesCollection()
	]);
	const [items, categories] = await Promise.all([
		todosCollection.find({ userId: user.id, done: false }).sort({ createdAt: -1 }).toArray(),
		categoriesCollection.find({ userId: user.id }).sort({ nameKey: 1 }).toArray()
	]);
	const names = new Map(categories.map((category) => [category._id.toHexString(), category.name]));
	return {
		categories: categories.map(({ _id, name }) => ({ id: _id.toHexString(), name })),
		todos: items.map(({ _id, text, createdAt, categoryId }) => ({
			id: _id.toHexString(),
			text,
			categoryId,
			categoryName: categoryId ? names.get(categoryId) : undefined,
			createdAt
		}))
	};
};

export const actions: Actions = {
	create: async ({ request, locals }) => {
		const user = requireUser(locals);
		const formData = await request.formData();
		const text = formData.get('text');
		if (typeof text !== 'string' || !text.trim()) {
			return fail(400, { message: 'Type a task before adding it.' });
		}
		if (text.trim().length > 2000) {
			return fail(400, { message: 'Tasks must be 2,000 characters or fewer.' });
		}

		const now = new Date();
		await (await getTodosCollection()).insertOne({
			_id: new ObjectId(),
			userId: user.id,
			text: text.trim(),
			done: false,
			createdAt: now,
			updatedAt: now
		});
		redirect(303, '/todos');
	},
	setDone: async ({ request, locals }) => {
		const user = requireUser(locals);
		const formData = await request.formData();
		const id = formData.get('id');
		if (typeof id !== 'string') {
			return fail(400, { message: 'Task ID is missing.' });
		}
		const result = await (await getTodosCollection()).updateOne(
			{ _id: parseTodoId(id), userId: user.id },
			{ $set: { done: true, updatedAt: new Date() } }
		);
		if (!result.matchedCount) {
			return fail(404, { message: 'That task could not be found.' });
		}
		redirect(303, '/todos');
	},
	createCategory: async ({ request, locals }) => {
		const user = requireUser(locals);
		const formData = await request.formData();
		const name = formData.get('name');
		if (typeof name !== 'string' || !name.trim()) {
			return fail(400, { categoryMessage: 'Enter a category name.' });
		}
		const normalizedName = name.trim();
		if (normalizedName.length > 40) {
			return fail(400, { categoryMessage: 'Category names must be 40 characters or fewer.' });
		}
		try {
			const result = await (await getCategoriesCollection()).insertOne({
				_id: new ObjectId(),
				userId: user.id,
				name: normalizedName,
				nameKey: normalizedName.toLowerCase(),
				createdAt: new Date()
			});
			redirect(303, `/todos/${result.insertedId.toHexString()}`);
		} catch (error) {
			if (error instanceof MongoServerError && error.code === 11000) {
				return fail(400, { categoryMessage: 'You already have a category with that name.' });
			}
			throw error;
		}
	},
	deleteCategory: async ({ request, locals }) => {
		const user = requireUser(locals);
		const formData = await request.formData();
		const id = formData.get('id');
		if (typeof id !== 'string') {
			return fail(400, { categoryMessage: 'Category ID is missing.' });
		}
		const categoryId = parseCategoryId(id).toHexString();
		const categories = await getCategoriesCollection();
		const result = await categories.deleteOne({ _id: new ObjectId(categoryId), userId: user.id });
		if (!result.deletedCount) {
			return fail(404, { categoryMessage: 'That category could not be found.' });
		}
		await (await getTodosCollection()).updateMany(
			{ userId: user.id, categoryId },
			{ $unset: { categoryId: '' }, $set: { updatedAt: new Date() } }
		);
		redirect(303, '/todos');
	}
};
