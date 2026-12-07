import type { Handle } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { auth } from '#lib/server/auth.ts';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { redirect } from '@sveltejs/kit';


const handleBetterAuth: Handle = async ( { event, resolve } ) => {
	const session = await auth.api.getSession( { headers: event.request.headers } );

	if ( session ) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	// const isAuthApi = event.url.pathname.startsWith( '/api/auth' );

	// if ( !isAuthApi && !event.locals.user ) {
	// 	redirect( 303, '/' );
	// }

	return svelteKitHandler( { event, resolve, auth, building } );
};

export const handle: Handle = handleBetterAuth;