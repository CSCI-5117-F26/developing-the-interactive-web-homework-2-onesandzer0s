import { ORIGIN, BETTER_AUTH_SECRET } from '$app/env/private';
import { betterAuth } from 'better-auth/minimal';
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { db, mongo_client } from '#lib/server/db/index.ts';

export const auth = betterAuth( {
	baseURL: ORIGIN,
	secret: BETTER_AUTH_SECRET,
	database: mongodbAdapter( db, {
		client: mongo_client,
	} ),
	emailAndPassword: { enabled: true },
	plugins: [
		sveltekitCookies( getRequestEvent ) // make sure this is the last plugin in the array
	],
	advanced: {
		database: {
			joins: true,
		},
	},

} );