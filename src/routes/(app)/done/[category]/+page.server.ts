import { error, fail, redirect } from '@sveltejs/kit';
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
		.find({ userId: user.id, categoryId: categoryId.toHexString(), done: true })
		.sort({ createdAt: -1 })
		.toArray();
	return {
		category: { id: categoryId.toHexString(), name: category.name },
		todos: items.map(({ _id, text, createdAt }) => ({ id: _id.toHexString(), text, createdAt }))
	};
};

export const actions: Actions = {
	restore: async ({ request, locals, params }) => {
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
				done: true
			},
			{ $set: { done: false, updatedAt: new Date() } }
		);
		if (!result.matchedCount) {
			return fail(404, { message: 'That task could not be found in this category.' });
		}
		redirect(303, `/todos/${categoryId}`);
	}
};
