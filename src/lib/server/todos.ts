import { error } from '@sveltejs/kit';
import { ObjectId, type Collection } from 'mongodb';
import { db, mongo_client } from '#lib/server/db/index.ts';

export interface Todo {
	_id: ObjectId;
	userId: string;
	text: string;
	done: boolean;
	categoryId?: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface Category {
	_id: ObjectId;
	userId: string;
	name: string;
	nameKey: string;
	createdAt: Date;
}

let todosReady: Promise<Collection<Todo>> | undefined;
let categoriesReady: Promise<Collection<Category>> | undefined;

export function getTodosCollection(): Promise<Collection<Todo>> {
	todosReady ??= (async () => {
		await mongo_client.connect();
		const collection = db.collection<Todo>('todos');
		await collection.createIndex({ userId: 1, done: 1, createdAt: -1 });
		await collection.createIndex({ userId: 1, categoryId: 1, done: 1, createdAt: -1 });
		return collection;
	})();
	todosReady.catch(() => {
		todosReady = undefined;
	});
	return todosReady;
}

export function getCategoriesCollection(): Promise<Collection<Category>> {
	categoriesReady ??= (async () => {
		await mongo_client.connect();
		const collection = db.collection<Category>('categories');
		await collection.createIndex({ userId: 1, nameKey: 1 }, { unique: true });
		return collection;
	})();
	categoriesReady.catch(() => {
		categoriesReady = undefined;
	});
	return categoriesReady;
}

export function parseTodoId(id: string): ObjectId {
	if (!/^[\da-f]{24}$/i.test(id)) {
		error(404, 'To-do not found');
	}
	return ObjectId.createFromHexString(id);
}

export function parseCategoryId(id: string): ObjectId {
	if (!/^[\da-f]{24}$/i.test(id)) {
		error(404, 'Category not found');
	}
	return ObjectId.createFromHexString(id);
}
