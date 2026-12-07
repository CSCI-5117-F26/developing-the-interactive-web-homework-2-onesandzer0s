<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Done — {data.category.name} — TODO.md</title>
</svelte:head>

<section class="page-content">
	<a class="back-link" href="/todos"><span aria-hidden="true">←</span> All tasks</a>
	<header class="page-heading category-heading">
		<div>
			<p class="eyebrow">CATEGORY · COMPLETED</p>
			<h1>{data.category.name}<span>.</span></h1>
			<p class="subtitle">Finished tasks in this category.</p>
		</div>
		<div class="date-stamp completed-stamp">
			<span>FINISHED</span>
			<strong>{data.todos.length} task{data.todos.length === 1 ? '' : 's'}</strong>
		</div>
	</header>

	<div class="list-toolbar">
		<h2>Done <span class="count-badge">{data.todos.length}</span></h2>
		<a href="/todos/{data.category.id}">Active tasks <span aria-hidden="true">→</span></a>
	</div>
	{#if form?.message}<p class="form-error" role="alert">{form.message}</p>{/if}

	{#if data.todos.length}
		<ul class="task-list completed-list">
			{#each data.todos as todo (todo.id)}
				<li class="task-row done-row">
					<form method="POST" action="?/restore" use:enhance>
						<input type="hidden" name="id" value={todo.id} />
						<button class="task-check is-checked" type="submit" aria-label="Move task back to active tasks">
							<span aria-hidden="true">✓</span>
						</button>
					</form>
					<a class="task-summary" href="/todo/{todo.id}" title={todo.text}>{todo.text}</a>
					<span class="done-label">DONE</span>
				</li>
			{/each}
		</ul>
	{:else}
		<div class="empty-state">
			<div class="empty-icon" aria-hidden="true">✓</div>
			<h2>No completed tasks in {data.category.name}.</h2>
			<p>Completed tasks from this category will appear here.</p>
		</div>
	{/if}
</section>
