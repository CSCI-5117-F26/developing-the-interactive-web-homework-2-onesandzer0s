import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { auth } from '#lib/server/auth.ts';
import type { Actions, PageServerLoad } from './$types';

function readField(value: FormDataEntryValue | null): string {
	return typeof value === 'string' ? value : '';
}

export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) {
		redirect(303, '/todos');
	}
	return {};
};

export const actions: Actions = {
	signIn: async ({ request }) => {
		const formData = await request.formData();
		const email = readField(formData.get('email')).trim();
		const password = readField(formData.get('password'));
		if (!email || !password) {
			return fail(400, { message: 'Enter your email and password.' });
		}

		try {
			await auth.api.signInEmail({ body: { email, password } });
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { message: error.message || 'Could not sign in. Check your details.' });
			}
			throw error;
		}
		redirect(303, '/todos');
	},
	signUp: async ({ request }) => {
		const formData = await request.formData();
		const name = readField(formData.get('name')).trim();
		const email = readField(formData.get('email')).trim();
		const password = readField(formData.get('password'));
		if (!name || !email || !password) {
			return fail(400, { message: 'Fill in your name, email, and password.' });
		}
		if (password.length < 8) {
			return fail(400, { message: 'Choose a password with at least 8 characters.' });
		}

		try {
			await auth.api.signUpEmail({ body: { name, email, password } });
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { message: error.message || 'Could not create your account.' });
			}
			throw error;
		}
		redirect(303, '/todos');
	}
};
