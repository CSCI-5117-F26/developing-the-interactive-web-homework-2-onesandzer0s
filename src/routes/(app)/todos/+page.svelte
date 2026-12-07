<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<meta name="description" content="Your open to-do list in TODO.md." />
</svelte:head>

<section class="page-content">
	<header class="page-heading">
		<div>
			<h1>My list<span>.</span></h1>
		</div>
		<div class="date-stamp">
			<span>DATE : </span>
			<strong>{new Intl.DateTimeFormat('en', { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date())}</strong>
		</div>
	</header>

	<form class="create-form" method="POST" action="?/create" use:enhance>
		<label class="sr-only" for="task-input">New task</label>
		<input
			id="task-input"
			name="text"
			placeholder="What do you need to do?"
			maxlength="2000"
			autocomplete="off"
			required
		/>
		<button class="retro-button add-button" type="submit"><span aria-hidden="true">＋</span> Add task</button>
	</form>
	{#if form?.message}<p class="form-error" role="alert">{form.message}</p>{/if}

	<section class="category-panel" aria-labelledby="category-title">
		<div class="category-panel-heading">
			<div>
				<h2 id="category-title">Categories</h2>
			</div>
		</div>
		<form class="category-create-form" method="POST" action="?/createCategory" use:enhance>
			<label class="sr-only" for="category-name">New category name</label>
			<input id="category-name" name="name" placeholder="Create a category…" maxlength="40" required />
			<button class="retro-button" type="submit">Add category</button>
		</form>
		{#if form?.categoryMessage}<p class="form-error" role="alert">{form.categoryMessage}</p>{/if}
		{#if form?.message && !form.categoryMessage}<p class="form-error" role="alert">{form.message}</p>{/if}
		{#if data.categories.length}
			<ul class="category-list">
				{#each data.categories as category (category.id)}
					<li class="category-row">
						<a href="/todos/{category.id}"><span aria-hidden="true">📁</span>{category.name}</a>
						<form method="POST" action="?/deleteCategory" use:enhance>
							<input type="hidden" name="id" value={category.id} />
							<button
								class="category-delete"
								type="submit"
								aria-label="Delete category {category.name}"
								title="Delete category"
							>×</button>
						</form>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="category-empty">No categories yet. Add one to filter your tasks.</p>
		{/if}
	</section>

	<div class="list-toolbar">
		<h2>To do <span class="count-badge">{data.todos.length}</span></h2>
		<a href="/done">View completed tasks <span aria-hidden="true">→</span></a>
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
					{#if todo.categoryName}
						<a class="category-tag" href="/todos/{todo.categoryId}">{todo.categoryName}</a>
					{/if}
					<span class="task-date">
						{new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(todo.createdAt)}
					</span>
				</li>
			{/each}
		</ul>
	{:else}
		<div class="empty-state">
			<div class="empty-icon" aria-hidden="true">✓</div>
			<h2>All clear!</h2>
			<p>Your to-do list is empty. Add a task above to get started.</p>
		</div>
	{/if}
</section>
