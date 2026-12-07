<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<section class="page-content detail-page">
	<a class="back-link" href="/todos"><span aria-hidden="true">←</span> Back to my list</a>
	<header class="page-heading detail-heading">
		<div>
			<h1>{data.todo.done ? 'Completed task' : 'Edit task'}<span>.</span></h1>
		</div>
		<div class="detail-note">TASK<br />EDITOR</div>
	</header>

	<form class="edit-panel" method="POST" action="?/save" use:enhance>
		<label for="task-text">Task description</label>
		<textarea id="task-text" name="text" rows="9" maxlength="2000" required>{data.todo.text}</textarea>
		<label for="task-category">Category</label>
		<select id="task-category" name="categoryId" value={data.todo.categoryId}>
			<option value="">No category</option>
			{#each data.categories as category (category.id)}
				<option value={category.id}>{category.name}</option>
			{/each}
		</select>
		{#if form?.message}<p class="form-error" role="alert">{form.message}</p>{/if}
		<div class="detail-actions">
			<button class="retro-button primary-button" type="submit">Save changes</button>
		</div>
	</form>
	<form method="POST" action="?/setDone" use:enhance>
		<input type="hidden" name="done" value={data.todo.done ? 'false' : 'true'} />
		<button class="retro-button completion-button" type="submit">
			{data.todo.done ? '↶ Move back to my list' : '✓ Mark as done'}
		</button>
	</form>
</section>
