<script lang="ts">
	import { authClient } from '#lib/auth.client.ts';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();
	let signOutError = $state('');
	let signingOut = $state(false);

	async function signOut() {
		signingOut = true;
		signOutError = '';
		try {
			const result = await authClient.signOut();
			if (result.error) {
				signOutError = result.error.message ?? 'Could not sign out. Please try again.';
				signingOut = false;
				return;
			}
			window.location.assign('/');
		} catch (error) {
			signOutError = error instanceof Error ? error.message : 'Could not sign out. Please try again.';
			signingOut = false;
		}
	}
</script>

<svelte:head>
	<title>{page.url.pathname.startsWith('/done') ? 'Done' : 'My list'} — TODO.md</title>
</svelte:head>

<main class="window app-window">
	<div class="titlebar">
		<a class="titlebar-label" href="/todos"><span class="title-icon">📝</span> TODO.md — Personal Tasks</a>
		<div class="window-controls" aria-hidden="true"><span>_</span><span>□</span><span>×</span></div>
	</div>
	<div class="app-menubar">
		<nav aria-label="Main navigation">
			<a href="/todos" aria-current={page.url.pathname === '/todos' ? 'page' : undefined}>My list</a>
			<a href="/done" aria-current={page.url.pathname === '/done' ? 'page' : undefined}>Done</a>
		</nav>
		<div class="account">
			<span class="account-name">{data.user.name || data.user.email}</span>
			<button class="retro-button logout-button" onclick={signOut} disabled={signingOut}>
				{signingOut ? 'Signing out…' : 'Log out'}
			</button>
		</div>
	</div>
	{#if signOutError}
		<p class="form-error signout-error" role="alert">{signOutError}</p>
	{/if}
	{@render children()}
	<div class="window-status"><span>Logged in as {data.user.email}</span><span>TODO.md</span></div>
</main>

<style>
	.app-menubar {
		display: flex;
		min-height: 42px;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 5px 12px;
		border-bottom: 1px solid #808080;
		background: #c0c0c0;
	}

	nav,
	.account {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	nav a {
		padding: 6px 11px;
		border: 1px solid transparent;
		color: #111;
		font-size: 12px;
		text-decoration: none;
	}

	nav a:hover,
	nav a[aria-current='page'] {
		border-color: #fff #808080 #808080 #fff;
		background: #d4d0c8;
	}

	.account-name {
		max-width: 190px;
		overflow: hidden;
		color: #333;
		font-size: 11px;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.logout-button {
		min-height: 27px;
		padding: 0 8px;
		font-size: 11px;
	}

	.signout-error {
		margin: 10px 15px 0;
	}

	@media (max-width: 480px) {
		.app-menubar {
			padding: 5px 7px;
		}

		nav,
		.account {
			gap: 4px;
		}

		nav a {
			padding: 6px 7px;
			font-size: 11px;
		}

		.account-name {
			display: none;
		}
	}
</style>
