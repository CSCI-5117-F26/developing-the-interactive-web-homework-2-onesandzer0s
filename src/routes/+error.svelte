<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Not found' : 'Error'} — TODO.md</title>
</svelte:head>

<main class="window not-found-window">
	<div class="titlebar">
		<div class="titlebar-label"><span class="title-icon">⚠</span> TODO.md — {page.status}</div>
		<div class="window-controls" aria-hidden="true"><span>_</span><span>□</span><span>×</span></div>
	</div>
	<div class="not-found-content">
		<div class="error-icon" aria-hidden="true">{page.status === 404 ? '?' : '!'}</div>
		<div>
			<p class="eyebrow">ERROR {page.status}</p>
			<h1>{page.status === 404 ? 'This page isn’t here.' : 'Something went wrong.'}</h1>
			<p>{page.status === 404 ? 'The page may have moved, or it may never have existed.' : page.error?.message}</p>
			<a class="retro-button primary-button" href="/todos">Return to my list</a>
		</div>
	</div>
</main>
