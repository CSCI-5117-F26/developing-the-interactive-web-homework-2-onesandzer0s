import { error, fail, redirect } from '@sveltejs/kit';
import {
	getCategoriesCollection,
	getTodosCollection,
	parseCategoryId,
	parseTodoId
} from '#lib/server/todos.ts';
import { requireUser } from '#lib/server/require-user.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const user = requireUser(locals);
	const [todo, categories] = await Promise.all([
		(await getTodosCollection()).findOne({
			_id: parseTodoId(params.id),
			userId: user.id
		}),
		(await getCategoriesCollection()).find({ userId: user.id }).sort({ nameKey: 1 }).toArray()
	]);
	if (!todo) {
		error(404, 'To-do not found');
	}
	return {
		todo: {
			id: todo._id.toHexString(),
			text: todo.text,
			done: todo.done,
			categoryId: todo.categoryId ?? '',
			updatedAt: todo.updatedAt
		},
		categories: categories.map(({ _id, name }) => ({ id: _id.toHexString(), name }))
	};
};

export const actions: Actions = {
	save: async ({ request, locals, params }) => {
		const user = requireUser(locals);
		const formData = await request.formData();
		const text = formData.get('text');
		const categoryIdValue = formData.get('categoryId');
		if (typeof text !== 'string' || !text.trim()) {
			return fail(400, { message: 'A task needs some text.' });
		}
		if (text.trim().length > 2000) {
			return fail(400, { message: 'Tasks must be 2,000 characters or fewer.' });
		}
		if (typeof categoryIdValue !== 'string') {
			return fail(400, { message: 'Choose a category or select No category.' });
		}
		const categoryId = categoryIdValue ? parseCategoryId(categoryIdValue).toHexString() : '';
		if (
			categoryId &&
			!(await (await getCategoriesCollection()).findOne({
				_id: parseCategoryId(categoryId),
				userId: user.id
			}))
		) {
			return fail(400, { message: 'That category is no longer available.' });
		}
		const todos = await getTodosCollection();
		const filter = { _id: parseTodoId(params.id), userId: user.id };
		const result = categoryId
			? await todos.updateOne(filter, {
					$set: { text: text.trim(), categoryId, updatedAt: new Date() }
				})
			: await todos.updateOne(filter, {
					$set: { text: text.trim(), updatedAt: new Date() },
					$unset: { categoryId: '' }
				});
		if (!result.matchedCount) {
			error(404, 'To-do not found');
		}
		redirect(303, `/todo/${params.id}`);
	},
	setDone: async ({ request, locals, params }) => {
		const user = requireUser(locals);
		const formData = await request.formData();
		const done = formData.get('done') === 'true';
		const result = await (await getTodosCollection()).updateOne(
			{ _id: parseTodoId(params.id), userId: user.id },
			{ $set: { done, updatedAt: new Date() } }
		);
		if (!result.matchedCount) {
			error(404, 'To-do not found');
		}
		redirect(303, done ? '/done' : '/todos');
	}
};
