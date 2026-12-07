import { fail, redirect } from '@sveltejs/kit';
import { getCategoriesCollection, getTodosCollection, parseTodoId } from '#lib/server/todos.ts';
import { requireUser } from '#lib/server/require-user.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const userId = requireUser(locals).id;
	const [items, categories] = await Promise.all([
		(await getTodosCollection()).find({ userId, done: true }).sort({ createdAt: -1 }).toArray(),
		(await getCategoriesCollection()).find({ userId }).toArray()
	]);
	const names = new Map(categories.map((category) => [category._id.toHexString(), category.name]));
	return {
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
	restore: async ({ request, locals }) => {
		const user = requireUser(locals);
		const formData = await request.formData();
		const id = formData.get('id');
		if (typeof id !== 'string') {
			return fail(400, { message: 'Task ID is missing.' });
		}
		const result = await (await getTodosCollection()).updateOne(
			{ _id: parseTodoId(id), userId: user.id },
			{ $set: { done: false, updatedAt: new Date() } }
		);
		if (!result.matchedCount) {
			return fail(404, { message: 'That task could not be found.' });
		}
		redirect(303, '/todos');
	}
};
