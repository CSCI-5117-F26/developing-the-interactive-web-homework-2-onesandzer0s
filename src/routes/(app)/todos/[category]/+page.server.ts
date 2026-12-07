import { error, fail, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { getCategoriesCollection, getTodosCollection, parseCategoryId, parseTodoId } from '#lib/server/todos.ts';
import { requireUser } from '#lib/server/require-user.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const user = requireUser(locals);
	const categoryId = parseCategoryId(params.category);
	const [category, todos] = await Promise.all([
		(await getCategoriesCollection()).findOne({ _id: categoryId, userId: user.id }),
		getTodosCollection()
	]);
	if (!category) {
		error(404, 'Category not found');
	}
	const items = await todos
		.find({ userId: user.id, categoryId: categoryId.toHexString(), done: false })
		.sort({ createdAt: -1 })
		.toArray();
	return {
		category: { id: categoryId.toHexString(), name: category.name },
		todos: items.map(({ _id, text, createdAt }) => ({ id: _id.toHexString(), text, createdAt }))
	};
};

export const actions: Actions = {
	create: async ({ request, locals, params }) => {
		const userId = requireUser(locals).id;
		const categoryId = parseCategoryId(params.category);
		const category = await (await getCategoriesCollection()).findOne({ _id: categoryId, userId });
		if (!category) {
			error(404, 'Category not found');
		}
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
			userId,
			text: text.trim(),
			done: false,
			categoryId: categoryId.toHexString(),
			createdAt: now,
			updatedAt: now
		});
		redirect(303, `/todos/${categoryId.toHexString()}`);
	},
	setDone: async ({ request, locals, params }) => {
		const user = requireUser(locals);
		const formData = await request.formData();
		const id = formData.get('id');
		if (typeof id !== 'string') {
			return fail(400, { message: 'Task ID is missing.' });
		}
		const categoryId = parseCategoryId(params.category).toHexString();
		const result = await (await getTodosCollection()).updateOne(
			{
				_id: parseTodoId(id),
				userId: user.id,
				categoryId,
				done: false
			},
			{ $set: { done: true, updatedAt: new Date() } }
		);
		if (!result.matchedCount) {
			return fail(404, { message: 'That task could not be found in this category.' });
		}
		redirect(303, `/done/${categoryId}`);
	}
};
