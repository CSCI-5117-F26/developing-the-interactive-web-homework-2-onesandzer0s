<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.category.name} — TODO.md</title>
</svelte:head>

<section class="page-content">
	<a class="back-link" href="/todos"><span aria-hidden="true">←</span> All tasks</a>
	<header class="page-heading category-heading">
		<div>
			<p class="eyebrow">CATEGORY</p>
			<h1>{data.category.name}<span>.</span></h1>
			<p class="subtitle">Your active tasks in this category.</p>
		</div>
		<div class="date-stamp"><span>ACTIVE</span><strong>{data.todos.length} task{data.todos.length === 1 ? '' : 's'}</strong></div>
	</header>

	<form class="create-form" method="POST" action="?/create" use:enhance>
		<label class="sr-only" for="category-task-input">New task in {data.category.name}</label>
		<input
			id="category-task-input"
			name="text"
			placeholder="Add a task to {data.category.name}…"
			maxlength="2000"
			autocomplete="off"
			required
		/>
		<button class="retro-button add-button" type="submit"><span aria-hidden="true">＋</span> Add task</button>
	</form>
	{#if form?.message}<p class="form-error" role="alert">{form.message}</p>{/if}

	<div class="list-toolbar">
		<h2>To do <span class="count-badge">{data.todos.length}</span></h2>
		<a href="/done/{data.category.id}">View completed <span aria-hidden="true">→</span></a>
	</div>

	{#if data.todos.length}
		<ul class="task-list">
			{#each data.todos as todo (todo.id)}
				<li class="task-row">
					<form method="POST" action="?/setDone" use:enhance>
						<input type="hidden" name="id" value={todo.id} />
						<button class="task-check" type="submit" aria-label="Mark task as done"></button>
					</form>
					<a class="task-summary" href="/todo/{todo.id}" title={todo.text}>{todo.text}</a>
					<span class="task-date">
						{new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(todo.createdAt)}
					</span>
				</li>
			{/each}
		</ul>
	{:else}
		<div class="empty-state">
			<div class="empty-icon" aria-hidden="true">✓</div>
			<h2>No tasks in {data.category.name} yet.</h2>
			<p>Add one above to keep it in this category.</p>
		</div>
	{/if}
</section>
