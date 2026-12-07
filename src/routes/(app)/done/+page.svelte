<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<meta name="description" content="Your completed to-do list in TODO.md." />
</svelte:head>

<section class="page-content">
	<header class="page-heading">
		<div>
			<h1>Completed<span>.</span></h1>
		</div>
		<div class="date-stamp completed-stamp">
			<span>FINISHED</span>
			<strong>{data.todos.length} task{data.todos.length === 1 ? '' : 's'}</strong>
		</div>
	</header>

	<div class="list-toolbar">
		<h2>Done <span class="count-badge">{data.todos.length}</span></h2>
		<a href="/todos"><span aria-hidden="true">←</span> Back to my list</a>
	</div>
	{#if form?.message}<p class="form-error" role="alert">{form.message}</p>{/if}

	{#if data.todos.length}
		<ul class="task-list completed-list">
			{#each data.todos as todo (todo.id)}
				<li class="task-row done-row">
					<form method="POST" action="?/restore" use:enhance>
						<input type="hidden" name="id" value={todo.id} />
						<button class="task-check is-checked" type="submit" aria-label="Move task back to my list">
							<span aria-hidden="true">✓</span>
						</button>
					</form>
					<a class="task-summary" href="/todo/{todo.id}" title={todo.text}>{todo.text}</a>
					{#if todo.categoryName}
						<a class="category-tag" href="/done/{todo.categoryId}">{todo.categoryName}</a>
					{/if}
					<span class="done-label">DONE</span>
				</li>
			{/each}
		</ul>
	{:else}
		<div class="empty-state">
			<div class="empty-icon" aria-hidden="true">✓</div>
			<h2>Your wins will show up here.</h2>
			<p>Complete a task and it will appear in this list.</p>
		</div>
	{/if}
</section>
